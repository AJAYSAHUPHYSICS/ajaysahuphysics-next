import { randomUUID } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { ADAPTERS, type Row } from "@/lib/sync/adapters";
import { fingerprint } from "@/lib/sync/merge";

// Migration 10 (20261130120000_seed_cloud_copy.sql, Stage 4B): atomic cloud seeding and function-only cloud
// writes (owner decisions D1, D3a, D4, D5a, D8). PGlite has ONE session, so this proves behaviour, privileges,
// structure and rollback; it does NOT prove behaviour under real concurrency (that is Stage 4C, on a real
// PostgreSQL with several sessions).
const ROOT = path.resolve(__dirname, "..", "..", "..");
const read = (...p: string[]) => readFileSync(path.join(ROOT, ...p), "utf8");
const nocr = (s: string) => s.replace(/\r/g, "");
const SEED = "20261130120000_seed_cloud_copy.sql";
const WITHDRAW = "20261127000000_withdraw_cloud_copies.sql";
const MIGRATION = nocr(read("supabase", "migrations", SEED));
const files = readdirSync(path.join(ROOT, "supabase", "migrations")).filter((f) => f.endsWith(".sql")).sort();
const TABLES = ["bookmarks", "checklist_items", "revision_rounds", "mistakes", "goals", "streaks"] as const;
const ZERO = Object.fromEntries(TABLES.map((t) => [t, 0]));
const MB = 1024 * 1024;

/** A fresh database with the auth shim and, like Supabase, functions in public executable by every API role by default. */
async function database(upTo: (f: string) => boolean = () => true) {
  const db = new PGlite();
  await db.exec(read("supabase", "tests", "supabase-auth-shim.sql"));
  await db.exec("alter default privileges in schema public grant execute on functions to anon, authenticated, service_role");
  for (const f of files.filter(upTo)) await db.exec(read("supabase", "migrations", f));
  return db;
}

let db: PGlite;
let VERSION = "";
async function as(role: "authenticated" | "anon" | "service_role" | "postgres", sub?: string) {
  await db.exec("reset role");
  await db.query("select set_config('request.jwt.claims', $1, false)", [sub ? JSON.stringify({ sub, role }) : ""]);
  if (role !== "postgres") await db.exec(`set role ${role}`);
}
const one = async <T>(sql: string, params: unknown[] = []) => (await db.query<Record<string, T>>(sql, params)).rows[0];
async function fails(sql: string, params: unknown[] = []) {
  try { await db.query(sql, params); return ""; } catch (e) { return (e as Error).message; }
}
type Answer = { status: string; generation?: string; replayed?: boolean; inserted?: Record<string, number>; written?: number };
const seed = async (sub: string, expected: string | null, seedId: string | null, copy: unknown) => {
  await as("authenticated", sub);
  return (await one<Answer>("select public.seed_cloud_copy($1::uuid, $2::uuid, $3::jsonb) as r", [expected, seedId, copy === undefined ? null : JSON.stringify(copy)])).r;
};
const push = async (sub: string, expected: string | null, table: string | null, rows: unknown) => {
  await as("authenticated", sub);
  return (await one<Answer>("select public.push_cloud_rows($1::uuid, $2, $3::jsonb) as r", [expected, table, JSON.stringify(rows)])).r;
};
/** The student's seed state and generation, read as the owner. */
const state = async (sub: string) => {
  await as("postgres");
  return (await db.query<{ seeded: boolean; seed_id: string | null; gen: string }>("select cloud_seeded_at is not null as seeded, cloud_seed_id::text as seed_id, cloud_generation::text as gen from public.profiles where user_id = $1", [sub])).rows[0];
};
const gen = async (sub: string) => (await state(sub)).gen;
async function cloudRows(sub: string) {
  await as("postgres");
  const out: Record<string, number> = {};
  for (const t of TABLES) out[t] = Number((await one<number>(`select count(*)::int as n from public.${t} where user_id = $1`, [sub])).n);
  return out;
}
const total = (r: Record<string, number>) => Object.values(r).reduce((a, b) => a + b, 0);

let k = 0;
/** A new student: verified email (the shim's default), profile, both consents, cloud copies switched on. */
async function student(label: string) {
  k += 1;
  const sub = `00000000-0000-4000-8000-${(0x5e00 + k).toString(16).padStart(12, "0")}`;
  await as("postgres");
  await db.query("insert into auth.users (id, email) values ($1, $2)", [sub, `${label}-${k}@example.test`]);
  await as("authenticated", sub);
  await db.query("insert into public.profiles (display_name) values ('S')");
  for (const kind of ["privacy", "cloud-sync"]) await db.query("insert into public.consents (kind, version, granted) values ($1, $2, true)", [kind, VERSION]);
  expect((await one<string>("select public.enable_sync() as r")).r).toBe("enabled");
  return sub;
}

// ── A device's progress, in the app's own storage formats, turned into rows by the real adapters ──
const T0 = Date.UTC(2026, 10, 1);
const M1 = "3f1c2b9a-1d2e-4f3a-8b4c-5d6e7f8a9b0c";
const LOCAL: Record<string, unknown> = {
  "atlas:bookmarks": [{ id: "11:kinematics:chapter", cls: "11", slug: "kinematics", type: "chapter", chapterName: "Kinematics", label: "Kinematics", path: "/class-11/kinematics", bookmarkedAt: T0 }],
  "atlas:checklist": { "11:kinematics": { notes: true, dpp: false }, "12:atoms": { formulaSheet: true } },
  "atlas:revision": { "11:kinematics": [1, { round: 2, completedAt: T0 + 86_400_000 }] },
  "atlas:mistakes": [{ id: M1, cls: "12", slug: "atoms", chapterName: "Atoms", resourceType: "pyq", questionId: "17", category: "conceptual", conceptTag: "Bohr model", difficulty: "medium", note: "mixed up n and l", createdAt: T0, resolvedAt: null }],
  "atlas:goals": { "daily-dpp": T0 },
  "atlas:study-streak": { current: 3, longest: 7, lastActiveDate: "2026-11-03" },
};
/** The seed payload the client builds: { table: [toRow(record), …] } for every adapter. */
function copyFromDevice(): Record<string, Row[]> {
  const copy: Record<string, Row[]> = {};
  for (const a of ADAPTERS) copy[a.table] = [...(a as (typeof ADAPTERS)[number]).read(JSON.stringify(LOCAL[a.key] ?? null)).values()].map((r) => (a.toRow as (x: unknown) => Row)(r));
  return copy;
}

