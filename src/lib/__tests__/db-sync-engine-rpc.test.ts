import { randomUUID } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { ADAPTERS, type Row, type Storage } from "@/lib/sync/adapters";
import { readMeta, syncOnce, type CloudCopy, type RemoteStore, type SyncResult } from "@/lib/sync/engine";
import { SERVER_PAYLOAD_LIMIT, jsonbTextBytes } from "@/lib/sync/payload";
import { readPendingSeed } from "@/lib/sync/pending-seed";
import { SYNC_META_KEY, SYNC_PENDING_SEED_KEY } from "@/lib/sync/policy";
import { supabaseRemote } from "@/lib/sync/supabase-remote";

// ─────────────────────────────────────────────────────────────────
// Stage 4D (T-33), PGlite verification: the REAL sync engine and the REAL
// supabaseRemote() against migrations 1–10 (in an in-memory PostgreSQL; no
// real database is touched). A small client stands in for supabase-js: every
// rpc() becomes `select public.<fn>(…)` and every select a query, run as the
// signed-in student (role authenticated, JWT claims set), so Row Level
// Security, column privileges, the function-only write rule and the functions'
// own answers all apply exactly as through PostgREST. Rows come back as
// PostgreSQL's JSON (to_jsonb), the form PostgREST returns.
//
// PGlite has ONE session: this proves behaviour, privileges and answers, not
// concurrency (db-seed-concurrency.test.ts runs on real PostgreSQL in CI).
// ─────────────────────────────────────────────────────────────────

const ROOT = path.resolve(__dirname, "..", "..", "..");
const read = (...p: string[]) => readFileSync(path.join(ROOT, ...p), "utf8");
const files = readdirSync(path.join(ROOT, "supabase", "migrations")).filter((f) => f.endsWith(".sql")).sort();
const TABLES = ["bookmarks", "checklist_items", "revision_rounds", "mistakes", "goals", "streaks"] as const;

let db: PGlite;
let VERSION = "";

async function as(role: "authenticated" | "postgres", sub?: string) {
  await db.exec("reset role");
  await db.query("select set_config('request.jwt.claims', $1, false)", [sub ? JSON.stringify({ sub, role }) : ""]);
  if (role !== "postgres") await db.exec(`set role ${role}`);
}
const one = async <T>(sql: string, params: unknown[] = []) => (await db.query<Record<string, T>>(sql, params)).rows[0];

/** The parts of supabase-js that supabaseRemote() uses, over PGlite, as student `sub`. */
function pgliteClient(sub: string) {
  const ARGS: Record<string, string[]> = {
    sync_allowed: [],
    push_cloud_rows: ["expected_generation::uuid", "cloud_table::text", "cloud_rows::jsonb"],
    seed_cloud_copy: ["expected_generation::uuid", "seed_id::uuid", "cloud_copy::jsonb"],
    fill_empty_cloud_copy: ["expected_generation::uuid", "seed_id::uuid", "cloud_copy::jsonb"],
  };
  const pgError = (e: unknown) => ({ code: (e as { code?: string }).code, message: (e as Error).message });
  return {
    rpc: async (fn: string, args: Record<string, unknown> = {}) => {
      const spec = ARGS[fn];
      if (!spec) throw new Error(`unexpected rpc ${fn}`);
      const params = spec.map((s) => {
        const v = args[s.split("::")[0]];
        return s.endsWith("::jsonb") ? JSON.stringify(v) : v;
      });
      const call = `select public.${fn}(${spec.map((s, i) => `$${i + 1}::${s.split("::")[1]}`).join(", ")}) as r`;
      try {
        await as("authenticated", sub);
        return { data: (await db.query<{ r: unknown }>(call, params)).rows[0].r, error: null };
      } catch (e) {
        return { data: null, error: pgError(e) };
      } finally {
        await as("postgres");
      }
    },
    from: (table: string) => ({
      select: (cols: string) => ({
        eq: (col: string, v: unknown) => {
          if (col !== "user_id" || !/^[a-z_]+$/.test(table)) throw new Error("unexpected query");
          const list = cols === "*" ? "to_jsonb(x)" : `jsonb_build_object(${cols.split(",").map((c) => c.trim()).map((c) => `'${c}', x.${c}`).join(", ")})`;
          const run = async () => {
            try {
              await as("authenticated", sub);
              return { data: (await db.query<{ j: Row }>(`select ${list} as j from public.${table} x where x.user_id = $1`, [v])).rows.map((r) => r.j), error: null };
            } catch (e) {
              return { data: null, error: pgError(e) };
            } finally {
              await as("postgres");
            }
          };
          return {
            maybeSingle: async () => {
              const r = await run();
              return { data: r.data?.[0] ?? null, error: r.error };
            },
            then: (ok: (x: unknown) => unknown, bad?: (e: unknown) => unknown) => run().then(ok, bad),
          };
        },
      }),
    }),
  } as unknown as Parameters<typeof supabaseRemote>[0];
}

