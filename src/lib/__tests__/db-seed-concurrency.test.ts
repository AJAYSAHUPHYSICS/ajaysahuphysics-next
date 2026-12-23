import { randomUUID } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { afterAll, afterEach, beforeAll, describe, expect, it } from "vitest";
import { CLOUD_COPY_TABLES } from "@/lib/account/cloud-withdrawal";

// Stage 4C: migration 10 (20261130120000_seed_cloud_copy.sql) under REAL concurrency, with separate PostgreSQL
// sessions, on top of migration 9 (with its Stage 1 amendments). Two parts:
//   * the 20 F-01 scenarios of db-withdraw-concurrency.test.ts, re-run against migration 10. Same steps and the
//     same invariants; the only adaptation is the write path migration 10 makes the only one: uploads go
//     through push_cloud_rows() (a refused upload is a status answer, not an SQL error) and a cloud copy is
//     created with seed_cloud_copy();
//   * scenarios A–H for seeding, pushing, withdrawal, purge and deletion requests.
// db-withdraw-concurrency.test.ts is unchanged and still covers migrations 1–9.
//
// Same safety rules as that file: it runs only when ATLAS_TEST_PG_URL points at a LOCAL server (localhost,
// 127.0.0.1 or ::1) with a superuser on a disposable cluster. It creates a throwaway database, applies the auth
// shim and every migration, and drops the database afterwards. It never connects anywhere else. Every
// interleaving is deterministic: the first session takes its lock and stays open; the second starts and the test
// waits until pg_blocking_pids() shows it waiting for the FIRST session (and checks it hasn't finished); only
// then does the first session continue. Each session has lock_timeout 10 s; a deadlock (40P01) fails the test.
// Failures are tagged: NOT BLOCKED, UPLOAD NOT REFUSED, ROW REMAINED, MIXED COPY, STILL SEEDED, DEADLOCK.
const URL_ENV = process.env.ATLAS_TEST_PG_URL ?? "";
const LOCAL_URL = /^postgres(ql)?:\/\/[^@]+@(localhost|127\.0\.0\.1|\[::1\])(:\d+)?\//;
const LOCAL = LOCAL_URL.test(URL_ENV) && !/supabase\.(co|com|net)/i.test(URL_ENV);
const REQUIRED = process.env.ATLAS_REQUIRE_PG === "1";
const ROOT = path.resolve(__dirname, "..", "..", "..");
const read = (...p: string[]) => readFileSync(path.join(ROOT, ...p), "utf8");
const files = readdirSync(path.join(ROOT, "supabase", "migrations")).filter((f) => f.endsWith(".sql")).sort();

type Result = { rows: Record<string, unknown>[]; rowCount?: number | null };
type Client = { connect(): Promise<void>; end(): Promise<void>; query(sql: string, params?: unknown[]): Promise<Result> };
type PgModule = { Client: new (opts: { connectionString: string }) => Client };
type Session = { c: Client; pid: number; q: (sql: string, params?: unknown[]) => Promise<Result> };
type Pending<T> = { done: boolean; result: Promise<T> };
type Answer = { status: string; generation?: string; replayed?: boolean; inserted?: Record<string, number>; written?: number };

function tagged<T>(p: Promise<T>): Promise<T> {
  return p.catch((e: { code?: string; message?: string }) => {
    if (e?.code === "40P01") e.message = `DEADLOCK: ${e.message}`;
    if (e?.code === "55P03") e.message = `LOCK TIMEOUT (would hang): ${e.message}`;
    throw e;
  });
}
function background<T>(p: Promise<T>): Pending<T> {
  const r: Pending<T> = { done: false, result: p };
  r.result = p.then((v) => { r.done = true; return v; }, (e) => { r.done = true; throw e; });
  r.result.catch(() => {});
  return r;
}