beforeAll(async () => {
  db = await database();
  await db.query("update public.app_config set value = 'true' where key in ('adult_sync_permitted', 'account_deletion_enabled')"); // test DB only
  VERSION = (await one<string>("select value as v from public.app_config where key = 'consent_version'")).v;
}, 60_000);
afterAll(async () => db?.close());

describe("objects, privileges and structure", () => {
  it("is the newest migration, and migration 9 still precedes it", () => {
    expect(files[files.length - 1]).toBe(SEED);
    expect(files.indexOf(WITHDRAW)).toBe(files.length - 2);
  });

  it("the seed columns exist, and students can read them but never write them", async () => {
    await as("postgres");
    for (const c of ["cloud_seeded_at", "cloud_seed_id"]) {
      expect((await one<boolean>("select has_column_privilege('authenticated', 'public.profiles', $1, 'SELECT') as ok", [c])).ok, c).toBe(true);
      for (const p of ["INSERT", "UPDATE"]) expect((await one<boolean>("select has_column_privilege('authenticated', 'public.profiles', $1, $2) as ok", [c, p])).ok, `${c} ${p}`).toBe(false);
    }
    const s = await student("cols");
    await as("authenticated", s);
    expect(await fails("update public.profiles set cloud_seeded_at = now()")).toMatch(/permission denied/);
    expect(await fails("update public.profiles set cloud_seed_id = gen_random_uuid()")).toMatch(/permission denied/);
  });

  it("EXECUTE: the three RPCs for signed-in students only; the internal writer for no API role; never PUBLIC", async () => {
    await as("postgres");
    const can = async (role: string, fn: string) => (await one<boolean>("select has_function_privilege($1, $2, 'execute') as ok", [role, `public.${fn}`])).ok;
    const isPublic = async (fn: string) => (await one<boolean>("select exists (select 1 from pg_proc p, aclexplode(coalesce(p.proacl, acldefault('f', p.proowner))) a where p.oid = $1::regprocedure and a.grantee = 0) as pub", [`public.${fn}`])).pub;
    for (const fn of ["seed_cloud_copy(uuid, uuid, jsonb)", "push_cloud_rows(uuid, text, jsonb)", "fill_empty_cloud_copy(uuid, uuid, jsonb)"]) {
      expect(await can("authenticated", fn), fn).toBe(true);
      expect(await can("anon", fn), fn).toBe(false);
      expect(await can("service_role", fn), fn).toBe(false);
      expect(await isPublic(fn), fn).toBe(false);
    }
    const internal = "atlas_write_cloud_rows(uuid, text, jsonb, boolean)";
    for (const role of ["authenticated", "anon", "service_role"]) expect(await can(role, internal), role).toBe(false);
    expect(await isPublic(internal)).toBe(false);
    const s = await student("exec");
    await as("authenticated", s);
    expect(await fails("select public.atlas_write_cloud_rows($1, 'goals', '[]'::jsonb, false)", [s])).toMatch(/permission denied/);
    await as("anon");
    expect(await fails("select public.seed_cloud_copy(gen_random_uuid(), gen_random_uuid(), '{}'::jsonb)")).toMatch(/permission denied/);
    expect(await fails("select public.push_cloud_rows(gen_random_uuid(), 'goals', '[]'::jsonb)")).toMatch(/permission denied/);
    expect(await fails("select public.fill_empty_cloud_copy(gen_random_uuid(), gen_random_uuid(), '{}'::jsonb)")).toMatch(/permission denied/);
    await as("service_role");
    expect(await fails("select public.fill_empty_cloud_copy(gen_random_uuid(), gen_random_uuid(), '{}'::jsonb)")).toMatch(/permission denied/);
    expect(await fails("select public.push_cloud_rows(gen_random_uuid(), 'goals', '[]'::jsonb)")).toMatch(/permission denied/);
    await as("authenticated"); // the role, but no signed-in student
    expect(await fails("select public.seed_cloud_copy(gen_random_uuid(), gen_random_uuid(), '{}'::jsonb)")).toMatch(/not signed in/);
    expect(await fails("select public.push_cloud_rows(gen_random_uuid(), 'goals', '[]'::jsonb)")).toMatch(/not signed in/);
    expect(await fails("select public.fill_empty_cloud_copy(gen_random_uuid(), gen_random_uuid(), '{}'::jsonb)")).toMatch(/not signed in/);
  });

  it("security definer, empty search_path; no function takes a user id", async () => {
    await as("postgres");
    for (const fn of ["seed_cloud_copy(uuid, uuid, jsonb)", "push_cloud_rows(uuid, text, jsonb)", "fill_empty_cloud_copy(uuid, uuid, jsonb)", "atlas_write_cloud_rows(uuid, text, jsonb, boolean)"]) {
      expect(await one<string>("select prosecdef::text as d, array_to_string(proconfig, ',') as c from pg_proc where oid = $1::regprocedure", [`public.${fn}`]), fn).toEqual({ d: "true", c: 'search_path=""' });
    }
    for (const fn of ["seed_cloud_copy", "push_cloud_rows", "fill_empty_cloud_copy"]) {
      const args = (await one<string[]>("select proargnames as a from pg_proc where proname = $1", [fn])).a;
      expect(args.some((a) => /user/i.test(a)), `${fn}(${args})`).toBe(false);
    }
  });

  it("D3a: students can't INSERT or UPDATE any cloud table directly (insert, upsert and PATCH-style update); SELECT stays", async () => {
    await as("postgres");
    for (const t of TABLES) {
      for (const p of ["INSERT", "UPDATE"]) expect((await one<boolean>("select has_table_privilege('authenticated', $1, $2) or has_any_column_privilege('authenticated', $1, $2) as ok", [`public.${t}`, p])).ok, `${t} ${p}`).toBe(false);
      expect((await one<boolean>("select has_table_privilege('authenticated', $1, 'SELECT') as ok", [`public.${t}`])).ok, `${t} SELECT`).toBe(true);
    }
    const s = await student("direct");
    expect((await seed(s, await gen(s), randomUUID(), copyFromDevice())).status).toBe("seeded");
    await as("authenticated", s);
    const attempts = [
      "insert into public.goals (goal_type, activated_at) values ('direct', now())",
      "insert into public.goals (goal_type, activated_at) values ('daily-dpp', now()) on conflict (user_id, goal_type) do update set activated_at = excluded.activated_at",
      "update public.goals set deleted_at = now()",
      "update public.streaks set current_days = 99",
      "insert into public.checklist_items (cls, slug, item, done) values ('11', 'kinematics', 'pyq', true)",
    ];
    for (const sql of attempts) expect(await fails(sql), sql).toMatch(/permission denied/);
    await as("authenticated", s);
    expect((await db.query("select goal_type from public.goals")).rows).toEqual([{ goal_type: "daily-dpp" }]); // reads still work
  });

  it("the migration 9 upload guard is still in place (defence in depth)", async () => {
    await as("postgres");
    for (const t of TABLES) {
      expect(Number((await one<number>("select count(*)::int as n from pg_trigger where tgrelid = $1::regclass and tgname = $2", [`public.${t}`, `${t}_upload_guard`])).n), t).toBe(1);
    }
  });

  const body = (fn: string) => {
    const start = MIGRATION.indexOf(`create function public.${fn}(`);
    expect(start, fn).toBeGreaterThan(0);
    return MIGRATION.slice(start, MIGRATION.indexOf("end $$;", start));
  };
  it("structure: in both RPCs the profile lock is the first database operation, and the generation is compared after it", () => {
    // Both take the profile row FOR NO KEY UPDATE, so a student's writes run one at a time and the row limits are
    // exact (owner review of Stage 4D, 2026-12-04: push used FOR SHARE, which let two pushes pass a nearly full limit).
    for (const [fn, lock] of [["seed_cloud_copy", "from public.profiles pr where pr.user_id = me for no key update;"], ["push_cloud_rows", "from public.profiles pr where pr.user_id = me for no key update;"], ["fill_empty_cloud_copy", "from public.profiles pr where pr.user_id = me for no key update;"]] as const) {
      const b = body(fn);
      const begin = b.indexOf("\nbegin\n");
      const lockAt = b.indexOf(lock);
      expect(lockAt, `${fn}: profile lock`).toBeGreaterThan(begin);
      // Before the lock: only the "not signed in" check (no table is read).
      const before = b.slice(begin + "\nbegin\n".length, b.lastIndexOf("select", lockAt)).replace(/--.*$/gm, "").trim();
      expect(before, fn).toBe("if me is null then raise exception 'not signed in' using errcode = '42501'; end if;");
      const compare = b.indexOf("is distinct from expected_generation");
      expect(compare, `${fn}: generation compared after the lock`).toBeGreaterThan(lockAt);
      expect(b, fn).not.toMatch(/advisory/); // profile row only: lock order stays profile-first
      expect(b, fn).not.toMatch(/for share/); // a shared lock would let two writes count the same row limit at once
      expect(b.indexOf("public.atlas_write_cloud_rows"), `${fn}: rows written after every check`).toBeGreaterThan(compare);
    }
    // Idempotency is decided before the generation check.
    const s = body("seed_cloud_copy");
    expect(s.indexOf("p.cloud_seed_id = seed_id")).toBeLessThan(s.indexOf("is distinct from expected_generation"));
    // The fill too; and its emptiness check comes after the generation check and before any write.
    const f = body("fill_empty_cloud_copy");
    expect(f.indexOf("p.cloud_seed_id = seed_id")).toBeLessThan(f.indexOf("is distinct from expected_generation"));
    expect(f.indexOf("'not-empty'")).toBeGreaterThan(f.indexOf("is distinct from expected_generation"));
    expect(f.indexOf("'not-empty'")).toBeLessThan(f.indexOf("public.atlas_write_cloud_rows"));
    // It only ever inserts (seeding mode: no tombstones) and never deletes a cloud row.
    expect(f).toMatch(/public\.atlas_write_cloud_rows\(me, t, cloud_copy -> t, true\)/);
    expect(f).not.toMatch(/\bdelete\b|\btruncate\b/i);
  });

  it("structure: 'empty' means no row in ANY of the six cloud-copy tables, the same tables the seed checks", () => {
    const emptiness = (fn: string) => {
      const b = body(fn);
      const at = b.indexOf("'not-empty'");
      const block = b.slice(b.lastIndexOf("if exists", at), at);
      return [...block.matchAll(/from public\.([a-z_]+) x where x\.user_id = me/g)].map((m) => m[1]).sort();
    };
    expect(emptiness("fill_empty_cloud_copy")).toEqual([...TABLES].sort());
    expect(emptiness("seed_cloud_copy")).toEqual([...TABLES].sort());
  });

  it("structure: every column the adapters send is mapped (no key silently dropped), and nothing else", () => {
    const writer = body("atlas_write_cloud_rows");
    const sample = copyFromDevice();
    for (const t of TABLES) {
      const branch = writer.slice(writer.indexOf(`cloud_table = '${t}'`));
      const cols = branch.match(/as r\(([^)]*)\)/)![1].split(",").map((c) => c.trim().split(/\s+/)[0]).sort();
      expect(cols, t).toEqual(Object.keys(sample[t][0]).sort());
      expect(cols, t).not.toContain("user_id");
      expect(cols, t).not.toContain("updated_at");
    }
  });

  it("structure: migration 10's withdrawal functions are migration 9's with ONE change, the seed columns cleared", () => {
    const m9 = nocr(read("supabase", "migrations", WITHDRAW));
    const def = (src: string, fn: string) => {
      const start = src.search(new RegExp(`create (or replace )?function public\\.${fn}\\(`));
      return src.slice(start, src.indexOf("end $$;", start)).replace(/^create (or replace )?function/, "create function");
    };
    for (const fn of ["begin_cloud_withdrawal", "withdraw_cloud_copies", "atlas_cloud_withdrawal"]) {
      const v10 = def(MIGRATION, fn);
      expect(v10.match(/, cloud_seeded_at = null, cloud_seed_id = null/g), fn).toHaveLength(1);
      expect(v10.replace(", cloud_seeded_at = null, cloud_seed_id = null", ""), fn).toBe(def(m9, fn));
    }
  });
});