class Device implements Storage {
  data = new Map<string, string>();
  constructor(init: Record<string, unknown> = {}) {
    for (const [k, v] of Object.entries(init)) this.data.set(k, typeof v === "string" ? v : JSON.stringify(v));
  }
  getItem(k: string) { return this.data.get(k) ?? null; }
  setItem(k: string, v: string) { this.data.set(k, v); }
  removeItem(k: string) { this.data.delete(k); }
  json(k: string) { return JSON.parse(this.data.get(k) ?? "null"); }
}

const T0 = Date.UTC(2026, 10, 1);
const M1 = "3f1c2b9a-1d2e-4f3a-8b4c-5d6e7f8a9b0c";
const progress = (): Record<string, unknown> => ({
  "atlas:bookmarks": [{ id: "11:kinematics:chapter", cls: "11", slug: "kinematics", type: "chapter", chapterName: "Kinematics", label: "Kinematics", path: "/class-11/kinematics", bookmarkedAt: T0 }],
  "atlas:checklist": { "11:kinematics": { notes: true, dpp: false }, "12:atoms": { formulaSheet: true } },
  "atlas:revision": { "11:kinematics": [1, { round: 2, completedAt: T0 + 86_400_000 }] },
  "atlas:mistakes": [{ id: M1, cls: "12", slug: "atoms", chapterName: "Atoms", resourceType: "pyq", questionId: "17", category: "conceptual", conceptTag: "Bohr model", difficulty: "medium", note: "n और l 🍎 mixed up", createdAt: T0, resolvedAt: null }],
  "atlas:goals": { "daily-dpp": T0 },
  "atlas:study-streak": { current: 3, longest: 7, lastActiveDate: "2026-11-03" },
});

let k = 0;
/** A new student: verified email (the shim's default), profile, both consents, cloud copies switched on. */
async function student(label: string) {
  k += 1;
  const sub = `00000000-0000-4000-8000-${(0x4d00 + k).toString(16).padStart(12, "0")}`;
  await as("postgres");
  await db.query("insert into auth.users (id, email) values ($1, $2)", [sub, `${label}-${k}@example.test`]);
  await as("authenticated", sub);
  await db.query("insert into public.profiles (display_name) values ('S')");
  for (const kind of ["privacy", "cloud-sync"]) await db.query("insert into public.consents (kind, version, granted) values ($1, $2, true)", [kind, VERSION]);
  expect((await one<string>("select public.enable_sync() as r")).r).toBe("enabled");
  await as("postgres");
  return sub;
}
/** The student's database state, read as the owner. */
async function dbState(sub: string) {
  await as("postgres");
  const p = (await db.query<{ seeded: boolean; seed_id: string | null; gen: string }>("select cloud_seeded_at is not null as seeded, cloud_seed_id::text as seed_id, cloud_generation::text as gen from public.profiles where user_id = $1", [sub])).rows[0];
  const rows: Record<string, number> = {};
  for (const t of TABLES) rows[t] = Number((await one<number>(`select count(*)::int as n from public.${t} where user_id = $1`, [sub])).n);
  return { ...p, rows, total: Object.values(rows).reduce((a, b) => a + b, 0) };
}
const sync = (sub: string, d: Device, extra: Partial<Parameters<typeof syncOnce>[0]> = {}, remote?: RemoteStore) =>
  syncOnce({ remote: remote ?? supabaseRemote(pgliteClient(sub), sub, { sleep: async () => {} }), userId: sub, storage: d, enabled: true, now: () => T0, ...extra });
const USE_THIS = { reconnect: { choice: "use-this-device" as const } };
const EMPTY_COPY = { reconnect: { choice: "create-empty-copy" as const } };