describe.runIf(LOCAL)("concurrency with migration 10 (real PostgreSQL, separate sessions)", { timeout: 30_000 }, () => {
  let pg: PgModule;
  let admin: Client;
  let dbName = "";
  let url = "";
  let owner: Session;
  let watch: Session;
  const sessions: Session[] = [];
  /** Every lock wait observed, for the report: scenario, waiting session's lock request, holder. */
  const waits: string[] = [];
  let current = "";
  let VERSION = "";
  let n = 0;

  async function open(): Promise<Session> {
    const c = new pg.Client({ connectionString: url });
    await c.connect();
    await c.query("set lock_timeout = '10s'");
    const pid = (await c.query("select pg_backend_pid() as p")).rows[0].p as number;
    const s = { c, pid, q: (sql: string, params?: unknown[]) => tagged(c.query(sql, params)) };
    sessions.push(s);
    return s;
  }
  async function asStudent(sub: string) {
    const s = await open();
    await s.q("set role authenticated");
    await s.q("select set_config('request.jwt.claims', $1, false)", [JSON.stringify({ sub, role: "authenticated" })]);
    return s;
  }
  async function asServer() {
    const s = await open();
    await s.q("set role service_role");
    return s;
  }
  /** Waits until `waiter` is blocked on a lock held by `holder` (or one of them), records the wait, checks it hasn't finished. */
  async function blockedBy(waiter: Session, holder: Session | Session[], pending: Pending<unknown>) {
    const holders = (Array.isArray(holder) ? holder : [holder]).map((h) => h.pid);
    for (let i = 0; i < 400; i++) {
      const r = await watch.q("select pg_blocking_pids($1) as b, wait_event_type as w from pg_stat_activity where pid = $1", [waiter.pid]);
      const row = r.rows[0] as { b: number[]; w: string | null } | undefined;
      if (row?.w === "Lock" && row.b.some((b) => holders.includes(b))) {
        expect(pending.done, "NOT BLOCKED: the waiting session finished before the first one continued").toBe(false);
        const lk = (await watch.q("select locktype, mode, coalesce(relation::regclass::text, '') as rel from pg_locks where pid = $1 and not granted", [waiter.pid])).rows[0] as { locktype: string; mode: string; rel: string } | undefined;
        waits.push(`${current}: pid ${waiter.pid} waits (${lk ? `${lk.locktype} ${lk.mode}${lk.rel ? " on " + lk.rel : ""}` : "lock"}) for ${row.b.filter((b) => holders.includes(b)).join(",")}`);
        return;
      }
      if (pending.done) throw new Error(`NOT BLOCKED: session ${waiter.pid} finished without waiting for ${holders}`);
      await new Promise((res) => setTimeout(res, 10));
    }
    throw new Error(`NOT BLOCKED: session ${waiter.pid} never blocked on session ${holders}`);
  }
  async function cloudRows(sub: string) {
    const out: Record<string, number> = {};
    for (const t of CLOUD_COPY_TABLES) out[t] = Number((await owner.q(`select count(*)::int as n from public.${t} where user_id = $1`, [sub])).rows[0].n);
    return out;
  }
  const total = (r: Record<string, number>) => Object.values(r).reduce((a, b) => a + b, 0);
  const ZERO = Object.fromEntries(CLOUD_COPY_TABLES.map((t) => [t, 0]));
  const seedState = async (sub: string) => {
    const r = (await owner.q("select cloud_seeded_at is not null as seeded, cloud_seed_id::text as seed_id, cloud_generation::text as gen from public.profiles where user_id = $1", [sub])).rows[0] as { seeded: boolean; seed_id: string | null; gen: string } | undefined;
    return r ?? null;
  };
  const gen = async (sub: string) => (await seedState(sub))!.gen;
  const syncState = async (sub: string) => {
    const p = (await owner.q("select sync_enabled as s, cloud_copy_withdrawn_at is not null as m from public.profiles where user_id = $1", [sub])).rows[0] as { s: boolean; m: boolean } | undefined;
    return p ? { sync_enabled: p.s, marker: p.m } : null;
  };
  const cloudHistory = async (sub: string) =>
    ((await owner.q("select coalesce(string_agg(case when granted then 'G' else 'W' end, '' order by recorded_at, id), '') as h from public.consents where user_id = $1 and kind = 'cloud-sync' and version = $2", [sub, VERSION])).rows[0].h as string);
  const profileExists = async (sub: string) => Number((await owner.q("select count(*)::int as n from public.profiles where user_id = $1", [sub])).rows[0].n) === 1;

  // ── Rows in the shape the adapters send (lib/sync/adapters.ts toRow()) ──
  const at = () => new Date().toISOString();
  const rowsFor = (tag: string): Record<string, Record<string, unknown>[]> => ({
    bookmarks: [{ bookmark_id: `b:${tag}`, cls: "11", slug: "kinematics", type: "chapter", chapter_name: "K", label: "K", path: "/class-11/kinematics", bookmarked_at: at(), deleted_at: null }],
    checklist_items: [{ cls: "11", slug: `slug-${tag}`, item: "notes", done: true }],
    revision_rounds: [{ cls: "11", slug: `slug-${tag}`, round: 1, completed_at: at(), deleted_at: null }],
    mistakes: [{ id: randomUUID(), cls: "11", slug: "kinematics", chapter_name: "K", resource_type: "dpp", question_ref: null, category: null, concept_tag: tag, difficulty: "easy", note: "", created_at: at(), resolved_at: null, deleted_at: null }],
    goals: [{ goal_type: `goal-${tag}`, activated_at: at(), deleted_at: null }],
    streaks: [{ current_days: 1, longest_days: 2, last_active_date: null }],
  });
  const seed = async (s: Session, expected: string, copy: unknown, seedId = randomUUID()) =>
    (await s.q("select public.seed_cloud_copy($1::uuid, $2::uuid, $3::jsonb) as r", [expected, seedId, JSON.stringify(copy)])).rows[0].r as Answer;
  const fill = async (s: Session, expected: string, copy: unknown, seedId = randomUUID()) =>
    (await s.q("select public.fill_empty_cloud_copy($1::uuid, $2::uuid, $3::jsonb) as r", [expected, seedId, JSON.stringify(copy)])).rows[0].r as Answer;
  const push = async (s: Session, expected: string, table: string, rows: unknown) =>
    (await s.q("select public.push_cloud_rows($1::uuid, $2, $3::jsonb) as r", [expected, table, JSON.stringify(rows)])).rows[0].r as Answer;
  /** One push per cloud table (the sync engine's batches): five new rows and the streak upsert. Every push must be accepted. */
  async function pushAll(s: Session, expected: string, tag: string) {
    const rows = rowsFor(tag);
    for (const t of CLOUD_COPY_TABLES) {
      const r = await push(s, expected, t, rows[t]);
      expect(r.status, `${t}: push refused`).toBe("pushed");
    }
  }
  const withdraw = (s: Session) => s.q("select public.withdraw_cloud_copies() as r").then((r) => r.rows[0].r as { withdrawn: boolean; withdrawal_recorded: boolean; deleted: Record<string, number> });
  const directWithdrawal = (s: Session) => s.q("insert into public.consents (kind, version, granted) values ('cloud-sync', $1, false)", [VERSION]);
  const purge = (s: Session, sub: string) => s.q("select public.purge_user_data($1) as n", [sub]);
  const request = (s: Session) => s.q("select public.request_account_deletion() as at");

  /** A new student: profile, consents, cloud copies on, nothing seeded yet. */
  async function enabledStudent() {
    n += 1;
    const sub = `00000000-0000-4000-8000-${(0xe00 + n).toString(16).padStart(12, "0")}`;
    await owner.q("insert into auth.users (id, email) values ($1, $2)", [sub, `c4c${n}@example.test`]);
    const s = await asStudent(sub);
    // As the app does it (migrations 20261126000000 and 20261126100000): no age information, and only the
    // student's own consents ('privacy' and 'cloud-sync'; no 'terms').
    await s.q("insert into public.profiles (display_name) values ('CC')");
    for (const k of ["privacy", "cloud-sync"]) await s.q("insert into public.consents (kind, version, granted) values ($1, $2, true)", [k, VERSION]);
    expect((await s.q("select public.enable_sync() as r")).rows[0].r).toBe("enabled");
    await s.c.end();
    return sub;
  }
  /** As db-withdraw-concurrency's syncingStudent(): one row in each cloud table, here created by seeding. */
  async function syncingStudent() {
    const sub = await enabledStudent();
    const s = await asStudent(sub);
    const r = await seed(s, await gen(sub), rowsFor("seed"));
    expect(r.status, "SETUP: seed").toBe("seeded");
    expect(total(await cloudRows(sub)), "SETUP: rows not stored").toBe(6);
    await s.c.end();
    return sub;
  }
  /** The withdrawal invariant: no cloud row, and the account isn't marked seeded. */
  async function withdrawnClean(sub: string, label = "") {
    expect(await cloudRows(sub), `ROW REMAINED ${label}`).toEqual(ZERO);
    expect((await seedState(sub))?.seeded ?? false, `STILL SEEDED ${label}`).toBe(false);
  }

  beforeAll(async () => {
    try {
      const name = "pg";
      pg = (await import(/* @vite-ignore */ name)) as PgModule;
    } catch {
      throw new Error("ATLAS_TEST_PG_URL is set but the `pg` driver isn't installed (npm i -D pg).");
    }
    dbName = `atlas_seed_concurrency_${Date.now().toString(36)}`;
    admin = new pg.Client({ connectionString: URL_ENV });
    await admin.connect();
    await admin.query(`create database ${dbName}`);
    url = URL_ENV.replace(/\/[^/?]*(\?|$)/, `/${dbName}$1`);
    owner = await open();
    watch = await open();
    await owner.q(read("supabase", "tests", "supabase-auth-shim.sql"));
    for (const f of files) await owner.q(read("supabase", "migrations", f));
    await owner.q("update public.app_config set value = 'true' where key in ('adult_sync_permitted', 'account_deletion_enabled')"); // test DB only
    VERSION = (await owner.q("select value from public.app_config where key = 'consent_version'")).rows[0].value as string;
  }, 60_000);

  afterEach(async () => {
    const keep = new Set([owner?.pid, watch?.pid]);
    for (const s of sessions.splice(0)) {
      if (keep.has(s.pid)) sessions.push(s);
      else await s.c.end().catch(() => {});
    }
  });

  afterAll(async () => {
    console.log(`[stage4c] lock waits observed (${waits.length}):\n  ${waits.join("\n  ")}`);
    for (const s of sessions) await s.c.end().catch(() => {});
    if (admin) {
      if (dbName) await admin.query(`drop database if exists ${dbName} with (force)`).catch(() => {});
      await admin.end();
    }
  });
  const scenario = (name: string) => { current = name; };

  // ── The disposable database and the schema through migration 10 ──
  it("S0. safety gate and schema: local disposable database, PostgreSQL 17, migrations 1–10 applied as expected", async () => {
    scenario("S0");
    const u = new URL(URL_ENV.replace(/^postgres(ql)?:/, "http:"));
    const where = (await owner.q("select current_database() as db, version() as v, inet_server_addr()::text as addr, inet_server_port() as port")).rows[0] as { db: string; v: string; addr: string | null; port: number };
    console.log(`[stage4c] target host=${u.hostname} port=${u.port} database=${where.db} server=${where.addr ?? "local socket"}:${where.port} ${where.v.split(" on ")[0]}`);
    expect(["localhost", "127.0.0.1", "[::1]"]).toContain(u.hostname);
    expect(where.db).toBe(dbName);
    expect(where.db).toMatch(/^atlas_seed_concurrency_/); // created by this run, dropped at the end
    expect(where.v).toMatch(/^PostgreSQL 17\./);
    expect(files[files.length - 1]).toBe("20261130120000_seed_cloud_copy.sql");
    expect(files).toHaveLength(10);
    // Migration 9's protections, migration 10's RPCs, revoked direct writes, privileges, seed columns.
    const fns = (await owner.q("select array_agg(proname::text order by proname) as f from pg_proc where pronamespace = 'public'::regnamespace and proname in ('withdraw_cloud_copies', 'begin_cloud_withdrawal', 'atlas_cloud_withdrawal', 'atlas_upload_lock', 'atlas_consent_cap', 'seed_cloud_copy', 'push_cloud_rows', 'atlas_write_cloud_rows')")).rows[0].f;
    expect(fns).toEqual(["atlas_cloud_withdrawal", "atlas_consent_cap", "atlas_upload_lock", "atlas_write_cloud_rows", "begin_cloud_withdrawal", "push_cloud_rows", "seed_cloud_copy", "withdraw_cloud_copies"]);
    expect(Number((await owner.q("select count(*)::int as n from pg_trigger where tgname = 'consents_cloud_withdrawal'")).rows[0].n)).toBe(1);
    for (const t of CLOUD_COPY_TABLES) {
      const p = (await owner.q("select has_table_privilege('authenticated', $1, 'INSERT') as i, has_table_privilege('authenticated', $1, 'UPDATE') as u, has_table_privilege('authenticated', $1, 'SELECT') as s", [`public.${t}`])).rows[0];
      expect(p, t).toEqual({ i: false, u: false, s: true });
    }
    for (const fn of ["seed_cloud_copy(uuid,uuid,jsonb)", "push_cloud_rows(uuid,text,jsonb)"]) {
      const p = (await owner.q("select has_function_privilege('authenticated', $1, 'execute') as a, has_function_privilege('anon', $1, 'execute') as n, has_function_privilege('service_role', $1, 'execute') as s", [`public.${fn}`])).rows[0];
      expect(p, fn).toEqual({ a: true, n: false, s: false });
    }
    expect((await owner.q("select count(*)::int as n from information_schema.columns where table_schema = 'public' and table_name = 'profiles' and column_name in ('cloud_seeded_at', 'cloud_seed_id')")).rows[0].n).toBe(2);
    // Direct writes are refused for a real session too, and a withdrawal clears the seed state.
    const sub = await syncingStudent();
    const s = await asStudent(sub);
    await expect(s.q("insert into public.goals (goal_type, activated_at) values ('direct', now())"), "UPLOAD NOT REFUSED (direct insert)").rejects.toMatchObject({ code: "42501" });
    await expect(s.q("update public.goals set deleted_at = now()"), "UPLOAD NOT REFUSED (direct update)").rejects.toMatchObject({ code: "42501" });
    expect((await seedState(sub))?.seeded).toBe(true);
    await withdraw(s);
    await withdrawnClean(sub);
  });

  // ══ The 20 F-01 scenarios (db-withdraw-concurrency.test.ts), re-run against migration 10 ══
  it("F01-1. the upload holds the profile lock first: the withdrawal waits, then deletes the committed upload", async () => {
    scenario("F01-1");
    const sub = await syncingStudent();
    const g = await gen(sub);
    const U = await asStudent(sub);
    const W = await asStudent(sub);
    await U.q("begin");
    await pushAll(U, g, "in-flight"); // five new rows and the streak upsert, uncommitted
    await W.q("begin");
    const w = background(withdraw(W));
    await blockedBy(W, U, w);
    await U.q("commit");
    const r = await w.result;
    await W.q("commit");
    expect(r.withdrawn).toBe(true);
    expect(r.withdrawal_recorded).toBe(true);
    expect(total(r.deleted), "ROW REMAINED (in-flight rows not deleted)").toBe(11);
    await withdrawnClean(sub);
    expect((await push(U, g, "goals", rowsFor("later").goals)).status, "UPLOAD NOT REFUSED").not.toBe("pushed");
    await withdrawnClean(sub);
  });

  it("F01-2. the withdrawal holds the profile lock first: the waiting upload (snapshot from before the commit) is refused", async () => {
    scenario("F01-2");
    const sub = await syncingStudent();
    const g = await gen(sub);
    const U = await asStudent(sub);
    const W = await asStudent(sub);
    await W.q("begin");
    expect(total((await withdraw(W)).deleted), "SETUP: seeded rows").toBe(6);
    await U.q("begin");
    await U.q("select 1");
    const u = background(push(U, g, "goals", rowsFor("in-flight").goals));
    await blockedBy(U, W, u);
    await W.q("commit");
    expect((await u.result).status, "UPLOAD NOT REFUSED").not.toBe("pushed");
    await U.q("rollback");
    await withdrawnClean(sub);
  });

  it("F01-2b. same, for an upsert whose UPDATE half would hit an existing row: refused, nothing remains", async () => {
    scenario("F01-2b");
    const sub = await syncingStudent();
    const g = await gen(sub);
    const U = await asStudent(sub);
    const W = await asStudent(sub);
    await W.q("begin");
    await withdraw(W);
    await U.q("begin");
    const u = background(push(U, g, "streaks", [{ current_days: 9, longest_days: 9, last_active_date: null }]));
    await blockedBy(U, W, u);
    await W.q("commit");
    expect((await u.result).status, "UPLOAD NOT REFUSED").not.toBe("pushed");
    await U.q("rollback");
    await withdrawnClean(sub);
  });

  it("F01-3. upload first, then account deletion: the purge waits, then deletes the committed upload", async () => {
    scenario("F01-3");
    const sub = await syncingStudent();
    const g = await gen(sub);
    const U = await asStudent(sub);
    const P = await asServer();
    const logBefore = Number((await owner.q("select count(*)::int as n from public.deletion_log")).rows[0].n);
    await U.q("begin");
    await pushAll(U, g, "in-flight");
    await P.q("begin");
    const p = background(purge(P, sub));
    await blockedBy(P, U, p);
    await U.q("commit");
    await p.result;
    await P.q("commit");
    expect(await cloudRows(sub), "ROW REMAINED").toEqual(ZERO);
    expect(await profileExists(sub), "PROFILE REMAINED").toBe(false);
    expect(Number((await owner.q("select count(*)::int as n from public.deletion_log")).rows[0].n)).toBe(logBefore + 1);
  });

  it("F01-4. account deletion first: the waiting upload finds no profile and is refused", async () => {
    scenario("F01-4");
    const sub = await syncingStudent();
    const g = await gen(sub);
    const U = await asStudent(sub);
    const P = await asServer();
    await P.q("begin");
    await purge(P, sub);
    await U.q("begin");
    await U.q("select 1");
    const u = background(push(U, g, "goals", rowsFor("in-flight").goals));
    await blockedBy(U, P, u);
    await P.q("commit");
    expect((await u.result).status, "UPLOAD NOT REFUSED").toBe("no-profile");
    await U.q("rollback");
    expect(await cloudRows(sub), "ROW REMAINED").toEqual(ZERO);
  });

  it("F01-5. no deadlock: an upload that touches a row the purge reached first, then another row (the old order deadlocked)", async () => {
    scenario("F01-5");
    const sub = await syncingStudent();
    const g = await gen(sub);
    const U = await asStudent(sub);
    const P = await asServer();
    await U.q("begin");
    expect((await push(U, g, "streaks", [{ current_days: 1, longest_days: 3, last_active_date: null }])).status).toBe("pushed"); // the last table the purge deletes from
    await P.q("begin");
    const p = background(purge(P, sub));
    await blockedBy(P, U, p);
    const edited = { ...rowsFor("seed").bookmarks[0], label: "edited" };
    expect((await push(U, g, "bookmarks", [edited])).status).toBe("pushed"); // the first table the purge deletes from
    await U.q("commit");
    await p.result;
    await P.q("commit");
    expect(await cloudRows(sub), "ROW REMAINED").toEqual(ZERO);
    expect(await profileExists(sub), "PROFILE REMAINED").toBe(false);
  });

  it("F01-6. withdrawal and account deletion, in both orders: no deadlock, nothing remains", async () => {
    for (const withdrawalFirst of [true, false]) {
      scenario(`F01-6 (withdrawal first: ${withdrawalFirst})`);
      const sub = await syncingStudent();
      const W = await asStudent(sub);
      const P = await asServer();
      const [first, second] = withdrawalFirst ? [W, P] : [P, W];
      await first.q("begin");
      await (withdrawalFirst ? withdraw(W) : purge(P, sub));
      await second.q("begin");
      const s = background<unknown>(withdrawalFirst ? purge(P, sub) : withdraw(W));
      await blockedBy(second, first, s);
      await first.q("commit");
      await s.result;
      await second.q("commit");
      expect(await cloudRows(sub), `ROW REMAINED (withdrawal first: ${withdrawalFirst})`).toEqual(ZERO);
      expect(await profileExists(sub), "PROFILE REMAINED").toBe(false);
    }
  });

  it("F01-7. an upload in flight while a withdrawal and an account deletion both wait: all finish, nothing remains", async () => {
    scenario("F01-7");
    const sub = await syncingStudent();
    const g = await gen(sub);
    const U = await asStudent(sub);
    const W = await asStudent(sub);
    const P = await asServer();
    await U.q("begin");
    await pushAll(U, g, "in-flight");
    await W.q("begin");
    const w = background(withdraw(W));
    await blockedBy(W, U, w);
    await P.q("begin");
    const p = background(purge(P, sub));
    await blockedBy(P, [U, W], p);
    await U.q("commit");
    const r = await w.result;
    expect(total(r.deleted), "ROW REMAINED (in-flight rows not deleted)").toBe(11);
    expect(p.done, "NOT BLOCKED: purge finished before the withdrawal committed").toBe(false);
    await W.q("commit");
    await p.result;
    await P.q("commit");
    expect(await cloudRows(sub), "ROW REMAINED").toEqual(ZERO);
    expect(await profileExists(sub), "PROFILE REMAINED").toBe(false);
  });

  it("F01-8. a deletion request and the purge, in both orders: no deadlock", async () => {
    for (const requestFirst of [true, false]) {
      scenario(`F01-8 (request first: ${requestFirst})`);
      const sub = await syncingStudent();
      const R = await asStudent(sub);
      const P = await asServer();
      const [first, second] = requestFirst ? [R, P] : [P, R];
      await first.q("begin");
      await (requestFirst ? request(R) : purge(P, sub));
      await second.q("begin");
      const s = background(requestFirst ? purge(P, sub) : request(R));
      await blockedBy(second, first, s);
      await first.q("commit");
      await s.result;
      await second.q("commit");
      expect(await cloudRows(sub), `ROW REMAINED (request first: ${requestFirst})`).toEqual(ZERO);
      expect(await profileExists(sub), "PROFILE REMAINED").toBe(false);
    }
  });

  /** A student past the 200-row threshold with `changes` genuine changes in the last 24 hours (planted as the owner). */
  async function cappedStudent(changes: number) {
    n += 1;
    const sub = `00000000-0000-4000-8000-${(0xf00 + n).toString(16).padStart(12, "0")}`;
    await owner.q("insert into auth.users (id, email) values ($1, $2)", [sub, `cap4c${n}@example.test`]);
    await owner.q("alter table public.consents disable trigger consents_cap"); // test setup only
    await owner.q("insert into public.consents (user_id, kind, version, granted, recorded_at) select $1, 'privacy', 'old-version', true, now() - interval '2 days' from generate_series(1, 200)", [sub]);
    await owner.q("insert into public.consents (user_id, kind, version, granted, recorded_at) select $1, 'terms', 'burst', g % 2 = 1, now() - interval '1 hour' + g * interval '1 second' from generate_series(1, $2::int) g", [sub, changes]);
    await owner.q("alter table public.consents enable trigger consents_cap");
    return sub;
  }
  const consentRows = async (sub: string, kind: string, granted: boolean) =>
    Number((await owner.q("select count(*)::int as n from public.consents where user_id = $1 and kind = $2 and version = $3 and granted = $4", [sub, kind, VERSION, granted])).rows[0].n);

  it("F01-9. two fresh grants at the same moment with one allowance left: exactly one is recorded", async () => {
    scenario("F01-9");
    const sub = await cappedStudent(19);
    const A = await asStudent(sub);
    const B = await asStudent(sub);
    await A.q("begin");
    await A.q("insert into public.consents (kind, version, granted) values ('privacy', $1, true)", [VERSION]);
    await B.q("begin");
    const b = background(B.q("insert into public.consents (kind, version, granted) values ('cloud-sync', $1, true)", [VERSION]));
    await blockedBy(B, A, b);
    await A.q("commit");
    await expect(b.result, "ALLOWANCE BYPASSED").rejects.toMatchObject({ code: "54000" });
    await B.q("rollback");
    expect(await consentRows(sub, "privacy", true), "ALLOWANCE BYPASSED").toBe(1);
    expect(await consentRows(sub, "cloud-sync", true), "ALLOWANCE BYPASSED").toBe(0);
  });

  it("F01-10. the same first refusal sent twice at the same moment: one row, the second is skipped", async () => {
    scenario("F01-10");
    const sub = await cappedStudent(20);
    const A = await asStudent(sub);
    const B = await asStudent(sub);
    await A.q("begin");
    await A.q("insert into public.consents (kind, version, granted) values ('privacy', $1, false)", [VERSION]);
    await B.q("begin");
    const b = background(B.q("insert into public.consents (kind, version, granted) values ('privacy', $1, false)", [VERSION]));
    await blockedBy(B, A, b);
    await A.q("commit");
    await b.result;
    await B.q("commit");
    expect(await consentRows(sub, "privacy", false), "DUPLICATE ROW").toBe(1);
  });

  it("F01-11. upload first, then a DIRECT withdrawal: the withdrawal waits, then deletes the committed upload and turns sync off", async () => {
    scenario("F01-11");
    const sub = await syncingStudent();
    const g = await gen(sub);
    const U = await asStudent(sub);
    const D = await asStudent(sub);
    await U.q("begin");
    await pushAll(U, g, "in-flight");
    const d = background(directWithdrawal(D));
    await blockedBy(D, U, d);
    await U.q("commit");
    await d.result;
    await withdrawnClean(sub, "(direct withdrawal)");
    expect(await syncState(sub)).toEqual({ sync_enabled: false, marker: true });
    expect(await cloudHistory(sub)).toBe("GW");
  });

  it("F01-12. a DIRECT withdrawal first: the waiting upload (snapshot from before the commit) is refused, insert and upsert", async () => {
    for (const [table, rows] of [["goals", rowsFor("in-flight").goals], ["streaks", [{ current_days: 9, longest_days: 9, last_active_date: null }]]] as const) {
      scenario(`F01-12 (${table})`);
      const sub = await syncingStudent();
      const g = await gen(sub);
      const U = await asStudent(sub);
      const D = await asStudent(sub);
      await D.q("begin");
      await directWithdrawal(D);
      await U.q("begin");
      await U.q("select 1");
      const u = background(push(U, g, table, rows));
      await blockedBy(U, D, u);
      await D.q("commit");
      expect((await u.result).status, "UPLOAD NOT REFUSED").not.toBe("pushed");
      await U.q("rollback");
      await withdrawnClean(sub);
    }
  });

  it("F01-13. deadlock regression: a direct withdrawal and withdraw_cloud_copies(), in both orders: no deadlock, one withdrawal row, nothing remains", async () => {
    {
      scenario("F01-13a");
      const sub = await syncingStudent();
      const W = await asStudent(sub);
      const D = await asStudent(sub);
      await W.q("begin");
      await W.q("select 1 from public.profiles where user_id = auth.uid() for no key update"); // = withdraw_cloud_copies() step a
      const d = background(directWithdrawal(D));
      await blockedBy(D, W, d);
      const r = await withdraw(W);
      await W.q("commit");
      await d.result;
      expect(total(r.deleted), "ROW REMAINED").toBe(6);
      expect(r.withdrawal_recorded).toBe(true);
      expect(await cloudHistory(sub), "DUPLICATE ROW").toBe("GW");
      await withdrawnClean(sub);
    }
    {
      scenario("F01-13b");
      const sub = await syncingStudent();
      const W = await asStudent(sub);
      const D = await asStudent(sub);
      await D.q("begin");
      await directWithdrawal(D);
      await W.q("begin");
      const w = background(withdraw(W));
      await blockedBy(W, D, w);
      await D.q("commit");
      const r = await w.result;
      await W.q("commit");
      expect(r).toEqual({ withdrawn: true, withdrawal_recorded: true, deleted: ZERO });
      expect(await cloudHistory(sub), "DUPLICATE ROW").toBe("GW");
      await withdrawnClean(sub);
    }
  });

  it("F01-14. two direct withdrawals at the same moment (two tabs): the second waits and is skipped; no deadlock", async () => {
    scenario("F01-14");
    const sub = await syncingStudent();
    const A = await asStudent(sub);
    const B = await asStudent(sub);
    await A.q("begin");
    await directWithdrawal(A);
    const b = background(directWithdrawal(B));
    await blockedBy(B, A, b);
    await A.q("commit");
    expect((await b.result).rowCount, "DUPLICATE ROW").toBe(0);
    expect(await cloudHistory(sub), "DUPLICATE ROW").toBe("GW");
    await withdrawnClean(sub);
  });

  it("F01-15. a direct withdrawal and the account purge, in both orders: no deadlock, nothing remains", async () => {
    for (const withdrawalFirst of [true, false]) {
      scenario(`F01-15 (withdrawal first: ${withdrawalFirst})`);
      const sub = await syncingStudent();
      const D = await asStudent(sub);
      const P = await asServer();
      const [first, second] = withdrawalFirst ? [D, P] : [P, D];
      await first.q("begin");
      await (withdrawalFirst ? directWithdrawal(D) : purge(P, sub));
      await second.q("begin");
      const s = background<unknown>(withdrawalFirst ? purge(P, sub) : directWithdrawal(D));
      await blockedBy(second, first, s);
      await first.q("commit");
      await s.result;
      await second.q("commit");
      expect(await cloudRows(sub), `ROW REMAINED (withdrawal first: ${withdrawalFirst})`).toEqual(ZERO);
      expect(await profileExists(sub), "PROFILE REMAINED").toBe(false);
    }
  });

  it("F01-16. a direct withdrawal and a deletion request, in both orders: no deadlock; sync off; nothing remains", async () => {
    for (const withdrawalFirst of [true, false]) {
      scenario(`F01-16 (withdrawal first: ${withdrawalFirst})`);
      const sub = await syncingStudent();
      const D = await asStudent(sub);
      const R = await asStudent(sub);
      const [first, second] = withdrawalFirst ? [D, R] : [R, D];
      await first.q("begin");
      await (withdrawalFirst ? directWithdrawal(D) : request(R));
      await second.q("begin");
      const s = background<unknown>(withdrawalFirst ? request(R) : directWithdrawal(D));
      await blockedBy(second, first, s);
      await first.q("commit");
      await s.result;
      await second.q("commit");
      await withdrawnClean(sub, `(withdrawal first: ${withdrawalFirst})`);
      expect((await syncState(sub))?.sync_enabled).toBe(false);
      expect(Number((await owner.q("select count(*)::int as n from public.deletion_requests where user_id = $1", [sub])).rows[0].n)).toBe(1);
    }
  });

  it("F01-17. an upload in flight while a direct withdrawal and the purge both wait: all finish, nothing remains", async () => {
    scenario("F01-17");
    const sub = await syncingStudent();
    const g = await gen(sub);
    const U = await asStudent(sub);
    const D = await asStudent(sub);
    const P = await asServer();
    await U.q("begin");
    await pushAll(U, g, "in-flight");
    await D.q("begin");
    const d = background(directWithdrawal(D));
    await blockedBy(D, U, d);
    await P.q("begin");
    const p = background(purge(P, sub));
    await blockedBy(P, [U, D], p);
    await U.q("commit");
    await d.result;
    expect(p.done, "NOT BLOCKED: purge finished before the withdrawal committed").toBe(false);
    await D.q("commit");
    expect(await cloudRows(sub), "ROW REMAINED (in-flight rows not deleted by the direct withdrawal)").toEqual(ZERO);
    await p.result;
    await P.q("commit");
    expect(await cloudRows(sub), "ROW REMAINED").toEqual(ZERO);
    expect(await profileExists(sub), "PROFILE REMAINED").toBe(false);
  });

  it("F01-18. a fresh grant racing a direct withdrawal: recorded after it, but uploads stay refused until enable_sync() and a new seed", async () => {
    scenario("F01-18");
    const sub = await syncingStudent();
    const D = await asStudent(sub);
    const G = await asStudent(sub);
    await D.q("begin");
    await directWithdrawal(D);
    const g = background(G.q("insert into public.consents (kind, version, granted) values ('cloud-sync', $1, true)", [VERSION]));
    await blockedBy(G, D, g); // waits at the profile row
    await D.q("commit");
    await g.result;
    expect(await cloudHistory(sub)).toBe("GWG");
    expect(await syncState(sub)).toEqual({ sync_enabled: false, marker: true });
    const after = await gen(sub);
    expect((await push(G, after, "goals", rowsFor("after-race").goals)).status, "UPLOAD NOT REFUSED").not.toBe("pushed");
    await withdrawnClean(sub);
    expect((await G.q("select public.enable_sync() as r")).rows[0].r).toBe("enabled");
    // Migration 10: the withdrawn copy is unseeded, so ordinary writes still wait for a new seed.
    expect((await push(G, after, "goals", rowsFor("after-enable").goals)).status, "UPLOAD NOT REFUSED (unseeded)").toBe("not-seeded");
    expect((await seed(G, after, rowsFor("fresh"))).status).toBe("seeded");
    expect((await push(G, await gen(sub), "goals", rowsFor("after-seed").goals)).status).toBe("pushed");
  });

  it("F01-19. lock mode: a session already holding the profile FOR SHARE records a consent while a direct withdrawal waits: no deadlock", async () => {
    scenario("F01-19");
    const sub = await syncingStudent();
    const G = await asStudent(sub);
    const D = await asStudent(sub);
    await G.q("begin");
    await G.q("select 1 from public.profiles where user_id = auth.uid() for share");
    const d = background(directWithdrawal(D));
    await blockedBy(D, G, d);
    await G.q("insert into public.consents (kind, version, granted) values ('privacy', $1, true)", [VERSION]);
    await G.q("commit");
    await d.result;
    expect(await cloudHistory(sub)).toBe("GW");
    await withdrawnClean(sub);
  });

  // ══ Stage 4C scenarios A–H ══
  it("A. two devices seed at once (same generation, different seed ids and payloads): exactly one copy, never mixed", async () => {
    scenario("A1");
    const sub = await enabledStudent();
    const g0 = await gen(sub);
    const A = await asStudent(sub);
    const B = await asStudent(sub);
    await A.q("begin");
    expect((await seed(A, g0, rowsFor("dev-a"))).status).toBe("seeded"); // uncommitted
    const b = background(seed(B, g0, rowsFor("dev-b")));
    await blockedBy(B, A, b);
    await A.q("commit");
    expect(["already-exists", "generation-changed"]).toContain((await b.result).status);
    const goals = (await owner.q("select goal_type from public.goals where user_id = $1 order by 1", [sub])).rows.map((r) => r.goal_type);
    expect(goals, "MIXED COPY").toEqual(["goal-dev-a"]);
    expect(total(await cloudRows(sub)), "MIXED COPY").toBe(6);
    // The first seed fails (an invalid row) after the second started: nothing of it is visible, the second wins alone.
    scenario("A2");
    const sub2 = await enabledStudent();
    const g2 = await gen(sub2);
    const A2 = await asStudent(sub2);
    const B2 = await asStudent(sub2);
    await A2.q("begin");
    await A2.q("select 1 from public.profiles where user_id = auth.uid() for no key update"); // A's seed holds the lock...
    const b2 = background(seed(B2, g2, rowsFor("dev-b")));
    await blockedBy(B2, A2, b2);
    await expect(seed(A2, g2, { ...rowsFor("dev-a"), goals: [{ goal_type: "Not Valid", activated_at: at(), deleted_at: null }] })).rejects.toMatchObject({ code: "23514" }); // ...and fails
    await A2.q("rollback");
    expect((await b2.result).status).toBe("seeded");
    const goals2 = (await owner.q("select goal_type from public.goals where user_id = $1", [sub2])).rows.map((r) => r.goal_type);
    expect(goals2, "MIXED COPY (partial seed visible)").toEqual(["goal-dev-b"]);
  });

  it("B. seed versus push, both orders: no push writes into a copy it didn't read; no partial seed is visible", async () => {
    // B1: the seed holds the lock; a push with the pre-seed generation waits, then is refused.
    scenario("B1");
    const sub = await enabledStudent();
    const g0 = await gen(sub);
    const S = await asStudent(sub);
    const U = await asStudent(sub);
    await S.q("begin");
    expect((await seed(S, g0, rowsFor("seeded"))).status).toBe("seeded");
    const u = background(push(U, g0, "goals", rowsFor("stale").goals));
    await blockedBy(U, S, u);
    await S.q("commit");
    expect((await u.result).status, "UPLOAD NOT REFUSED (old generation into the new copy)").toBe("generation-changed");
    expect((await owner.q("select count(*)::int as n from public.goals where user_id = $1 and goal_type = 'goal-stale'", [sub])).rows[0].n, "UPLOAD NOT REFUSED").toBe(0);
    // B2: a push holds the lock (unseeded: refused, but its transaction stays open); the seed waits, then succeeds alone.
    scenario("B2");
    const sub2 = await enabledStudent();
    const g2 = await gen(sub2);
    const U2 = await asStudent(sub2);
    const S2 = await asStudent(sub2);
    await U2.q("begin");
    expect((await push(U2, g2, "goals", rowsFor("early").goals)).status).toBe("not-seeded");
    const s2 = background(seed(S2, g2, rowsFor("seeded")));
    await blockedBy(S2, U2, s2);
    await U2.q("commit");
    expect((await s2.result).status).toBe("seeded");
    expect(total(await cloudRows(sub2)), "MIXED COPY").toBe(6);
    // B3: on a seeded copy, a valid push holds the lock; a second device's seed waits, then gets already-exists.
    scenario("B3");
    const sub3 = await syncingStudent();
    const g3 = await gen(sub3);
    const U3 = await asStudent(sub3);
    const S3 = await asStudent(sub3);
    await U3.q("begin");
    expect((await push(U3, g3, "goals", rowsFor("valid").goals)).status).toBe("pushed");
    const s3 = background(seed(S3, g3, rowsFor("other-device")));
    await blockedBy(S3, U3, s3);
    await U3.q("commit");
    expect((await s3.result).status).toBe("already-exists");
    expect(total(await cloudRows(sub3)), "MIXED COPY").toBe(7);
  });

  it("C. push versus withdrawal, both orders, RPC and direct: no old cloud data survives; a stale push is refused", async () => {
    for (const via of ["rpc", "direct"] as const) {
      scenario(`C1 (${via}) push first`);
      const sub = await syncingStudent();
      const g = await gen(sub);
      const U = await asStudent(sub);
      const W = await asStudent(sub);
      await U.q("begin");
      await pushAll(U, g, "in-flight");
      const w = background<unknown>(via === "rpc" ? withdraw(W) : directWithdrawal(W));
      await blockedBy(W, U, w);
      await U.q("commit");
      await w.result;
      await withdrawnClean(sub, `(${via})`);
      scenario(`C2 (${via}) withdrawal first`);
      const sub2 = await syncingStudent();
      const g2 = await gen(sub2);
      const U2 = await asStudent(sub2);
      const W2 = await asStudent(sub2);
      await W2.q("begin");
      await (via === "rpc" ? withdraw(W2) : directWithdrawal(W2));
      const u2 = background(push(U2, g2, "goals", rowsFor("stale").goals));
      await blockedBy(U2, W2, u2);
      await W2.q("commit");
      expect((await u2.result).status, "UPLOAD NOT REFUSED").not.toBe("pushed");
      await withdrawnClean(sub2, `(${via})`);
    }
  });

  it("D. seed versus withdrawal, both orders: a completed withdrawal leaves no rows and no seed state; a seed never revives the copy", async () => {
    scenario("D1 seed first");
    const sub = await enabledStudent();
    const S = await asStudent(sub);
    const W = await asStudent(sub);
    await S.q("begin");
    expect((await seed(S, await gen(sub), rowsFor("seeded"))).status).toBe("seeded");
    const w = background(withdraw(W));
    await blockedBy(W, S, w);
    await S.q("commit");
    expect(total((await w.result).deleted)).toBe(6);
    await withdrawnClean(sub);
    scenario("D2 withdrawal first");
    const sub2 = await enabledStudent();
    const g2 = await gen(sub2);
    const S2 = await asStudent(sub2);
    const W2 = await asStudent(sub2);
    await W2.q("begin");
    await withdraw(W2);
    const s2 = background(seed(S2, g2, rowsFor("late")));
    await blockedBy(S2, W2, s2);
    await W2.q("commit");
    expect(["not-allowed", "generation-changed"]).toContain((await s2.result).status);
    await withdrawnClean(sub2);
  });

  it("E. push versus purge, both orders: no orphaned row, no profile, nothing partial", async () => {
    for (const pushFirst of [true, false]) {
      scenario(`E (push first: ${pushFirst})`);
      const sub = await syncingStudent();
      const g = await gen(sub);
      const U = await asStudent(sub);
      const P = await asServer();
      if (pushFirst) {
        await U.q("begin");
        await pushAll(U, g, "in-flight");
        const p = background(purge(P, sub));
        await blockedBy(P, U, p);
        await U.q("commit");
        await p.result;
      } else {
        await P.q("begin");
        await purge(P, sub);
        const u = background(push(U, g, "goals", rowsFor("late").goals));
        await blockedBy(U, P, u);
        await P.q("commit");
        expect((await u.result).status, "UPLOAD NOT REFUSED").toBe("no-profile");
      }
      expect(await cloudRows(sub), "ROW REMAINED").toEqual(ZERO);
      expect(await profileExists(sub), "PROFILE REMAINED").toBe(false);
    }
  });

  it("F. seed or push versus request_account_deletion, both orders: a pending deletion blocks new writes; no deadlock", async () => {
    for (const op of ["seed", "push"] as const) {
      for (const writeFirst of [true, false]) {
        scenario(`F (${op}, ${writeFirst ? "write" : "request"} first)`);
        const sub = op === "seed" ? await enabledStudent() : await syncingStudent();
        const g = await gen(sub);
        const X = await asStudent(sub);
        const R = await asStudent(sub);
        const write = () => (op === "seed" ? seed(X, g, rowsFor("w")) : push(X, g, "goals", rowsFor("w").goals));
        const ok = op === "seed" ? "seeded" : "pushed";
        if (writeFirst) {
          await X.q("begin");
          expect((await write()).status).toBe(ok);
          const r = background(request(R));
          await blockedBy(R, X, r);
          await X.q("commit");
          await r.result;
        } else {
          await R.q("begin");
          await request(R);
          const x = background(write());
          await blockedBy(X, R, x);
          await R.q("commit");
          expect((await x.result).status, "UPLOAD NOT REFUSED (deletion pending)").toBe("not-allowed");
          if (op === "seed") expect((await seedState(sub))?.seeded, "seeded while deletion pending").toBe(false);
        }
        // From now on nothing is written: the deletion is pending.
        const after = await asStudent(sub);
        expect((await push(after, await gen(sub), "goals", rowsFor("after").goals)).status, "UPLOAD NOT REFUSED").not.toBe("pushed");
        expect((await syncState(sub))?.sync_enabled).toBe(false);
      }
    }
  });

  it("G. seed versus a directly recorded withdrawal (the trigger), both orders: serialised; nothing remains seeded", async () => {
    scenario("G1 seed first");
    const sub = await enabledStudent();
    const S = await asStudent(sub);
    const D = await asStudent(sub);
    await S.q("begin");
    expect((await seed(S, await gen(sub), rowsFor("seeded"))).status).toBe("seeded");
    const d = background(directWithdrawal(D));
    await blockedBy(D, S, d);
    await S.q("commit");
    await d.result;
    await withdrawnClean(sub);
    scenario("G2 withdrawal first");
    const sub2 = await enabledStudent();
    const g2 = await gen(sub2);
    const S2 = await asStudent(sub2);
    const D2 = await asStudent(sub2);
    await D2.q("begin");
    await directWithdrawal(D2);
    const s2 = background(seed(S2, g2, rowsFor("late")));
    await blockedBy(S2, D2, s2);
    await D2.q("commit");
    expect(["not-allowed", "generation-changed"]).toContain((await s2.result).status);
    await withdrawnClean(sub2);
  });

  it("H. three-way: seed, push and withdrawal overlapping; every final state keeps the invariants", async () => {
    // H1: a push in flight on a seeded copy; another device's seed and a withdrawal queue behind it.
    scenario("H1");
    const sub = await syncingStudent();
    const g = await gen(sub);
    const U = await asStudent(sub);
    const S = await asStudent(sub);
    const W = await asStudent(sub);
    await U.q("begin");
    await pushAll(U, g, "in-flight");
    const s = background(seed(S, g, rowsFor("other-device")));
    await blockedBy(S, U, s);
    const w = background(withdraw(W));
    await blockedBy(W, [U, S], w);
    await U.q("commit");
    expect((await s.result).status).toBe("already-exists");
    expect(total((await w.result).deleted), "ROW REMAINED").toBe(11);
    await withdrawnClean(sub);
    // H2: a seed in flight on an empty copy; a push (old generation) and a withdrawal queue behind it.
    scenario("H2");
    const sub2 = await enabledStudent();
    const g2 = await gen(sub2);
    const S2 = await asStudent(sub2);
    const U2 = await asStudent(sub2);
    const W2 = await asStudent(sub2);
    await S2.q("begin");
    expect((await seed(S2, g2, rowsFor("seeded"))).status).toBe("seeded");
    const u2 = background(push(U2, g2, "goals", rowsFor("stale").goals));
    await blockedBy(U2, S2, u2);
    const w2 = background(withdraw(W2));
    await blockedBy(W2, [S2, U2], w2);
    await S2.q("commit");
    expect((await u2.result).status, "UPLOAD NOT REFUSED").not.toBe("pushed");
    await w2.result;
    await withdrawnClean(sub2);
    // H3: a withdrawal in flight; a seed and a push queue behind it; afterwards nothing exists and nothing is seeded.
    scenario("H3");
    const sub3 = await syncingStudent();
    const g3 = await gen(sub3);
    const W3 = await asStudent(sub3);
    const S3 = await asStudent(sub3);
    const U3 = await asStudent(sub3);
    await W3.q("begin");
    await withdraw(W3);
    const s3 = background(seed(S3, g3, rowsFor("late")));
    await blockedBy(S3, W3, s3);
    const u3 = background(push(U3, g3, "goals", rowsFor("late").goals));
    await blockedBy(U3, [W3, S3], u3);
    await W3.q("commit");
    expect((await s3.result).status).not.toBe("seeded");
    expect((await u3.result).status, "UPLOAD NOT REFUSED").not.toBe("pushed");
    await withdrawnClean(sub3);
  });
  it("I. a seed from a stale view (generation read before a withdrawal and re-consent) is refused (sequential by nature: not a race)", async () => {
    // A generation changes only through a withdrawal (sync off) or a seed (copy seeded), so an unseeded copy
    // with sync allowed and a different generation needs a withdrawal AND a later re-consent: separate operations.
    scenario("I");
    const sub = await enabledStudent();
    const stale = await gen(sub); // device A reads the state, then waits for the student to choose
    const B = await asStudent(sub);
    await withdraw(B); // meanwhile, on device B: withdraw...
    await B.q("insert into public.consents (kind, version, granted) values ('cloud-sync', $1, true)", [VERSION]);
    expect((await B.q("select public.enable_sync() as r")).rows[0].r).toBe("enabled"); // ...and consent again
    const A = await asStudent(sub);
    expect((await seed(A, stale, rowsFor("stale-view"))).status, "UPLOAD NOT REFUSED (seed from a stale view)").toBe("generation-changed");
    await withdrawnClean(sub);
  });

  it("J. seed versus begin_cloud_withdrawal(), both orders: the seed state never outlives the withdrawal's first step", async () => {
    scenario("J1 seed first");
    const sub = await enabledStudent();
    const S = await asStudent(sub);
    const B = await asStudent(sub);
    await S.q("begin");
    expect((await seed(S, await gen(sub), rowsFor("seeded"))).status).toBe("seeded");
    const b = background(B.q("select public.begin_cloud_withdrawal() as ok"));
    await blockedBy(B, S, b);
    await S.q("commit");
    await b.result;
    expect((await seedState(sub))?.seeded, "STILL SEEDED after begin_cloud_withdrawal()").toBe(false);
    expect((await syncState(sub))?.sync_enabled).toBe(false);
    scenario("J2 begin first");
    const sub2 = await enabledStudent();
    const g2 = await gen(sub2);
    const S2 = await asStudent(sub2);
    const B2 = await asStudent(sub2);
    await B2.q("begin");
    await B2.q("select public.begin_cloud_withdrawal()");
    const s2 = background(seed(S2, g2, rowsFor("late")));
    await blockedBy(S2, B2, s2);
    await B2.q("commit");
    expect(["not-allowed", "generation-changed"]).toContain((await s2.result).status);
    await withdrawnClean(sub2);
  });

  it("K. withdraw_cloud_copies() whose own consent insert fails (injected, test database only) still clears the seed state", async () => {
    // In every ordinary flow the RPC's consent insert fires the withdrawal trigger, which clears the seed state too.
    // Here the insert is made to fail, so only the RPC's own update can clear it.
    scenario("K");
    const sub = await syncingStudent();
    await owner.q("create function public.test_refuse_cloud_withdrawal() returns trigger language plpgsql as $$ begin if new.kind = 'cloud-sync' and not new.granted then raise exception 'injected failure'; end if; return new; end $$");
    await owner.q("create trigger test_refuse_cloud_withdrawal before insert on public.consents for each row execute function public.test_refuse_cloud_withdrawal()");
    try {
      const W = await asStudent(sub);
      const r = await withdraw(W);
      expect(r.withdrawal_recorded).toBe(false); // the injected failure
      await withdrawnClean(sub, "(consent insert failed)");
    } finally {
      await owner.q("drop trigger if exists test_refuse_cloud_withdrawal on public.consents; drop function if exists public.test_refuse_cloud_withdrawal()");
    }
  });

  // ── Stage 4D (T-33): two devices pushing overlapping rows at once ──
  const goalRows = (...names: string[]) => names.map((g) => ({ goal_type: g, activated_at: at(), deleted_at: null }));
  const goalsOf = async (sub: string) => (await owner.q("select goal_type from public.goals where user_id = $1 order by 1", [sub])).rows.map((r) => r.goal_type);

  it("L1. two devices push the same rows in the same (key) order, as the client sends them: the second waits, then both land; no deadlock, no duplicate", async () => {
    scenario("L1");
    const sub = await syncingStudent();
    const g = await gen(sub);
    const A = await asStudent(sub);
    const B = await asStudent(sub);
    await A.q("begin");
    expect((await push(A, g, "goals", goalRows("goal-k1", "goal-k2", "goal-k3"))).status).toBe("pushed"); // uncommitted: holds those rows
    const b = background(push(B, g, "goals", goalRows("goal-k1", "goal-k2", "goal-k3", "goal-k4")));
    await blockedBy(B, A, b); // B waits at the profile row (push takes it FOR NO KEY UPDATE), before touching any cloud row
    await A.q("commit");
    expect((await b.result).status).toBe("pushed");
    expect(await goalsOf(sub)).toEqual(["goal-k1", "goal-k2", "goal-k3", "goal-k4", "goal-seed"]);
  });

  it("L2. two devices writing rows in opposite orders can't form a lock cycle: the second waits at the profile row before any cloud row; no 40P01, both land", async () => {
    // Before the owner review of 2026-12-04, push took the profile FOR SHARE, and this interleaving deadlocked (40P01).
    scenario("L2");
    const sub = await syncingStudent();
    const g = await gen(sub);
    const A = await asStudent(sub);
    const B = await asStudent(sub);
    await A.q("begin");
    await B.q("begin");
    expect((await push(A, g, "goals", goalRows("goal-x"))).status).toBe("pushed");
    const b1 = background(push(B, g, "goals", goalRows("goal-y")));
    await blockedBy(B, A, b1); // B holds no cloud row…
    expect((await push(A, g, "goals", goalRows("goal-y"))).status).toBe("pushed"); // …so A takes goal-y without waiting
    await A.q("commit");
    expect((await b1.result).status).toBe("pushed");
    expect((await push(B, g, "goals", goalRows("goal-x"))).status).toBe("pushed");
    await B.q("commit");
    expect(await goalsOf(sub)).toEqual(["goal-seed", "goal-x", "goal-y"]);
  });

  // The row limits (atlas_row_cap) count without a lock of their own; the profile lock makes them exact.
  async function goalsUpTo(sub: string, g: string, n: number) {
    const have = (await goalsOf(sub)).length;
    const fill = Array.from({ length: n - have }, (_, i) => `goal-fill-${String(i).padStart(2, "0")}`);
    expect((await push(await asStudent(sub), g, "goals", goalRows(...fill))).status, "SETUP: fill").toBe("pushed");
    expect((await goalsOf(sub)).length, "SETUP: goals").toBe(n);
  }

  it("L3. two devices each add one goal at 49 of 50: the second waits, then is refused (54000); exactly 50 goals remain", async () => {
    scenario("L3");
    const sub = await syncingStudent();
    const g = await gen(sub);
    await goalsUpTo(sub, g, 49);
    const A = await asStudent(sub);
    const B = await asStudent(sub);
    await A.q("begin");
    expect((await push(A, g, "goals", goalRows("goal-last-a"))).status).toBe("pushed"); // uncommitted: 50 for A
    const b = background(push(B, g, "goals", goalRows("goal-last-b")));
    await blockedBy(B, A, b);
    await A.q("commit");
    await expect(b.result, "LIMIT EXCEEDED: the second push was accepted").rejects.toMatchObject({ code: "54000" });
    const goals = await goalsOf(sub);
    expect(goals, "LIMIT EXCEEDED").toHaveLength(50);
    expect(goals).toContain("goal-last-a");
    expect(goals).not.toContain("goal-last-b");
  });

  it("L4. at 48 of 50, two devices each add two goals: the second push is refused as a whole (nothing partial); updating an existing goal at the limit still works", async () => {
    scenario("L4");
    const sub = await syncingStudent();
    const g = await gen(sub);
    await goalsUpTo(sub, g, 48);
    const A = await asStudent(sub);
    const B = await asStudent(sub);
    await A.q("begin");
    expect((await push(A, g, "goals", goalRows("goal-a1", "goal-a2"))).status).toBe("pushed");
    const b = background(push(B, g, "goals", goalRows("goal-b1", "goal-b2")));
    await blockedBy(B, A, b);
    await A.q("commit");
    await expect(b.result, "LIMIT EXCEEDED: the second push was accepted").rejects.toMatchObject({ code: "54000" });
    const goals = await goalsOf(sub);
    expect(goals, "LIMIT EXCEEDED").toHaveLength(50);
    expect(goals.filter((x) => String(x).startsWith("goal-b")), "PARTIAL PUSH").toEqual([]);
    // At the limit, an existing goal can still change (the conflict path never counts against the limit).
    expect((await push(B, g, "goals", [{ goal_type: "goal-a1", activated_at: at(), deleted_at: at() }])).status).toBe("pushed");
    expect(await goalsOf(sub)).toHaveLength(50);
  });

  // ── Option 2 (owner decision 2026-12-04): fill_empty_cloud_copy() under real concurrency ──
  /** A student whose copy exists and is completely empty (another device chose "Create an empty cloud copy"). */
  async function emptyCopyStudent() {
    const sub = await enabledStudent();
    const s = await asStudent(sub);
    expect((await seed(s, await gen(sub), {})).status, "SETUP: empty copy").toBe("seeded");
    expect(total(await cloudRows(sub)), "SETUP: not empty").toBe(0);
    return sub;
  }

  it("M1. a push to the empty copy holds the profile lock first: the fill waits, then is refused 'not-empty'; only the push's row exists", async () => {
    scenario("M1");
    const sub = await emptyCopyStudent();
    const g = await gen(sub);
    const U = await asStudent(sub);
    const F = await asStudent(sub);
    await U.q("begin");
    expect((await push(U, g, "goals", goalRows("goal-first"))).status).toBe("pushed");
    const f = background(fill(F, g, rowsFor("fill")));
    await blockedBy(F, U, f); // the emptiness check can't run before the push commits
    await U.q("commit");
    expect((await f.result).status, "FILLED A NON-EMPTY COPY").toBe("not-empty");
    expect(await goalsOf(sub)).toEqual(["goal-first"]);
    expect(total(await cloudRows(sub))).toBe(1);
    expect((await seedState(sub))!.gen).toBe(g);
  });

  it("M2. the fill holds the profile lock first: a push for the empty copy's generation waits, then is refused 'generation-changed'; only the fill's rows exist", async () => {
    scenario("M2");
    const sub = await emptyCopyStudent();
    const g = await gen(sub);
    const F = await asStudent(sub);
    const U = await asStudent(sub);
    await F.q("begin");
    const id = randomUUID();
    expect((await fill(F, g, rowsFor("fill"), id)).status).toBe("filled");
    const u = background(push(U, g, "goals", goalRows("goal-late")));
    await blockedBy(U, F, u);
    await F.q("commit");
    expect((await u.result).status, "PUSHED INTO A COPY IT DIDN'T READ").toBe("generation-changed");
    expect(await goalsOf(sub)).toEqual(["goal-fill"]);
    expect(total(await cloudRows(sub))).toBe(6);
    expect((await seedState(sub))!.seed_id).toBe(id);
  });

  it("M3. two devices fill the same empty copy at once: exactly one succeeds; the other waits and is refused; never mixed", async () => {
    scenario("M3");
    const sub = await emptyCopyStudent();
    const g = await gen(sub);
    const A = await asStudent(sub);
    const B = await asStudent(sub);
    await A.q("begin");
    const idA = randomUUID();
    expect((await fill(A, g, rowsFor("a"), idA)).status).toBe("filled");
    const b = background(fill(B, g, rowsFor("b")));
    await blockedBy(B, A, b);
    await A.q("commit");
    expect(["generation-changed", "not-empty"], "BOTH FILLED").toContain((await b.result).status);
    expect(await goalsOf(sub)).toEqual(["goal-a"]);
    expect(total(await cloudRows(sub))).toBe(6);
    expect((await seedState(sub))!.seed_id).toBe(idA);
    // A's lost answer, retried after the race: replayed, nothing written twice.
    expect(await fill(A, g, rowsFor("a"), idA)).toMatchObject({ status: "filled", replayed: true });
    expect(total(await cloudRows(sub))).toBe(6);
  });

  it("M4. fill versus withdrawal, both orders: no filled row survives a withdrawal; a fill never revives a withdrawn copy", async () => {
    for (const fillFirst of [true, false]) {
      scenario(`M4 (fill first: ${fillFirst})`);
      const sub = await emptyCopyStudent();
      const g = await gen(sub);
      const F = await asStudent(sub);
      const W = await asStudent(sub);
      if (fillFirst) {
        await F.q("begin");
        expect((await fill(F, g, rowsFor("fill"))).status).toBe("filled");
        const w = background(withdraw(W));
        await blockedBy(W, F, w);
        await F.q("commit");
        expect(total((await w.result).deleted), "ROW REMAINED").toBe(6);
      } else {
        await W.q("begin");
        await withdraw(W);
        const f = background(fill(F, g, rowsFor("late")));
        await blockedBy(F, W, f);
        await W.q("commit");
        expect((await f.result).status, "FILLED A WITHDRAWN COPY").not.toBe("filled");
      }
      await withdrawnClean(sub, `fill first: ${fillFirst}`);
    }
  });

  it("M5. fill versus account purge, both orders: no orphaned row, no profile", async () => {
    for (const fillFirst of [true, false]) {
      scenario(`M5 (fill first: ${fillFirst})`);
      const sub = await emptyCopyStudent();
      const g = await gen(sub);
      const F = await asStudent(sub);
      const P = await asServer();
      if (fillFirst) {
        await F.q("begin");
        expect((await fill(F, g, rowsFor("fill"))).status).toBe("filled");
        const p = background(purge(P, sub));
        await blockedBy(P, F, p);
        await F.q("commit");
        await p.result;
      } else {
        await P.q("begin");
        await purge(P, sub);
        const f = background(fill(F, g, rowsFor("late")));
        await blockedBy(F, P, f);
        await P.q("commit");
        expect((await f.result).status, "FILLED AFTER A PURGE").toBe("no-profile");
      }
      expect(await cloudRows(sub), "ROW REMAINED").toEqual(ZERO);
      expect(await profileExists(sub), "PROFILE REMAINED").toBe(false);
    }
  });
});

describe("seed concurrency test guard", () => {
  it("when required (ATLAS_REQUIRE_PG=1), a local database is configured, so the real tests run", () => {
    if (REQUIRED) expect(LOCAL, "ATLAS_REQUIRE_PG=1, but ATLAS_TEST_PG_URL isn't a local PostgreSQL URL").toBe(true);
  });

  it("only ever targets a local server, never Supabase", () => {
    for (const u of ["postgres://u:p@db.abcdefghijklmnopqrst.supabase.co:5432/postgres", "postgres://u:p@aws-0-x.pooler.supabase.com:6543/postgres", "postgres://u:p@10.0.0.5/postgres", "postgres://u:p@localhost.evil.example/postgres"]) {
      expect(LOCAL_URL.test(u) && !/supabase\.(co|com|net)/i.test(u), u).toBe(false);
    }
    expect(LOCAL_URL.test("postgres://postgres:postgres@127.0.0.1:54329/postgres")).toBe(true);
  });
});