describe("seed_cloud_copy(): the whole cloud copy, or nothing", () => {
  it("creates all six tables' rows exactly as the adapters produced them; marks the copy seeded; replaces the generation", async () => {
    const s = await student("happy");
    const g0 = await gen(s);
    const seedId = randomUUID();
    const copy = copyFromDevice();
    const r = await seed(s, g0, seedId, copy);
    expect(r.status).toBe("seeded");
    expect(r.inserted).toEqual(Object.fromEntries(TABLES.map((t) => [t, copy[t].length])));
    expect(total(r.inserted!)).toBe(8); // 1 bookmark, 2 checklist, 2 revision, 1 mistake, 1 goal, 1 streak
    const st = await state(s);
    expect(st).toMatchObject({ seeded: true, seed_id: seedId });
    expect(st.gen).not.toBe(g0);
    expect(r.generation).toBe(st.gen);
    // Round trip: every stored row reads back as exactly the record the device had.
    await as("postgres");
    for (const a of ADAPTERS) {
      const stored = (await db.query<{ r: Row }>(`select to_jsonb(x) - 'user_id' - 'updated_at' as r from public.${a.table} x where user_id = $1`, [s])).rows.map((x) => x.r);
      const back = new Map(stored.map((row) => [a.rowKey(row), fingerprint(a.fromRow(row))]));
      const local = new Map([...(a as (typeof ADAPTERS)[number]).read(JSON.stringify(LOCAL[a.key])).entries()].map(([key, rec]) => [key, fingerprint(rec)]));
      expect(back, a.table).toEqual(local);
    }
  });

  it("forces the student: a user_id or updated_at in the payload is ignored", async () => {
    const s = await student("forced");
    const other = await student("other");
    const otherBefore = await cloudRows(other);
    const copy = { goals: [{ goal_type: "mine", activated_at: new Date(T0).toISOString(), user_id: other, updated_at: "2000-01-01T00:00:00Z" }] };
    expect((await seed(s, await gen(s), randomUUID(), copy)).status).toBe("seeded");
    await as("postgres");
    const row = await one<string>("select user_id::text as u, updated_at > now() - interval '1 hour' as fresh from public.goals where goal_type = 'mine'");
    expect(row).toEqual({ u: s, fresh: true });
    expect(await cloudRows(other)).toEqual(otherBefore);
  });

  it("a retry of the seed that already succeeded (lost response) returns 'seeded' BEFORE the generation check; nothing is written twice", async () => {
    const s = await student("retry");
    const g0 = await gen(s);
    const seedId = randomUUID();
    const first = await seed(s, g0, seedId, copyFromDevice());
    const rows = await cloudRows(s);
    const again = await seed(s, g0, seedId, copyFromDevice()); // the same call: its expected generation is now stale
    expect(again).toEqual({ status: "seeded", generation: first.generation, replayed: true });
    expect(await cloudRows(s)).toEqual(rows);
  });

  it("a second seed (another device) gets 'already-exists' and changes nothing", async () => {
    const s = await student("second");
    await seed(s, await gen(s), randomUUID(), copyFromDevice());
    const before = { rows: await cloudRows(s), st: await state(s) };
    expect(await seed(s, before.st.gen, randomUUID(), { goals: [{ goal_type: "from-b", activated_at: new Date(T0).toISOString() }] })).toEqual({ status: "already-exists" });
    expect({ rows: await cloudRows(s), st: await state(s) }).toEqual(before);
  });

  it("a stale expected generation gets 'generation-changed'; nothing written", async () => {
    const s = await student("stale");
    expect(await seed(s, randomUUID(), randomUUID(), copyFromDevice())).toEqual({ status: "generation-changed" });
    expect(await cloudRows(s)).toEqual(ZERO);
    expect((await state(s)).seeded).toBe(false);
  });

  it("'not-allowed' when the database doesn't allow sync: launch switch off, email unverified, consent withdrawn, deletion pending", async () => {
    const cases: [string, (s: string) => Promise<void>, () => Promise<void>][] = [
      ["switch off", async () => { await as("postgres"); await db.query("update public.app_config set value = 'false' where key = 'adult_sync_permitted'"); },
        async () => { await as("postgres"); await db.query("update public.app_config set value = 'true' where key = 'adult_sync_permitted'"); }],
      ["email unverified", async (s) => { await as("postgres"); await db.query("update auth.users set email_confirmed_at = null where id = $1", [s]); }, async () => {}],
      ["consent withdrawn", async (s) => { await as("authenticated", s); await db.query("insert into public.consents (kind, version, granted) values ('privacy', $1, false)", [VERSION]); }, async () => {}],
      ["deletion pending", async (s) => { await as("authenticated", s); await db.query("select public.request_account_deletion()"); }, async () => {}],
    ];
    for (const [name, make, undo] of cases) {
      const s = await student(name.replace(/\s/g, "-"));
      const g = await gen(s);
      await make(s);
      try {
        expect(await seed(s, g, randomUUID(), copyFromDevice()), name).toEqual({ status: "not-allowed" });
        expect(await cloudRows(s), name).toEqual(ZERO);
        expect((await state(s)).seeded, name).toBe(false);
      } finally {
        await undo();
      }
    }
  });

  it("'no-profile' for a signed-in student without a profile; 'not-empty' if rows exist while unseeded", async () => {
    k += 1;
    const np = `00000000-0000-4000-8000-${(0x5f00 + k).toString(16).padStart(12, "0")}`;
    await as("postgres");
    await db.query("insert into auth.users (id, email) values ($1, 'np@example.test')", [np]);
    expect(await seed(np, randomUUID(), randomUUID(), {})).toEqual({ status: "no-profile" });
    const s = await student("planted");
    await as("postgres");
    await db.query("insert into public.goals (user_id, goal_type, activated_at) values ($1, 'planted', now())", [s]); // the owner, not a student
    expect(await seed(s, await gen(s), randomUUID(), copyFromDevice())).toEqual({ status: "not-empty" });
    expect((await state(s)).seeded).toBe(false);
  });

  it("over 1 MB: 'payload-too-large', refused before anything is written", async () => {
    const s = await student("big");
    const mistakes = Array.from({ length: 600 }, (_, i) => ({
      id: randomUUID(), cls: "12", slug: "atoms", chapter_name: "Atoms", resource_type: "pyq", question_ref: null, category: null,
      concept_tag: `c${i}`, difficulty: "easy", note: "x".repeat(2000), created_at: new Date(T0).toISOString(), resolved_at: null, deleted_at: null,
    }));
    expect(JSON.stringify({ mistakes }).length).toBeGreaterThan(MB);
    expect(await seed(s, await gen(s), randomUUID(), { mistakes })).toEqual({ status: "payload-too-large" });
    expect(await cloudRows(s)).toEqual(ZERO);
    expect((await state(s)).seeded).toBe(false);
  });

  it("every invalid payload is refused as a whole: no row and no seed state remain, the generation is unchanged", async () => {
    const at = new Date(T0).toISOString();
    const bm = (id: string, extra: Row = {}) => ({ bookmark_id: id, cls: "11", slug: "kinematics", type: "chapter", chapter_name: "K", label: "K", path: "/class-11/kinematics", bookmarked_at: at, deleted_at: null, ...extra });
    const valid = copyFromDevice();
    const bad: [string, unknown, RegExp][] = [
      ["not an object", [valid.goals], /not an object/],
      ["unknown table", { ...valid, consents: [] }, /unknown table/],
      ["a value that isn't an array", { ...valid, goals: { goal_type: "x" } }, /not an array/],
      ["a row that isn't an object", { ...valid, goals: ["daily-dpp"] }, /must be an object/],
      ["a tombstone (deleted_at)", { ...valid, bookmarks: [bm("b-1", { deleted_at: at })] }, /no deleted records/],
      ["an unticked checklist item", { ...valid, checklist_items: [{ cls: "11", slug: "kinematics", item: "notes", done: false }] }, /only ticked checklist items/],
      ["two streaks", { ...valid, streaks: [valid.streaks[0], valid.streaks[0]] }, /one study streak/],
      ["a duplicate key", { ...valid, bookmarks: [bm("b-dup"), bm("b-dup")] }, /cannot affect row a second time/],
      ["a CHECK violation", { ...valid, bookmarks: [bm("b-2", { slug: "Not A Slug" })] }, /violates check constraint/],
      ["an invalid type", { ...valid, revision_rounds: [{ cls: "11", slug: "kinematics", round: "first", completed_at: at, deleted_at: null }] }, /invalid input syntax/],
      ["a row limit", { ...valid, goals: Array.from({ length: 51 }, (_, i) => ({ goal_type: `g-${i}`, activated_at: at, deleted_at: null })) }, /row limit 50 reached for goals/],
    ];
    for (const [name, copy, message] of bad) {
      const s = await student("bad");
      const g = await gen(s);
      const seedId = randomUUID();
      await as("authenticated", s);
      expect(await fails("select public.seed_cloud_copy($1::uuid, $2::uuid, $3::jsonb)", [g, seedId, JSON.stringify(copy)]), name).toMatch(message);
      expect(await cloudRows(s), name).toEqual(ZERO);
      expect(await state(s), name).toEqual({ seeded: false, seed_id: null, gen: g });
      // ...and the student can still seed a valid copy afterwards.
      expect((await seed(s, g, randomUUID(), valid)).status, name).toBe("seeded");
    }
  });
});