beforeAll(async () => {
  db = new PGlite();
  await db.exec(read("supabase", "tests", "supabase-auth-shim.sql"));
  await db.exec("alter default privileges in schema public grant execute on functions to anon, authenticated, service_role");
  for (const f of files) await db.exec(read("supabase", "migrations", f));
  await db.query("update public.app_config set value = 'true' where key = 'adult_sync_permitted'"); // in-memory test database only
  VERSION = (await one<string>("select value as v from public.app_config where key = 'consent_version'")).v;
}, 120_000);
afterAll(async () => db?.close());

describe("migrations 1–10 are what the client runs against", () => {
  it("all ten migration files are applied here, migration 10 last", () => {
    expect(files).toHaveLength(10);
    expect(files[9]).toBe("20261130120000_seed_cloud_copy.sql");
  });

  it("a student can't write a cloud table directly any more (function-only writes)", async () => {
    const s = await student("direct");
    await as("authenticated", s);
    await expect(db.query("insert into public.goals (goal_type, activated_at) values ('daily-dpp', now())")).rejects.toThrow(/permission denied/);
    await as("postgres");
  });
});

describe("jsonbTextBytes equals PostgreSQL's octet_length(jsonb::text) for what the client sends", () => {
  it("the seed copy, every table's rows, and multi-byte notes", async () => {
    const copy: CloudCopy = {};
    for (const a of ADAPTERS) {
      const recs = [...(a as (typeof ADAPTERS)[number]).read(JSON.stringify(progress()[a.key] ?? null)).values()] as unknown[];
      if (recs.length) copy[a.table as keyof CloudCopy] = recs.map((r) => (a.toRow as (x: unknown) => Row)(r));
    }
    const samples: unknown[] = [copy, ...Object.values(copy), { note: "न्यूटन 🍎 \"quoted\" \\ back\nslash\t" }, [], {}, [{ a: null, b: true, c: 7, d: [1, 2] }]];
    await as("postgres");
    for (const v of samples) {
      const pg = Number((await one<number>("select octet_length($1::jsonb::text) as n", [JSON.stringify(v)])).n);
      expect(jsonbTextBytes(v), JSON.stringify(v).slice(0, 60)).toBe(pg);
    }
  });
});

describe("the first device creates the copy; others receive it and sync through push_cloud_rows()", () => {
  it("never-linked with progress: asks first; 'use this device' seeds ONE copy and links to the database's new generation", async () => {
    const s = await student("seed");
    const d1 = new Device(progress());
    const before = await dbState(s);
    expect(await sync(s, d1)).toEqual({ status: "needs-reconnect-choice", cloud: "empty", situation: "never-linked", localRecords: 8 });
    expect(await dbState(s)).toEqual(before); // nothing written
    expect(d1.data.has(SYNC_META_KEY)).toBe(false);

    expect(await sync(s, d1, USE_THIS)).toMatchObject({ status: "ok", pushed: 8 });
    const after = await dbState(s);
    expect(after.seeded).toBe(true);
    expect(after.gen).not.toBe(before.gen);
    expect(after.rows).toEqual({ bookmarks: 1, checklist_items: 2, revision_rounds: 2, mistakes: 1, goals: 1, streaks: 1 });
    expect(readMeta(d1)?.cloudGeneration).toBe(after.gen); // the returned generation, not the one before
    expect(d1.data.has(SYNC_PENDING_SEED_KEY)).toBe(false);
    // The next pass is an ordinary one: no false reconnect, nothing to push.
    expect(await sync(s, d1)).toMatchObject({ status: "ok", pushed: 0, changedLocal: 0 });
  });

  it("a second device receives the copy exactly (multi-byte note included); edits flow both ways via push_cloud_rows()", async () => {
    const s = await student("two");
    const d1 = new Device(progress());
    await sync(s, d1, USE_THIS);
    const d2 = new Device();
    expect((await sync(s, d2)).status).toBe("ok");
    expect(d2.json("atlas:mistakes")[0]).toMatchObject({ id: M1, note: "n और l 🍎 mixed up" });
    expect(d2.json("atlas:study-streak")).toEqual({ current: 3, longest: 7, lastActiveDate: "2026-11-03" });
    expect(d2.json("atlas:goals")).toEqual({ "daily-dpp": T0 });
    // d2 adds a goal and resolves the mistake; d1 removes the bookmark (a tombstone).
    d2.setItem("atlas:goals", JSON.stringify({ "daily-dpp": T0, "weekly-pyq": T0 }));
    d2.setItem("atlas:mistakes", JSON.stringify([{ ...d2.json("atlas:mistakes")[0], resolvedAt: T0 + 1000 }]));
    d1.setItem("atlas:bookmarks", "[]");
    expect(await sync(s, d2)).toMatchObject({ status: "ok", pushed: 2 });
    expect(await sync(s, d1)).toMatchObject({ status: "ok", deletedRemote: 1 });
    expect(await sync(s, d2)).toMatchObject({ status: "ok" });
    for (const d of [d1, d2]) {
      expect(Object.keys(d.json("atlas:goals")).sort()).toEqual(["daily-dpp", "weekly-pyq"]);
      expect(d.json("atlas:mistakes")[0].resolvedAt).toBe(T0 + 1000);
      expect(d.json("atlas:bookmarks")).toEqual([]);
    }
    await as("postgres");
    expect((await one<string>("select deleted_at is not null as gone from public.bookmarks where user_id = $1", [s])).gone).toBe(true);
  });

  it("D2: a never-linked device with progress and an existing copy is asked, never merged; nothing is written", async () => {
    const s = await student("d2");
    await sync(s, new Device({ "atlas:goals": { "weekly-pyq": T0 } }), USE_THIS);
    const before = await dbState(s);
    const d3 = new Device(progress());
    const raw = new Map(d3.data);
    for (const extra of [{}, USE_THIS, EMPTY_COPY])
      expect(await sync(s, d3, extra)).toEqual({ status: "needs-reconnect-choice", cloud: "exists", situation: "never-linked", localRecords: 8, cloudRecords: 1 });
    expect(await dbState(s)).toEqual(before);
    expect(d3.data).toEqual(raw);
  });

  it("no progress and no copy: asks before an empty copy; 'create' seeds an empty copy (no rows) and later progress is pushed", async () => {
    const s = await student("empty");
    const d = new Device();
    expect(await sync(s, d)).toEqual({ status: "needs-empty-copy-choice" });
    expect((await dbState(s)).seeded).toBe(false);
    expect(await sync(s, d, EMPTY_COPY)).toMatchObject({ status: "ok", pushed: 0 });
    const st = await dbState(s);
    expect(st.seeded).toBe(true);
    expect(st.total).toBe(0);
    d.setItem("atlas:goals", JSON.stringify({ "daily-dpp": T0 }));
    expect(await sync(s, d)).toMatchObject({ status: "ok", pushed: 1 });
    expect((await dbState(s)).rows.goals).toBe(1);
  });

  it("large pushes are split into several push_cloud_rows() calls and all arrive", async () => {
    const s = await student("chunks");
    const d = new Device();
    await sync(s, d, EMPTY_COPY);
    const many = Array.from({ length: 450 }, (_, i) => ({ id: randomUUID(), cls: "11", slug: "kinematics", chapterName: "Kinematics", resourceType: "dpp", questionId: String(i + 1), conceptTag: "x", difficulty: "easy", note: "é".repeat(300), createdAt: T0, resolvedAt: null }));
    d.setItem("atlas:mistakes", JSON.stringify(many));
    expect(await sync(s, d)).toMatchObject({ status: "ok", pushed: 450 });
    expect((await dbState(s)).rows.mistakes).toBe(450);
  });
});