describe("push_cloud_rows(): every ordinary write, for the current cloud copy only", () => {
  async function seeded(label: string) {
    const s = await student(label);
    const r = await seed(s, await gen(s), randomUUID(), copyFromDevice());
    return { s, g: r.generation! };
  }

  it("with the current generation: upserts with the adapters' semantics (insert new, update existing by key)", async () => {
    const { s, g } = await seeded("push");
    const at = new Date(T0 + 1000).toISOString();
    expect(await push(s, g, "goals", [{ goal_type: "daily-dpp", activated_at: at, deleted_at: null }, { goal_type: "weekly-pyq", activated_at: at, deleted_at: null }])).toEqual({ status: "pushed", written: 2 });
    await as("postgres");
    expect((await db.query("select goal_type, activated_at = $2::timestamptz as updated from public.goals where user_id = $1 order by goal_type", [s, at])).rows).toEqual([
      { goal_type: "daily-dpp", updated: true },
      { goal_type: "weekly-pyq", updated: true },
    ]);
  });

  it("valid tombstones are accepted (deleted_at, an unticked checklist item); the generation doesn't change", async () => {
    const { s, g } = await seeded("tomb");
    const at = new Date(T0 + 2000).toISOString();
    const bookmark = copyFromDevice().bookmarks[0];
    expect((await push(s, g, "bookmarks", [{ ...bookmark, deleted_at: at }])).status).toBe("pushed");
    expect((await push(s, g, "checklist_items", [{ cls: "11", slug: "kinematics", item: "notes", done: false }])).status).toBe("pushed");
    await as("postgres");
    expect((await one<boolean>("select deleted_at is not null as d from public.bookmarks where user_id = $1", [s])).d).toBe(true);
    expect((await one<boolean>("select done as d from public.checklist_items where user_id = $1 and item = 'notes'", [s])).d).toBe(false);
    expect(await gen(s)).toBe(g);
  });

  it("a stale generation is refused and writes nothing; an unseeded account is refused", async () => {
    const { s } = await seeded("stalepush");
    const before = await cloudRows(s);
    expect(await push(s, randomUUID(), "goals", [{ goal_type: "stale", activated_at: new Date(T0).toISOString(), deleted_at: null }])).toEqual({ status: "generation-changed" });
    expect(await cloudRows(s)).toEqual(before);
    const fresh = await student("unseeded");
    expect(await push(fresh, await gen(fresh), "goals", [{ goal_type: "x", activated_at: new Date(T0).toISOString(), deleted_at: null }])).toEqual({ status: "not-seeded" });
    expect(await cloudRows(fresh)).toEqual(ZERO);
  });

  it("refused when sync isn't allowed (launch switch off), and for an unknown table; a foreign user_id is ignored", async () => {
    const { s, g } = await seeded("pushgates");
    await as("postgres");
    await db.query("update public.app_config set value = 'false' where key = 'adult_sync_permitted'");
    try {
      expect(await push(s, g, "goals", [])).toEqual({ status: "not-allowed" });
    } finally {
      await as("postgres");
      await db.query("update public.app_config set value = 'true' where key = 'adult_sync_permitted'");
    }
    await as("authenticated", s);
    for (const t of ["consents", "profiles", "goals; drop table public.goals", "auth.users"]) {
      expect(await fails("select public.push_cloud_rows($1::uuid, $2, '[]'::jsonb)", [g, t]), t).toMatch(/unknown cloud table/);
    }
    const other = await student("victim");
    expect((await push(s, g, "goals", [{ goal_type: "planted-in-own", activated_at: new Date(T0).toISOString(), deleted_at: null, user_id: other }])).status).toBe("pushed");
    expect(await cloudRows(other)).toEqual(ZERO);
    await as("postgres");
    expect((await one<string>("select user_id::text as u from public.goals where goal_type = 'planted-in-own'")).u).toBe(s);
  });

  it("keeps the row limits and data constraints; over 1 MB is refused before writing", async () => {
    const { s, g } = await seeded("limits");
    const at = new Date(T0).toISOString();
    await as("authenticated", s);
    expect(await fails("select public.push_cloud_rows($1::uuid, 'goals', $2::jsonb)", [g, JSON.stringify(Array.from({ length: 50 }, (_, i) => ({ goal_type: `l-${i}`, activated_at: at, deleted_at: null })))])).toMatch(/row limit 50 reached for goals/);
    expect(await fails("select public.push_cloud_rows($1::uuid, 'bookmarks', $2::jsonb)", [g, JSON.stringify([{ bookmark_id: "x", cls: "13", slug: "s", type: "chapter", chapter_name: "K", label: "K", path: "/x", bookmarked_at: at, deleted_at: null }])])).toMatch(/violates check constraint/);
    const big = Array.from({ length: 600 }, () => ({ id: randomUUID(), cls: "12", slug: "atoms", chapter_name: "Atoms", resource_type: "pyq", question_ref: null, category: null, concept_tag: "c", difficulty: "easy", note: "y".repeat(2000), created_at: at, resolved_at: null, deleted_at: null }));
    const before = await cloudRows(s);
    expect(await push(s, g, "mistakes", big)).toEqual({ status: "payload-too-large" });
    expect(await cloudRows(s)).toEqual(before);
  });
});