describe("Option 2 (owner decision 2026-12-04): upload into an existing, completely empty copy, through the real database", () => {
  const FILL = { reconnect: { choice: "upload-to-empty-copy" as const } };
  /** A student whose copy another device created empty (and stays linked to). */
  async function emptyAccount(label: string) {
    const s = await student(label);
    const creator = new Device();
    expect((await sync(s, creator, EMPTY_COPY)).status).toBe("ok");
    expect(await dbState(s)).toMatchObject({ seeded: true, total: 0 });
    return { s, creator };
  }

  it("asked first (cloud 'empty-copy'); only the explicit choice fills it; links to the database's new generation", async () => {
    const { s } = await emptyAccount("fill-db");
    const before = await dbState(s);
    const d = new Device(progress());
    expect(await sync(s, d)).toEqual({ status: "needs-reconnect-choice", cloud: "empty-copy", situation: "never-linked", localRecords: 8 });
    expect(await dbState(s)).toEqual(before);
    expect(await sync(s, d, FILL)).toMatchObject({ status: "ok", pushed: 8 });
    const after = await dbState(s);
    expect(after.total).toBe(8);
    expect(after.gen).not.toBe(before.gen);
    expect(JSON.parse(d.getItem(SYNC_META_KEY)!).cloudGeneration).toBe(after.gen);
    expect(d.data.has(SYNC_PENDING_SEED_KEY)).toBe(false);
    expect(await sync(s, d)).toMatchObject({ status: "ok", pushed: 0, changedLocal: 0 });
  });

  it("another device adds a record just before the fill (a real race at the database): refused 'not-empty', asked again, nothing of this device written", async () => {
    const { s, creator } = await emptyAccount("fill-db-race");
    const d = new Device(progress());
    const real = supabaseRemote(pgliteClient(s), s);
    const racing: RemoteStore = { ...real, fill: async (g, id, copy) => {
      creator.setItem("atlas:goals", JSON.stringify({ "weekly-pyq": T0 }));
      expect(await sync(s, creator)).toMatchObject({ status: "ok", pushed: 1 }); // commits first
      return real.fill(g, id, copy);
    } };
    expect(await sync(s, d, FILL, racing)).toEqual({ status: "needs-reconnect-choice", cloud: "exists", situation: "never-linked", localRecords: 8, cloudRecords: 1 });
    expect((await dbState(s)).rows).toEqual({ bookmarks: 0, checklist_items: 0, revision_rounds: 0, mistakes: 0, goals: 1, streaks: 0 });
    expect(d.data.has(SYNC_META_KEY)).toBe(false);
    expect(d.data.has(SYNC_PENDING_SEED_KEY)).toBe(false);
  });

  it("two never-linked devices fill the same empty copy: the database lets exactly one through; the other is asked", async () => {
    const { s } = await emptyAccount("fill-db-two");
    const winner = new Device({ "atlas:goals": { "weekly-pyq": T0 } });
    const loser = new Device(progress());
    const real = supabaseRemote(pgliteClient(s), s);
    const racing: RemoteStore = { ...real, fill: async (g, id, copy) => { expect((await sync(s, winner, FILL)).status).toBe("ok"); return real.fill(g, id, copy); } };
    expect(await sync(s, loser, FILL, racing)).toMatchObject({ status: "needs-reconnect-choice", cloud: "exists", situation: "never-linked", cloudRecords: 1 });
    expect((await dbState(s)).total).toBe(1);
    expect(loser.data.has(SYNC_META_KEY)).toBe(false);
  });

  it("a lost answer, then a reload: recognised by cloud_seed_id and linked, without filling again; a repeated call is 'replayed'", async () => {
    const { s } = await emptyAccount("fill-db-lost");
    const d = new Device(progress());
    const real = supabaseRemote(pgliteClient(s), s);
    let fills = 0;
    let sent: { g: string; id: string; copy: CloudCopy } | null = null;
    const losing: RemoteStore = { ...real, fill: async (g, id, copy) => { fills++; sent = { g, id, copy }; await real.fill(g, id, copy); throw new Error("connection reset"); } };
    expect(await sync(s, d, { ...FILL, newSeedId: () => "33333333-3333-4333-8333-333333333333" }, losing)).toMatchObject({ status: "error", stage: "push" });
    const st = await dbState(s);
    expect(st).toMatchObject({ seed_id: "33333333-3333-4333-8333-333333333333", total: 8 });
    // The very same call repeated (e.g. the 40P01 retry): replayed, nothing duplicated.
    expect(await real.fill(sent!.g, sent!.id, sent!.copy)).toEqual({ status: "filled", generation: st.gen, replayed: true });
    expect((await dbState(s)).total).toBe(8);
    const counting: RemoteStore = { ...real, fill: async (...a) => { fills++; return real.fill(...a); } };
    expect(await sync(s, d, {}, counting)).toMatchObject({ status: "ok", pushed: 0, changedLocal: 0 });
    expect(fills).toBe(1);
    expect(JSON.parse(d.getItem(SYNC_META_KEY)!).cloudGeneration).toBe(st.gen);
  });

  it("the device still linked to the empty copy is refused after the fill and asked; its progress is not merged in", async () => {
    const { s, creator } = await emptyAccount("fill-db-creator");
    expect((await sync(s, new Device(progress()), FILL)).status).toBe("ok");
    creator.setItem("atlas:goals", JSON.stringify({ "weekly-pyq": T0 }));
    expect(await sync(s, creator)).toMatchObject({ status: "needs-reconnect-choice", cloud: "exists", situation: "reconnect" });
    expect((await dbState(s)).total).toBe(8);
  });
});

describe("seeding is atomic and replay-safe", () => {
  it("another device seeds first (a real race at the database): this device gets the D6-3 situation; nothing of it is written", async () => {
    const s = await student("race");
    const winner = new Device({ "atlas:goals": { "weekly-pyq": T0 } });
    const loser = new Device(progress());
    const real = supabaseRemote(pgliteClient(s), s);
    // The loser decided to upload while the account had no copy; the winner's seed commits just before its call.
    const racing: RemoteStore = { ...real, seed: async (g, id, copy) => { expect((await sync(s, winner, USE_THIS)).status).toBe("ok"); return real.seed(g, id, copy); } };
    expect(await sync(s, loser, USE_THIS, racing)).toEqual({ status: "needs-reconnect-choice", cloud: "exists", situation: "seed-race", localRecords: 8 });
    const st = await dbState(s);
    expect(st.rows).toEqual({ bookmarks: 0, checklist_items: 0, revision_rounds: 0, mistakes: 0, goals: 1, streaks: 0 });
    expect(loser.data.has(SYNC_META_KEY)).toBe(false);
    expect(loser.data.has(SYNC_PENDING_SEED_KEY)).toBe(false);
  });

  it("the database recognises a repeated seed id (a retried call): 'seeded', replayed, nothing written twice", async () => {
    const s = await student("replay");
    const remote = supabaseRemote(pgliteClient(s), s);
    const g0 = (await dbState(s)).gen;
    const copy: CloudCopy = { goals: [{ goal_type: "daily-dpp", activated_at: new Date(T0).toISOString(), deleted_at: null }] };
    const first = await remote.seed(g0, "11111111-1111-4111-8111-111111111111", copy);
    expect(first).toMatchObject({ status: "seeded", replayed: false });
    const again = await remote.seed(g0, "11111111-1111-4111-8111-111111111111", copy); // the same call, repeated
    expect(again).toEqual({ status: "seeded", generation: (first as { generation: string }).generation, replayed: true });
    expect((await dbState(s)).rows.goals).toBe(1);
  });

  it("a lost answer, then a reload: the device recognises its committed seed by cloud_seed_id and links, without seeding again", async () => {
    const s = await student("lost");
    const d = new Device(progress());
    const real = supabaseRemote(pgliteClient(s), s);
    let seeds = 0;
    const losing: RemoteStore = { ...real, seed: async (g, id, copy) => { seeds++; await real.seed(g, id, copy); throw new Error("connection reset"); } };
    expect(await sync(s, d, { ...USE_THIS, newSeedId: () => "22222222-2222-4222-8222-222222222222" }, losing)).toMatchObject({ status: "error", stage: "push" });
    expect(readPendingSeed(d)?.seedId).toBe("22222222-2222-4222-8222-222222222222");
    const st = await dbState(s);
    expect(st.seed_id).toBe("22222222-2222-4222-8222-222222222222");
    // Reload: same browser storage; the ordinary remote; no answer to the earlier call.
    const reloaded = new Device();
    reloaded.data = new Map(d.data);
    const counting: RemoteStore = { ...real, seed: async (...a) => { seeds++; return real.seed(...a); } };
    expect(await sync(s, reloaded, {}, counting)).toMatchObject({ status: "ok", pushed: 0, changedLocal: 0 });
    expect(seeds).toBe(1);
    expect(readMeta(reloaded)?.cloudGeneration).toBe(st.gen);
    expect(reloaded.data.has(SYNC_PENDING_SEED_KEY)).toBe(false);
    expect((await dbState(s)).total).toBe(st.total);
  });

  it("D5a: a device whose copy is over 1 MB is refused before anything is sent; the account stays without a copy", async () => {
    const s = await student("big");
    const many = Array.from({ length: 900 }, (_, i) => ({ id: randomUUID(), cls: "11", slug: "kinematics", chapterName: "Kinematics", resourceType: "dpp", questionId: String(i + 1), conceptTag: "x", difficulty: "easy", note: "न".repeat(450), createdAt: T0, resolvedAt: null }));
    const d = new Device({ "atlas:mistakes": many });
    const raw = new Map(d.data);
    expect(await sync(s, d, USE_THIS)).toEqual({ status: "payload-too-large" });
    const st = await dbState(s);
    expect(st.seeded).toBe(false);
    expect(st.total).toBe(0);
    expect(d.data).toEqual(raw);
  });

  it("D5a: the database itself refuses a copy over 1 MB with 'payload-too-large' (the client's estimate is never below it)", async () => {
    const s = await student("big-db");
    const g = (await dbState(s)).gen;
    const rows = Array.from({ length: 900 }, (_, i) => ({ id: randomUUID(), cls: "11", slug: "kinematics", chapter_name: "K", resource_type: "dpp", question_ref: String(i + 1), concept_tag: "x", difficulty: "easy", note: "न".repeat(450), created_at: new Date(T0).toISOString() }));
    expect(jsonbTextBytes({ mistakes: rows })).toBeGreaterThan(SERVER_PAYLOAD_LIMIT);
    await as("authenticated", s);
    const r = (await one<{ status: string }>("select public.seed_cloud_copy($1::uuid, $2::uuid, $3::jsonb) as r", [g, randomUUID(), JSON.stringify({ mistakes: rows })])).r;
    await as("postgres");
    expect(r.status).toBe("payload-too-large");
    expect((await dbState(s)).total).toBe(0);
  });
});