describe("fill_empty_cloud_copy(): this device's progress into an EXISTING, completely empty copy (owner decision 2026-12-04)", () => {
  const fill = async (sub: string, expected: string | null, seedId: string | null, copy: unknown) => {
    await as("authenticated", sub);
    return (await one<Answer>("select public.fill_empty_cloud_copy($1::uuid, $2::uuid, $3::jsonb) as r", [expected, seedId, copy === undefined ? null : JSON.stringify(copy)])).r;
  };
  const seededAt = async (sub: string) => {
    await as("postgres");
    return (await one<string>("select cloud_seeded_at::text as t from public.profiles where user_id = $1", [sub])).t;
  };
  /** A student whose account has an empty cloud copy (created by another device's "create an empty cloud copy"). */
  async function emptyCopy(label: string) {
    const s = await student(label);
    const r = await seed(s, await gen(s), randomUUID(), {});
    expect(r.status, "SETUP: empty copy").toBe("seeded");
    expect(await cloudRows(s)).toEqual(ZERO);
    return { s, g: r.generation! };
  }
  const snapshotOf = async (s: string) => ({ rows: await cloudRows(s), st: await state(s), at: await seededAt(s) });

  it("a first seed still works as before; fill is refused while the account has no copy ('not-seeded'), writing nothing", async () => {
    const s = await student("fill-none");
    const g0 = await gen(s);
    expect(await fill(s, g0, randomUUID(), copyFromDevice())).toEqual({ status: "not-seeded" });
    expect(await cloudRows(s)).toEqual(ZERO);
    expect(await state(s)).toMatchObject({ seeded: false, seed_id: null, gen: g0 });
    expect((await seed(s, g0, randomUUID(), copyFromDevice())).status).toBe("seeded");
  });

  it("fills an empty copy with exactly the device's rows; new generation and seed id; the creation time stays", async () => {
    const { s, g } = await emptyCopy("fill-ok");
    const at = await seededAt(s);
    const id = randomUUID();
    const copy = copyFromDevice();
    const r = await fill(s, g, id, copy);
    expect(r.status).toBe("filled");
    expect(r.inserted).toEqual(Object.fromEntries(TABLES.map((t) => [t, copy[t].length])));
    const st = await state(s);
    expect(st).toMatchObject({ seeded: true, seed_id: id });
    expect(st.gen).not.toBe(g);
    expect(r.generation).toBe(st.gen);
    expect(await seededAt(s)).toBe(at);
    expect(total(await cloudRows(s))).toBe(8);
  });

  it("populated exactly once: a second fill (new id) is refused for the old generation and for the new one; nothing changes", async () => {
    const { s, g } = await emptyCopy("fill-once");
    const first = await fill(s, g, randomUUID(), copyFromDevice());
    const before = await snapshotOf(s);
    const other = { goals: [{ goal_type: "from-other-device", activated_at: new Date(T0).toISOString() }] };
    expect(await fill(s, g, randomUUID(), other)).toEqual({ status: "generation-changed" });
    expect(await fill(s, first.generation!, randomUUID(), other)).toEqual({ status: "not-empty" });
    expect(await snapshotOf(s)).toEqual(before);
  });

  it("a repeated seed id after a lost response returns 'filled' (replayed) before any other check; no row is duplicated", async () => {
    const { s, g } = await emptyCopy("fill-replay");
    const id = randomUUID();
    const first = await fill(s, g, id, copyFromDevice());
    const rows = await cloudRows(s);
    expect(await fill(s, g, id, copyFromDevice())).toEqual({ status: "filled", generation: first.generation, replayed: true });
    expect(await cloudRows(s)).toEqual(rows);
    // Still recognised after the copy has moved on (a later push).
    expect((await push(s, first.generation!, "goals", [{ goal_type: "later", activated_at: new Date(T0).toISOString(), deleted_at: null }])).status).toBe("pushed");
    const after = await cloudRows(s);
    expect(await fill(s, g, id, copyFromDevice())).toMatchObject({ status: "filled", replayed: true });
    expect(await cloudRows(s)).toEqual(after);
  });

  it("ONE row in ANY of the six cloud tables makes the copy non-empty: refused, nothing changed (each table checked alone)", async () => {
    const device = copyFromDevice();
    for (const t of TABLES) {
      const { s, g } = await emptyCopy(`fill-ne-${t}`);
      expect((await push(s, g, t, [device[t][0]])).status, t).toBe("pushed");
      const before = await snapshotOf(s);
      expect(await fill(s, g, randomUUID(), device), t).toEqual({ status: "not-empty" });
      expect(await snapshotOf(s), t).toEqual(before);
    }
  });

  it("a copy holding only a tombstone (a record deleted on another device) is not empty either", async () => {
    const { s, g } = await emptyCopy("fill-tomb");
    expect((await push(s, g, "goals", [{ goal_type: "gone", activated_at: new Date(T0).toISOString(), deleted_at: new Date(T0).toISOString() }])).status).toBe("pushed");
    const before = await snapshotOf(s);
    expect(await fill(s, g, randomUUID(), copyFromDevice())).toEqual({ status: "not-empty" });
    expect(await snapshotOf(s)).toEqual(before);
  });

  it("a stale generation, sync not allowed, over 1 MB, or an invalid copy: refused as a whole, nothing written", async () => {
    const { s, g } = await emptyCopy("fill-refuse");
    const before = await snapshotOf(s);
    expect(await fill(s, randomUUID(), randomUUID(), copyFromDevice())).toEqual({ status: "generation-changed" });
    const big = { goals: [{ goal_type: "big", activated_at: new Date(T0).toISOString(), pad: "x".repeat(MB) }] };
    expect(await fill(s, g, randomUUID(), big)).toEqual({ status: "payload-too-large" });
    // A tombstone in the copy, and an unknown table: errors, the whole call aborted.
    expect(await fails("select public.fill_empty_cloud_copy($1::uuid, gen_random_uuid(), $2::jsonb)", [g, JSON.stringify({ goals: [{ goal_type: "x", activated_at: new Date(T0).toISOString() }, { goal_type: "y", activated_at: new Date(T0).toISOString(), deleted_at: new Date(T0).toISOString() }] })])).toMatch(/no deleted records/);
    expect(await fails("select public.fill_empty_cloud_copy($1::uuid, gen_random_uuid(), '{\"profiles\": []}'::jsonb)", [g])).toMatch(/unknown table/);
    expect(await snapshotOf(s)).toEqual(before);
    await as("postgres");
    await db.query("update public.app_config set value = 'false' where key = 'adult_sync_permitted'");
    try {
      expect(await fill(s, g, randomUUID(), copyFromDevice())).toEqual({ status: "not-allowed" });
    } finally {
      await as("postgres");
      await db.query("update public.app_config set value = 'true' where key = 'adult_sync_permitted'");
    }
    expect(await snapshotOf(s)).toEqual(before);
  });

  it("after a fill, the device still linked to the empty copy is refused ('generation-changed'); pushes for the new generation work", async () => {
    const { s, g } = await emptyCopy("fill-then-push");
    const r = await fill(s, g, randomUUID(), copyFromDevice());
    const rows = await cloudRows(s);
    expect(await push(s, g, "goals", [{ goal_type: "stale-device", activated_at: new Date(T0).toISOString(), deleted_at: null }])).toEqual({ status: "generation-changed" });
    expect(await cloudRows(s)).toEqual(rows);
    expect((await push(s, r.generation!, "goals", [{ goal_type: "linked-device", activated_at: new Date(T0).toISOString(), deleted_at: null }])).status).toBe("pushed");
  });

  it("withdrawal and account deletion still remove a filled copy and its seed state; a re-created profile is unseeded", async () => {
    const a = await emptyCopy("fill-wd");
    await fill(a.s, a.g, randomUUID(), copyFromDevice());
    await as("authenticated", a.s);
    const w = (await one<{ deleted: Record<string, number> }>("select public.withdraw_cloud_copies() as r")).r;
    expect(total(w.deleted)).toBe(8);
    expect(await state(a.s)).toMatchObject({ seeded: false, seed_id: null });
    expect(await cloudRows(a.s)).toEqual(ZERO);
    const b = await emptyCopy("fill-purge");
    await fill(b.s, b.g, randomUUID(), copyFromDevice());
    await as("postgres");
    await db.exec("set role service_role");
    expect(Number((await one<number>("select public.purge_user_data($1) as n", [b.s])).n)).toBeGreaterThan(8);
    expect(await cloudRows(b.s)).toEqual(ZERO);
  });
});