describe("refusals never advance this device's sync record", () => {
  async function linked(label: string) {
    const s = await student(label);
    const d = new Device(progress());
    await sync(s, d, USE_THIS);
    d.setItem("atlas:goals", JSON.stringify({ "daily-dpp": T0, "weekly-pyq": T0 }));
    d.setItem("atlas:bookmarks", JSON.stringify([...d.json("atlas:bookmarks"), { id: "12:atoms:chapter", cls: "12", slug: "atoms", type: "chapter", chapterName: "Atoms", label: "Atoms", path: "/class-12/atoms", bookmarkedAt: T0 }]));
    return { s, d, raw: new Map(d.data) };
  }

  it("a withdrawal committing between two pushes: the next push is refused; device and record unchanged; the copy is gone", async () => {
    const { s, d, raw } = await linked("withdraw-mid");
    const real = supabaseRemote(pgliteClient(s), s);
    let n = 0;
    const withdrawing: RemoteStore = {
      ...real,
      push: async (t, rows, g) => {
        if (n++ === 1) {
          await as("authenticated", s);
          await db.query("select public.withdraw_cloud_copies()");
          await as("postgres");
        }
        return real.push(t, rows, g);
      },
    };
    const r: SyncResult = await sync(s, d, {}, withdrawing);
    expect(r.status).not.toBe("ok");
    expect(d.data).toEqual(raw); // sync record included
    const st = await dbState(s);
    expect(st.seeded).toBe(false);
    expect(st.total).toBe(0); // the withdrawal deleted what the first push wrote, too
  });

  it("the database's row limit (goals: 50) refuses a push: an error, the record unchanged", async () => {
    const { s, d } = await linked("cap");
    const goals = Object.fromEntries(Array.from({ length: 51 }, (_, i) => [`goal-${String(i).padStart(2, "0")}`, T0]));
    d.setItem("atlas:goals", JSON.stringify(goals));
    const raw = new Map(d.data);
    const r = await sync(s, d);
    expect(r).toMatchObject({ status: "error", stage: "push" });
    expect((r as { message: string }).message).toMatch(/^push goals: 54000/);
    expect(d.data).toEqual(raw);
  });

  it("the owner's switch turned off: the push is refused (not-allowed) and nothing advances", async () => {
    const { s, d, raw } = await linked("switch");
    await as("postgres");
    await db.query("update public.app_config set value = 'false' where key = 'adult_sync_permitted'");
    try {
      expect((await sync(s, d)).status).toBe("not-allowed");
      expect(d.data).toEqual(raw);
    } finally {
      await db.query("update public.app_config set value = 'true' where key = 'adult_sync_permitted'");
    }
  });
});