describe("withdrawal, purge and account deletion with seeded copies", () => {
  it("withdraw_cloud_copies(): deletes the copy and clears the seed state; old generations are refused; a fresh seed works after re-consent", async () => {
    const s = await student("wd");
    const first = await seed(s, await gen(s), randomUUID(), copyFromDevice());
    await as("authenticated", s);
    const r = (await one<{ deleted: Record<string, number> }>("select public.withdraw_cloud_copies() as r")).r;
    expect(total(r.deleted)).toBe(8);
    const st = await state(s);
    expect(st).toMatchObject({ seeded: false, seed_id: null });
    expect(st.gen).not.toBe(first.generation);
    expect(await cloudRows(s)).toEqual(ZERO);
    expect((await push(s, first.generation!, "goals", [])).status).toBe("not-allowed"); // sync is off
    // Re-consent and re-enable: the copy is unseeded, so ordinary writes are refused until a new seed.
    await as("authenticated", s);
    await db.query("insert into public.consents (kind, version, granted) values ('cloud-sync', $1, true)", [VERSION]);
    expect((await one<string>("select public.enable_sync() as r")).r).toBe("enabled");
    expect((await push(s, st.gen, "goals", [])).status).toBe("not-seeded");
    expect((await seed(s, st.gen, randomUUID(), copyFromDevice())).status).toBe("seeded");
  });

  it("begin_cloud_withdrawal() and a directly recorded withdrawal (the trigger) also clear the seed state", async () => {
    const a = await student("begin");
    await seed(a, await gen(a), randomUUID(), copyFromDevice());
    await as("authenticated", a);
    await db.query("select public.begin_cloud_withdrawal()");
    expect(await state(a)).toMatchObject({ seeded: false, seed_id: null });
    const b = await student("trigger");
    await seed(b, await gen(b), randomUUID(), copyFromDevice());
    await as("authenticated", b);
    await db.query("insert into public.consents (kind, version, granted) values ('cloud-sync', $1, false)", [VERSION]);
    expect(await state(b)).toMatchObject({ seeded: false, seed_id: null });
    expect(await cloudRows(b)).toEqual(ZERO);
  });

  it("account deletion: a pending request blocks seeding and pushing; the purge removes everything, and a re-created profile is unseeded", async () => {
    const s = await student("del");
    const r = await seed(s, await gen(s), randomUUID(), copyFromDevice());
    await as("authenticated", s);
    await db.query("select public.request_account_deletion()");
    expect((await push(s, r.generation!, "goals", [])).status).toBe("not-allowed");
    await as("postgres");
    await db.exec("set role service_role");
    expect(Number((await one<number>("select public.purge_user_data($1) as n", [s])).n)).toBeGreaterThan(8);
    expect(await cloudRows(s)).toEqual(ZERO);
    await as("postgres");
    await db.query("delete from public.deletion_requests where user_id = $1", [s]); // the delete-account function would remove the auth user; here we re-create the profile instead
    await as("authenticated", s);
    await db.query("insert into public.profiles (display_name) values ('again')");
    expect(await state(s)).toMatchObject({ seeded: false, seed_id: null });
  });
});

describe("rollback (seed_cloud_copy_down.sql)", () => {
  const ROLLBACK = read("supabase", "rollback", "seed_cloud_copy_down.sql");
  const M9_FUNCTIONS = ["public.begin_cloud_withdrawal()", "public.withdraw_cloud_copies()", "public.atlas_cloud_withdrawal()"];
  /** What migration 9 leaves: the three function definitions, their privileges, and the six tables' student privileges and the profile columns. */
  async function snapshot(d: PGlite) {
    const fns: Record<string, unknown> = {};
    for (const f of M9_FUNCTIONS) {
      const r = (await d.query<{ src: string; def: boolean; cfg: string; acl: string }>("select prosrc as src, prosecdef as def, array_to_string(proconfig, ',') as cfg, coalesce(array_to_string(proacl, ','), '') as acl from pg_proc where oid = $1::regprocedure", [f])).rows[0];
      fns[f] = { ...r, src: nocr(r.src) }; // working copies may be CRLF; the restored text is compared without CR
    }
    const privs: Record<string, string> = {};
    for (const t of TABLES) privs[t] = (await d.query<{ p: string }>("select string_agg(privilege_type, ',' order by privilege_type) as p from information_schema.role_table_grants where table_schema = 'public' and table_name = $1 and grantee = 'authenticated'", [t])).rows[0].p;
    const cols = (await d.query<{ c: string }>("select string_agg(column_name, ',' order by column_name) as c from information_schema.columns where table_schema = 'public' and table_name = 'profiles'")).rows[0].c;
    const extra = (await d.query<{ n: number }>("select count(*)::int as n from pg_proc where proname in ('seed_cloud_copy', 'push_cloud_rows', 'fill_empty_cloud_copy', 'atlas_write_cloud_rows')")).rows[0].n;
    return { fns, privs, cols, extra };
  }
  const refused = async (d: PGlite) => {
    let msg = "";
    try { await d.exec(ROLLBACK); } catch (e) { msg = (e as Error).message; }
    await d.exec("rollback").catch(() => undefined);
    return msg;
  };

  it("restores migration 9 exactly: the same function bodies, privileges, student table grants and profile columns", async () => {
    const m9 = await database((f) => f.slice(0, 14) <= "20261127000000");
    const m10 = await database();
    try {
      const expected = await snapshot(m9);
      expect((await snapshot(m10)).extra).toBe(4);
      await m10.exec(ROLLBACK);
      expect(await snapshot(m10)).toEqual(expected);
      // And migration 10 re-applies cleanly afterwards.
      await m10.exec(read("supabase", "migrations", SEED));
      expect((await snapshot(m10)).extra).toBe(4);
    } finally {
      await m9.close();
      await m10.close();
    }
  }, 60_000);

  it("refuses while cloud sync is switched on, and changes nothing", async () => {
    const d = await database();
    try {
      await d.query("update public.app_config set value = 'true' where key = 'adult_sync_permitted'");
      const before = await snapshot(d);
      expect(await refused(d)).toMatch(/Rollback refused: cloud sync is switched on/);
      expect(await snapshot(d)).toEqual(before);
    } finally {
      await d.close();
    }
  }, 60_000);

  it("refuses while a newer migration is recorded as applied, and changes nothing", async () => {
    const d = await database();
    try {
      await d.exec("create schema supabase_migrations; create table supabase_migrations.schema_migrations (version text primary key); insert into supabase_migrations.schema_migrations values ('20261130120000'), ('20991231000000');");
      const before = await snapshot(d);
      expect(await refused(d)).toMatch(/Rollback refused: migration 20991231000000 is newer than 20261130120000/);
      expect(await snapshot(d)).toEqual(before);
    } finally {
      await d.close();
    }
  }, 60_000);

  it("migration 9's own rollback refuses while migration 10 is applied (newest first), changing nothing", async () => {
    const d = await database();
    try {
      const before = await snapshot(d);
      let msg = "";
      try { await d.exec(read("supabase", "rollback", "withdraw_cloud_copies_down.sql")); } catch (e) { msg = (e as Error).message; }
      await d.exec("rollback").catch(() => undefined);
      expect(msg).toMatch(/Roll back 20261130120000 first/);
      expect(await snapshot(d)).toEqual(before);
    } finally {
      await d.close();
    }
  }, 60_000);

  it("the rollback says cloud sync stays off afterwards, and has its own history cleanup line", () => {
    expect(ROLLBACK).toMatch(/cloud sync must stay OFF after this rollback/);
    expect(nocr(ROLLBACK)).toMatch(/^--\s+delete from supabase_migrations\.schema_migrations where version = '20261130120000';$/m);
  });
});
