import { randomUUID } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { ADAPTERS, fromQuestionRef, mistakesAdapter, toQuestionRef, type Row, type Storage } from "@/lib/sync/adapters";
import { forgetCloudCopy, readMeta, syncOnce, unlinkDevice, type CloudCopy, type CloudState, type FillOutcome, type PushOutcome, type RemoteStore, type SeedOutcome } from "@/lib/sync/engine";
import { backupBeforeReplace } from "@/lib/account/reconnect";
import { fingerprint, stableStringify, threeWayMerge } from "@/lib/sync/merge";
import { SERVER_PAYLOAD_LIMIT, jsonbTextBytes } from "@/lib/sync/payload";
import { readPendingSeed, writePendingSeed } from "@/lib/sync/pending-seed";
import { CLOUD_SYNC_ENABLED, LOCAL_ONLY_KEYS, SYNCED_KEYS, SYNC_META_KEY, SYNC_PENDING_SEED_KEY } from "@/lib/sync/policy";
import { supabaseRemote } from "@/lib/sync/supabase-remote";

// ─────────────────────────────────────────────────────────────────
// Sync engine tests: simulated devices and an in-memory cloud that behaves
// like the database after migration 20261130120000 (Stage 4D, T-33): keyed
// upserts and tombstones, written ONLY through seed_cloud_copy() and
// push_cloud_rows(), which answer refusals as statuses; a seeded flag and
// seed id; a generation replaced by every seed and withdrawal; the 1 MB limit.
// Local data uses the EXISTING storage formats exactly as students' devices
// hold them.
// ─────────────────────────────────────────────────────────────────

const U1 = "user-1";
const U2 = "user-2";
const M1 = "3f1c2b9a-1d2e-4f3a-8b4c-5d6e7f8a9b0c";
const M2 = "9a8b7c6d-5e4f-4a3b-9c2d-1e0f9a8b7c6d";
const day = 86_400_000;
const T0 = Date.UTC(2026, 10, 1);

class MemStorage implements Storage {
  data = new Map<string, string>();
  reads: string[] = [];
  constructor(init: Record<string, unknown> = {}) {
    for (const [k, v] of Object.entries(init)) this.data.set(k, typeof v === "string" ? v : JSON.stringify(v));
  }
  getItem(k: string) {
    this.reads.push(k);
    return this.data.has(k) ? this.data.get(k)! : null;
  }
  setItem(k: string, v: string) {
    this.data.set(k, v);
  }
  removeItem(k: string) {
    this.data.delete(k);
  }
  json(k: string) {
    return JSON.parse(this.data.get(k) ?? "null");
  }
}

/** In-memory cloud for ONE student, with migration 10's rules: function-only writes, seed state, generations. */
class MemCloud implements RemoteStore {
  tables = new Map<string, Map<string, Row>>();
  failPushAfter = Infinity;
  failPull = false;
  /** Successful push_cloud_rows() calls, and seed_cloud_copy() calls (any answer). */
  pushes = 0;
  seeds = 0;
  pulls = 0;
  /** What public.sync_allowed() answers (a function, to simulate errors or non-boolean values). */
  allowed: () => Promise<unknown> = async () => true;
  /** What sync_allowed() is inside the two functions (the database's own check, on every write). */
  writesAllowed = true;
  /** Simulates the verified-email SELECT policy: RLS hides every row and refuses every write. */
  hidden = false;
  /** profiles.cloud_generation: replaced whenever the database deletes the copy outright, and by every seed. */
  generation: string | null = "gen-1";
  /** profiles.cloud_seeded_at / cloud_seed_id. */
  seeded = false;
  seedId: string | null = null;
  limit = SERVER_PAYLOAD_LIMIT;
  private nextGen = 0;
  /** Test hooks. */
  afterPull: (table: string) => void = () => {};
  beforePush: (table: string, n: number) => void = () => {};
  beforeSeed: () => void = () => {};
  /** "commit-then-lose": the seed commits but its answer never arrives; "fail": it never reaches the database. */
  seedFailure: null | "commit-then-lose" | "fail" = null;

  async cloudState(): Promise<CloudState | null> {
    return this.generation === null ? null : { generation: this.generation, seeded: this.seeded, seedId: this.seedId };
  }
  /** What withdraw_cloud_copies() does: every row hard-deleted (no tombstones), a new generation, no seed. */
  withdrawAll(nextGeneration: string) {
    this.tables.clear();
    this.generation = nextGeneration;
    this.seeded = false;
    this.seedId = null;
  }
  private keyOf(table: string, r: Row) {
    return ADAPTERS.find((a) => a.table === table)!.rowKey(r);
  }
  private write(table: string, rows: Row[]) {
    const t = this.tables.get(table) ?? new Map<string, Row>();
    for (const r of rows) t.set(this.keyOf(table, r), { ...r });
    this.tables.set(table, t);
  }
  async syncAllowed() {
    return (await this.allowed()) as boolean;
  }
  async pull(table: string) {
    this.pulls++;
    if (this.failPull) throw new Error("network down");
    if (this.hidden) return [];
    const rows = [...(this.tables.get(table)?.values() ?? [])].map((r) => ({ ...r }));
    this.afterPull(table);
    return rows;
  }
  async push(table: string, rows: Row[], expectedGeneration: string): Promise<PushOutcome> {
    this.beforePush(table, this.pushes);
    if (this.hidden) throw new Error("new row violates row-level security policy");
    if (this.pushes >= this.failPushAfter) throw new Error("connection reset");
    if (this.generation === null) return { status: "no-profile" };
    if (!this.writesAllowed) return { status: "not-allowed" };
    if (!this.seeded) return { status: "not-seeded" };
    if (expectedGeneration !== this.generation) return { status: "generation-changed" };
    if (jsonbTextBytes(rows) > this.limit) return { status: "payload-too-large" };
    this.pushes++;
    this.write(table, rows);
    return { status: "pushed", written: rows.length };
  }
  async seed(expectedGeneration: string, seedId: string, copy: CloudCopy): Promise<SeedOutcome> {
    this.seeds++;
    this.beforeSeed();
    if (this.seedFailure === "fail") throw new Error("network down");
    if (this.generation === null) return { status: "no-profile" };
    if (this.seeded && this.seedId === seedId) return { status: "seeded", generation: this.generation, replayed: true };
    if (!this.writesAllowed) return { status: "not-allowed" };
    if (this.seeded) return { status: "already-exists" };
    if (expectedGeneration !== this.generation) return { status: "generation-changed" };
    if ([...this.tables.values()].some((t) => t.size > 0)) return { status: "not-empty" };
    if (jsonbTextBytes(copy) > this.limit) return { status: "payload-too-large" };
    for (const rows of Object.values(copy)) for (const r of rows ?? []) if (r.deleted_at || r.done === false) throw new Error("invalid cloud copy");
    for (const [table, rows] of Object.entries(copy)) this.write(table, rows ?? []);
    this.seeded = true;
    this.seedId = seedId;
    this.generation = `gen-seeded-${++this.nextGen}`;
    if (this.seedFailure === "commit-then-lose") throw new Error("connection reset");
    return { status: "seeded", generation: this.generation, replayed: false };
  }
  /** fill_empty_cloud_copy() calls (any answer). */
  fills = 0;
  beforeFill: () => void = () => {};
  fillFailure: null | "commit-then-lose" | "fail" = null;
  /** As fill_empty_cloud_copy(): replay first; then allowed, seeded, generation, EMPTY (any row, tombstones too), size. */
  async fill(expectedGeneration: string, seedId: string, copy: CloudCopy): Promise<FillOutcome> {
    this.fills++;
    this.beforeFill();
    if (this.fillFailure === "fail") throw new Error("network down");
    if (this.generation === null) return { status: "no-profile" };
    if (this.seeded && this.seedId === seedId) return { status: "filled", generation: this.generation, replayed: true };
    if (!this.writesAllowed) return { status: "not-allowed" };
    if (!this.seeded) return { status: "not-seeded" };
    if (expectedGeneration !== this.generation) return { status: "generation-changed" };
    if ([...this.tables.values()].some((t) => t.size > 0)) return { status: "not-empty" };
    if (jsonbTextBytes(copy) > this.limit) return { status: "payload-too-large" };
    for (const rows of Object.values(copy)) for (const r of rows ?? []) if (r.deleted_at || r.done === false) throw new Error("invalid cloud copy");
    for (const [table, rows] of Object.entries(copy)) this.write(table, rows ?? []);
    this.seedId = seedId;
    this.generation = `gen-filled-${++this.nextGen}`;
    if (this.fillFailure === "commit-then-lose") throw new Error("connection reset");
    return { status: "filled", generation: this.generation, replayed: false };
  }
  live(table: string) {
    return [...(this.tables.get(table)?.values() ?? [])].filter((r) => !r.deleted_at && r.done !== false);
  }
  total() {
    return [...this.tables.values()].reduce((n, t) => n + t.size, 0);
  }
}

const device = () =>
  new MemStorage({
    "atlas:bookmarks": [{ id: "11:kinematics:chapter", cls: "11", slug: "kinematics", type: "chapter", chapterName: "Kinematics", label: "Kinematics", path: "/class-11/kinematics", bookmarkedAt: T0 }],
    "atlas:checklist": { "11:kinematics": { notes: true, dpp: false }, "12:atoms": { formulaSheet: true } },
    "atlas:revision": { "11:kinematics": [1, { round: 2, completedAt: T0 + day }] }, // legacy + current shape
    "atlas:mistakes": [
      { id: M1, cls: "12", slug: "atoms", chapterName: "Atoms", resourceType: "pyq", questionId: "17", conceptTag: "Bohr model", difficulty: "medium", note: "mixed up n and l", createdAt: T0, resolvedAt: null },
      { id: "1763000000000-k3j2h", cls: "11", slug: "kinematics", chapterName: "Kinematics", resourceType: "dpp", conceptTag: "x", difficulty: "easy", note: "old-browser id", createdAt: T0 - day, resolvedAt: null },
    ],
    "atlas:goals": { "daily-dpp": T0 },
    "atlas:study-streak": { current: 3, longest: 7, lastActiveDate: "2026-11-03" },
    "atlas:activity-log": [{ type: "chapter-visited", cls: "11", slug: "kinematics", label: "Kinematics", at: T0 }],
    "atlas:recent-searches": ["private search"],
    "atlas:reading-progress": { "/class-11/kinematics/notes/": { pct: 40, updatedAt: T0 } },
  });
const run = (storage: MemStorage, remote: RemoteStore, userId = U1, extra: object = {}) => syncOnce({ storage, remote, userId, enabled: true, now: () => T0, ...extra });
const USE_THIS = { reconnect: { choice: "use-this-device" as const } };
const EMPTY_COPY = { reconnect: { choice: "create-empty-copy" as const } };
const useCloud = (s: MemStorage) => ({ reconnect: { choice: "use-cloud-copy" as const, localSnapshot: backupBeforeReplace(s).localSnapshot } });
/** The first device of an account: the student chose to use its progress as the cloud copy (D2). */
const first = (s: MemStorage, cloud: MemCloud, userId = U1) => run(s, cloud, userId, USE_THIS);

describe("launch gate and account linking", () => {
  it("is off in code until the owner authorises launch, and then touches nothing", async () => {
    expect(CLOUD_SYNC_ENABLED).toBe(false);
    const s = device();
    const before = new Map(s.data);
    const cloud = new MemCloud();
    expect(await syncOnce({ storage: s, remote: cloud, userId: U1 })).toEqual({ status: "disabled" });
    expect(s.data).toEqual(before);
    expect(cloud.tables.size).toBe(0);
    expect(cloud.seeds + cloud.pushes).toBe(0);
    expect(s.data.has(SYNC_META_KEY)).toBe(false);
    expect(s.data.has(SYNC_PENDING_SEED_KEY)).toBe(false);
  });

  it("asks before linking a device that already has progress, and never merges into another account", async () => {
    const s = device();
    const cloud = new MemCloud();
    const r = await syncOnce({ storage: s, remote: cloud, userId: U1, enabled: true });
    expect(r).toEqual({ status: "needs-reconnect-choice", cloud: "empty", situation: "never-linked", localRecords: expect.any(Number) });
    expect(cloud.tables.size).toBe(0);
    expect(cloud.seeds).toBe(0);
    expect((await first(s, cloud)).status).toBe("ok");
    expect(readMeta(s)?.accountId).toBe(U1);
    // Same device, different account: refused until the student unlinks it.
    expect((await syncOnce({ storage: s, remote: new MemCloud(), userId: U2, enabled: true, ...USE_THIS })).status).toBe("linked-to-another-account");
    unlinkDevice(s);
    expect(readMeta(s)).toBeNull();
    // Unlinking keeps every local record.
    expect(s.json("atlas:bookmarks")).toHaveLength(1);
  });
});

describe("local data is preserved", () => {
  it("the first sync uploads progress as ONE seed and leaves every local key byte-identical", async () => {
    const s = device();
    const before = new Map(s.data);
    const cloud = new MemCloud();
    const r = await first(s, cloud);
    expect(r).toMatchObject({ status: "ok", changedLocal: 0, conflicts: 0 });
    for (const [k, v] of before) expect(s.data.get(k), k).toBe(v);
    expect(cloud.seeds).toBe(1);
    expect(cloud.pushes).toBe(0);
    expect(cloud.live("bookmarks")).toHaveLength(1);
    expect(cloud.live("checklist_items")).toHaveLength(2); // dpp:false isn't a completion
    expect(cloud.live("revision_rounds")).toHaveLength(2);
    expect(cloud.live("mistakes")).toHaveLength(1); // the old-browser id stays local-only
    expect(cloud.live("goals")).toHaveLength(1);
    expect(cloud.live("streaks")).toHaveLength(1);
  });

  it("never reads the local-only stores", async () => {
    const s = device();
    await first(s, new MemCloud());
    for (const k of LOCAL_ONLY_KEYS) expect(s.reads, k).not.toContain(k);
    expect(new Set(s.reads)).toEqual(new Set([...SYNCED_KEYS, SYNC_META_KEY, SYNC_PENDING_SEED_KEY]));
  });

  it("keeps entries it can't sync (non-UUID mistakes, malformed rows, unticked items, unknown keys) when it rewrites a store", async () => {
    const s = device();
    s.setItem("atlas:bookmarks", JSON.stringify([...s.json("atlas:bookmarks"), { id: 42, junk: true }]));
    s.setItem("atlas:goals", JSON.stringify({ ...s.json("atlas:goals"), "Not A Goal!": "x" }));
    const cloud = new MemCloud();
    await first(s, cloud);
    // Another device adds things, forcing every store on this device to be rewritten.
    const other = new MemStorage();
    await run(other, cloud);
    const bm = other.json("atlas:bookmarks");
    other.setItem("atlas:bookmarks", JSON.stringify([...bm, { ...bm[0], id: "12:atoms:chapter", cls: "12", slug: "atoms", chapterName: "Atoms", label: "Atoms", path: "/class-12/atoms", bookmarkedAt: T0 + day }]));
    other.setItem("atlas:goals", JSON.stringify({ ...other.json("atlas:goals"), "weekly-revision": T0 + day }));
    const m = other.json("atlas:mistakes");
    other.setItem("atlas:mistakes", JSON.stringify([{ ...m[0], resolvedAt: T0 + 2 * day }]));
    other.setItem("atlas:checklist", JSON.stringify({ ...other.json("atlas:checklist"), "11:gravitation": { pyq: true } }));
    await run(other, cloud);
    await run(s, cloud);
    expect(s.json("atlas:bookmarks").some((b: { id: unknown }) => b.id === 42)).toBe(true);
    expect(s.json("atlas:bookmarks")).toHaveLength(3);
    expect(s.json("atlas:goals")["Not A Goal!"]).toBe("x");
    expect(s.json("atlas:mistakes").find((x: { id: string }) => x.id === "1763000000000-k3j2h")?.note).toBe("old-browser id");
    expect(s.json("atlas:mistakes").find((x: { id: string }) => x.id === M1).resolvedAt).toBe(T0 + 2 * day);
    expect(s.json("atlas:checklist")["11:kinematics"].dpp).toBe(false);
    expect(s.json("atlas:checklist")["11:gravitation"].pyq).toBe(true);
    // The local-only stores are never touched.
    expect(s.json("atlas:recent-searches")).toEqual(["private search"]);
  });

  it("doesn't overwrite a store the student changed during the sync", async () => {
    const s = device();
    const cloud = new MemCloud();
    await first(s, cloud);
    const other = new MemStorage();
    await run(other, cloud);
    other.setItem("atlas:goals", JSON.stringify({ "daily-dpp": T0, "weekly-revision": T0 + day }));
    await run(other, cloud);
    // Device s changes its goals between the engine's read and write.
    const realPull = cloud.pull.bind(cloud);
    let injected = false;
    cloud.pull = async (t) => {
      if (t === "streaks" && !injected) {
        injected = true;
        s.setItem("atlas:goals", JSON.stringify({ "daily-dpp": T0, "student-made-this": T0 + 3 * day }));
      }
      return realPull(t);
    };
    const r = await run(s, cloud);
    expect(r.status === "ok" && r.skippedStores).toContain("atlas:goals");
    expect(s.json("atlas:goals")["student-made-this"]).toBe(T0 + 3 * day);
    cloud.pull = realPull;
    await run(s, cloud);
    expect(Object.keys(s.json("atlas:goals")).sort()).toEqual(["daily-dpp", "student-made-this", "weekly-revision"]);
  });
});

describe("two devices, one account", () => {
  it("a second device receives the progress in the app's own formats", async () => {
    const cloud = new MemCloud();
    await first(device(), cloud);
    const d2 = new MemStorage();
    expect((await run(d2, cloud)).status).toBe("ok");
    expect(d2.json("atlas:bookmarks")[0]).toMatchObject({ id: "11:kinematics:chapter", bookmarkedAt: T0 });
    expect(d2.json("atlas:checklist")).toEqual({ "11:kinematics": { notes: true }, "12:atoms": { formulaSheet: true } });
    expect(d2.json("atlas:revision")).toEqual({ "11:kinematics": [{ round: 1, completedAt: 0 }, { round: 2, completedAt: T0 + day }] });
    expect(d2.json("atlas:mistakes")[0]).toMatchObject({ id: M1, questionId: "17", resolvedAt: null, note: "mixed up n and l" });
    expect(d2.json("atlas:goals")).toEqual({ "daily-dpp": T0 });
    expect(d2.json("atlas:study-streak")).toEqual({ current: 3, longest: 7, lastActiveDate: "2026-11-03" });
  });

  it("propagates edits, deletions and resolutions both ways; repeat syncs change nothing", async () => {
    const cloud = new MemCloud();
    const d1 = device();
    await first(d1, cloud);
    const d2 = new MemStorage();
    await run(d2, cloud);
    // d1 removes the bookmark; d2 resolves the mistake and unticks notes.
    d1.setItem("atlas:bookmarks", "[]");
    const m = d2.json("atlas:mistakes");
    d2.setItem("atlas:mistakes", JSON.stringify([{ ...m[0], resolvedAt: T0 + 5 * day }]));
    d2.setItem("atlas:checklist", JSON.stringify({ "11:kinematics": { notes: false }, "12:atoms": { formulaSheet: true } }));
    await run(d1, cloud);
    await run(d2, cloud);
    await run(d1, cloud);
    for (const d of [d1, d2]) {
      expect(d.json("atlas:bookmarks")).toEqual([]);
      expect(d.json("atlas:mistakes").find((x: { id: string }) => x.id === M1).resolvedAt).toBe(T0 + 5 * day);
      expect(d.json("atlas:checklist")["11:kinematics"].notes).toBe(false);
    }
    // Reopening a resolved mistake propagates too (no "resolved wins" stickiness).
    const m1 = d1.json("atlas:mistakes");
    d1.setItem("atlas:mistakes", JSON.stringify(m1.map((x: { id: string }) => (x.id === M1 ? { ...x, resolvedAt: null } : x))));
    await run(d1, cloud);
    await run(d2, cloud);
    expect(d2.json("atlas:mistakes").find((x: { id: string }) => x.id === M1).resolvedAt).toBeNull();
    // Converged: further passes push and change nothing.
    for (const d of [d1, d2]) expect(await run(d, cloud)).toMatchObject({ status: "ok", pushed: 0, deletedRemote: 0, changedLocal: 0 });
  });

  it("an edit beats a concurrent deletion, and concurrent note edits keep both texts", async () => {
    const cloud = new MemCloud();
    const d1 = device();
    await first(d1, cloud);
    const d2 = new MemStorage();
    await run(d2, cloud);
    // d1 deletes the mistake while d2 edits its note.
    d1.setItem("atlas:mistakes", JSON.stringify(d1.json("atlas:mistakes").filter((x: { id: string }) => x.id !== M1)));
    const m = d2.json("atlas:mistakes");
    d2.setItem("atlas:mistakes", JSON.stringify([{ ...m[0], note: "edited on phone" }]));
    await run(d2, cloud);
    await run(d1, cloud);
    expect(d1.json("atlas:mistakes").find((x: { id: string }) => x.id === M1)?.note).toBe("edited on phone");
    // Both edit the same note before syncing.
    const a = d1.json("atlas:mistakes");
    d1.setItem("atlas:mistakes", JSON.stringify(a.map((x: { id: string }) => (x.id === M1 ? { ...x, note: "laptop version" } : x))));
    const b = d2.json("atlas:mistakes");
    d2.setItem("atlas:mistakes", JSON.stringify(b.map((x: { id: string }) => (x.id === M1 ? { ...x, note: "phone version" } : x))));
    await run(d1, cloud);
    const r = await run(d2, cloud);
    expect(r.status === "ok" && r.conflicts).toBe(1);
    const note = d2.json("atlas:mistakes").find((x: { id: string }) => x.id === M1).note;
    expect(note).toContain("phone version");
    expect(note).toContain("laptop version");
  });

  it("merges streaks without losing the best run", async () => {
    const cloud = new MemCloud();
    const d1 = device();
    await first(d1, cloud);
    const d2 = new MemStorage();
    await run(d2, cloud);
    d1.setItem("atlas:study-streak", JSON.stringify({ current: 9, longest: 9, lastActiveDate: "2026-11-09" }));
    d2.setItem("atlas:study-streak", JSON.stringify({ current: 1, longest: 7, lastActiveDate: "2026-11-12" }));
    await run(d1, cloud);
    await run(d2, cloud);
    expect(d2.json("atlas:study-streak")).toEqual({ current: 1, longest: 9, lastActiveDate: "2026-11-12" });
  });
});

describe("D2: a device that has never synced with this account is never merged automatically", () => {
  /** An account whose cloud copy another device created: one goal. */
  async function accountWithCopy() {
    const cloud = new MemCloud();
    await first(new MemStorage({ "atlas:goals": { "weekly-pyq": T0 + day } }), cloud);
    return cloud;
  }

  it("progress, a copy exists: asks (situation never-linked, with the copy's size); nothing read into the device or uploaded", async () => {
    const cloud = await accountWithCopy();
    const s = device();
    const before = new Map(s.data);
    const seeds = cloud.seeds;
    for (const extra of [{}, USE_THIS, EMPTY_COPY]) {
      expect(await run(s, cloud, U1, extra)).toEqual({ status: "needs-reconnect-choice", cloud: "exists", situation: "never-linked", localRecords: expect.any(Number), cloudRecords: 1 });
      expect(s.data).toEqual(before);
    }
    expect(cloud.seeds).toBe(seeds);
    expect(cloud.pushes).toBe(0);
    expect(cloud.live("goals").map((g) => g.goal_type)).toEqual(["weekly-pyq"]);
    expect(cloud.total()).toBe(1);
  });

  it("progress, a copy exists, 'Replace…': the device holds exactly the cloud copy; nothing pushed", async () => {
    const cloud = await accountWithCopy();
    const s = device();
    const r = await run(s, cloud, U1, useCloud(s));
    expect(r).toMatchObject({ status: "ok", pushed: 0, deletedRemote: 0 });
    expect(s.json("atlas:goals")).toEqual({ "weekly-pyq": T0 + day });
    expect(cloud.pushes).toBe(0);
    expect(readMeta(s)?.cloudGeneration).toBe(cloud.generation);
    expect(await run(s, cloud)).toMatchObject({ status: "ok", pushed: 0, changedLocal: 0 });
  });

  it("progress, no copy: asks (situation never-linked); only 'use this device' creates the copy", async () => {
    const cloud = new MemCloud();
    const s = device();
    const before = new Map(s.data);
    for (const extra of [{}, EMPTY_COPY, useCloud(s)]) {
      expect(await run(s, cloud, U1, extra)).toEqual({ status: "needs-reconnect-choice", cloud: "empty", situation: "never-linked", localRecords: expect.any(Number) });
      expect(s.data).toEqual(before);
    }
    expect(cloud.seeds).toBe(0);
    expect((await first(s, cloud)).status).toBe("ok");
    expect(cloud.seeded).toBe(true);
  });

  it("no progress, a copy exists: simply receives it (nothing of its own to merge)", async () => {
    const cloud = await accountWithCopy();
    const s = new MemStorage();
    expect(await run(s, cloud)).toMatchObject({ status: "ok", pushed: 0 });
    expect(s.json("atlas:goals")).toEqual({ "weekly-pyq": T0 + day });
  });

  it("no progress, no copy: asks before creating an empty cloud copy; 'create' seeds an empty copy and links", async () => {
    const cloud = new MemCloud();
    const s = new MemStorage();
    for (const extra of [{}, USE_THIS, useCloud(s)]) {
      expect(await run(s, cloud, U1, extra)).toEqual({ status: "needs-empty-copy-choice" });
      expect(s.data.size).toBe(0);
    }
    expect(cloud.seeds).toBe(0);
    expect(await run(s, cloud, U1, EMPTY_COPY)).toMatchObject({ status: "ok", pushed: 0 });
    expect(cloud.seeded).toBe(true);
    expect(cloud.total()).toBe(0);
    expect(readMeta(s)?.cloudGeneration).toBe(cloud.generation);
    // Later progress is pushed into that copy as an ordinary sync.
    s.setItem("atlas:goals", JSON.stringify({ "daily-dpp": T0 }));
    expect(await run(s, cloud)).toMatchObject({ status: "ok", pushed: 1 });
    expect(cloud.live("goals")).toHaveLength(1);
  });
});

describe("Option 2 (owner decision 2026-12-04): a never-linked device may upload into an EXISTING, completely empty copy", () => {
  const FILL = { reconnect: { choice: "upload-to-empty-copy" as const } };
  /** An account whose cloud copy another device created EMPTY ("Create an empty cloud copy"); that device stays linked. */
  async function emptyAccount() {
    const cloud = new MemCloud();
    const creator = new MemStorage();
    expect((await run(creator, cloud, U1, EMPTY_COPY)).status).toBe("ok");
    expect(cloud.seeded && cloud.total()).toBe(0);
    return { cloud, creator };
  }
  const goalRow = (goal_type: string, deleted = false) => ({ goal_type, activated_at: new Date(T0).toISOString(), deleted_at: deleted ? new Date(T0).toISOString() : null });

  it("offered (cloud 'empty-copy') only to a never-linked device with progress; nothing is sent until the student chooses it", async () => {
    const { cloud } = await emptyAccount();
    const s = device();
    const before = new Map(s.data);
    for (const extra of [{}, USE_THIS, EMPTY_COPY]) {
      expect(await run(s, cloud, U1, extra)).toEqual({ status: "needs-reconnect-choice", cloud: "empty-copy", situation: "never-linked", localRecords: expect.any(Number) });
      expect(s.data).toEqual(before);
    }
    expect(cloud.fills + cloud.pushes).toBe(0);
    expect(cloud.seeds).toBe(1); // only the creator's
    expect(cloud.total()).toBe(0);
  });

  it("after the explicit choice: ONE fill with this device's records; links with the NEW generation; the next pass is ordinary", async () => {
    const { cloud } = await emptyAccount();
    const emptyGen = cloud.generation;
    const s = device();
    const r = await run(s, cloud, U1, FILL);
    expect(r).toMatchObject({ status: "ok", deletedRemote: 0, changedLocal: 0 });
    expect(cloud.fills).toBe(1);
    expect(cloud.generation).not.toBe(emptyGen);
    expect(readMeta(s)?.cloudGeneration).toBe(cloud.generation);
    expect(s.data.has(SYNC_PENDING_SEED_KEY)).toBe(false);
    expect(cloud.live("goals").map((g) => g.goal_type)).toEqual(["daily-dpp"]);
    expect(cloud.live("bookmarks")).toHaveLength(1);
    expect(await run(s, cloud)).toMatchObject({ status: "ok", pushed: 0, changedLocal: 0 });
    expect(cloud.fills).toBe(1);
  });

  it("ONE row in ANY table, or a tombstone: not offered; the ordinary choices instead; choosing upload sends nothing", async () => {
    for (const table of ["bookmarks", "checklist_items", "revision_rounds", "mistakes", "goals", "streaks", "goals-tombstone"]) {
      const { cloud } = await emptyAccount();
      const rows: Record<string, Row> = {
        bookmarks: { bookmark_id: "11:atoms:chapter", cls: "11", slug: "atoms", type: "chapter", chapter_name: "Atoms", label: "Atoms", path: "/class-11/atoms", bookmarked_at: new Date(T0).toISOString(), deleted_at: null },
        checklist_items: { cls: "11", slug: "atoms", item: "notes", done: true },
        revision_rounds: { cls: "11", slug: "atoms", round: 1, completed_at: new Date(T0).toISOString(), deleted_at: null },
        mistakes: { id: "8c1d2e3f-4a5b-4c6d-8e7f-9a0b1c2d3e4f", cls: "11", slug: "atoms", chapter_name: "Atoms", resource_type: "dpp", question_ref: null, category: null, concept_tag: "x", difficulty: "easy", note: "", created_at: new Date(T0).toISOString(), resolved_at: null, deleted_at: null },
        goals: goalRow("weekly-pyq"),
        streaks: { current_days: 1, longest_days: 1, last_active_date: null },
        "goals-tombstone": goalRow("weekly-pyq", true),
      };
      const t = table === "goals-tombstone" ? "goals" : table;
      expect((await cloud.push(t, [rows[table]], cloud.generation!)).status, table).toBe("pushed");
      const s = device();
      const before = new Map(s.data);
      const fresh = await run(s, cloud);
      expect(fresh, table).toMatchObject({ status: "needs-reconnect-choice", cloud: "exists", situation: "never-linked" });
      expect(await run(s, cloud, U1, FILL), table).toEqual(fresh);
      expect(cloud.fills, table).toBe(0);
      expect(cloud.total(), table).toBe(1);
      expect(s.data, table).toEqual(before);
      expect(readMeta(s), table).toBeNull();
    }
  });

  it("a device that synced before (reconnect), not never-linked: not offered (owner scope)", async () => {
    const { cloud } = await emptyAccount();
    const s = device();
    s.setItem(SYNC_META_KEY, JSON.stringify({ version: 1, accountId: U1, lastSyncedAt: T0, cloudGeneration: "gen-withdrawn", base: {} }));
    expect(await run(s, cloud)).toMatchObject({ status: "needs-reconnect-choice", cloud: "exists", situation: "reconnect", cloudRecords: 0 });
    expect(await run(s, cloud, U1, FILL)).toMatchObject({ status: "needs-reconnect-choice", cloud: "exists", situation: "reconnect" });
    expect(cloud.fills).toBe(0);
  });

  it("another device adds progress first (between this pass's look and the fill): refused by the database; asked again; nothing linked", async () => {
    const { cloud } = await emptyAccount();
    cloud.beforeFill = () => { cloud.beforeFill = () => {}; void cloud.push("goals", [goalRow("weekly-pyq")], cloud.generation!); };
    const s = device();
    const before = new Map(s.data);
    const r = await run(s, cloud, U1, FILL);
    expect(r).toEqual({ status: "needs-reconnect-choice", cloud: "exists", situation: "never-linked", localRecords: expect.any(Number), cloudRecords: 1 });
    expect(cloud.fills).toBe(1);
    expect(cloud.live("goals").map((g) => g.goal_type)).toEqual(["weekly-pyq"]); // the other device's write, alone
    expect(s.data).toEqual(before);
    expect(readMeta(s)).toBeNull();
    expect(s.data.has(SYNC_PENDING_SEED_KEY)).toBe(false);
  });

  it("two never-linked devices race to fill: exactly one succeeds; the other is refused and asked, never merged", async () => {
    const { cloud } = await emptyAccount();
    // The other device's fill commits first (for the same empty copy it also looked at).
    const seen = cloud.generation!;
    let winner: Promise<unknown> = Promise.resolve();
    cloud.beforeFill = () => { cloud.beforeFill = () => {}; winner = cloud.fill(seen, "other-device", { goals: [goalRow("weekly-pyq")] }); };
    const s = device();
    const r = await run(s, cloud, U1, FILL);
    expect(await winner).toMatchObject({ status: "filled" });
    expect(r).toMatchObject({ status: "needs-reconnect-choice", cloud: "exists", situation: "never-linked", cloudRecords: 1 });
    expect(cloud.fills).toBe(2);
    expect(cloud.seedId).toBe("other-device");
    expect(cloud.live("goals").map((g) => g.goal_type)).toEqual(["weekly-pyq"]); // only the winner's records
    expect(cloud.total()).toBe(1);
    expect(readMeta(s)).toBeNull();
  });

  it("the device still linked to the empty copy: after the fill its push is refused and it is ASKED, never merged", async () => {
    const { cloud, creator } = await emptyAccount();
    expect((await run(device(), cloud, U1, FILL)).status).toBe("ok");
    const total = cloud.total();
    creator.setItem("atlas:goals", JSON.stringify({ "weekly-pyq": T0 }));
    expect(await run(creator, cloud)).toMatchObject({ status: "needs-reconnect-choice", cloud: "exists", situation: "reconnect" });
    expect(cloud.total()).toBe(total);
    expect(cloud.live("goals").map((g) => g.goal_type)).toEqual(["daily-dpp"]);
  });

  it("a lost answer: the fill committed; after a reload the device recognises it by its seed id and links, without sending it again", async () => {
    const { cloud } = await emptyAccount();
    cloud.fillFailure = "commit-then-lose";
    const s = device();
    expect(await syncOnce({ storage: s, remote: cloud, userId: U1, enabled: true, now: () => T0, newSeedId: () => "fill-a", ...FILL })).toMatchObject({ status: "error", stage: "push" });
    expect(readMeta(s)).toBeNull();
    expect(readPendingSeed(s)).toMatchObject({ accountId: U1, seedId: "fill-a" });
    cloud.fillFailure = null;
    const total = cloud.total();
    expect(await run(s, cloud)).toMatchObject({ status: "ok", pushed: 0, changedLocal: 0 });
    expect(cloud.fills).toBe(1); // recognised, not re-sent
    expect(cloud.total()).toBe(total);
    expect(readMeta(s)?.cloudGeneration).toBe(cloud.generation);
    expect(s.data.has(SYNC_PENDING_SEED_KEY)).toBe(false);
  });

  it("refusals never link or report success: too large (client and database), not allowed, a fill that never arrived", async () => {
    // Over the client's own 1 MB measure: nothing sent.
    {
      const { cloud } = await emptyAccount();
      const s = new MemStorage({ "atlas:mistakes": Array.from({ length: 700 }, (_, i) => ({ id: randomUUID(), cls: "11", slug: "kinematics", chapterName: "Kinematics", resourceType: "dpp", questionId: String(i + 1), conceptTag: "x", difficulty: "easy", note: "न".repeat(600), createdAt: T0, resolvedAt: null })) });
      expect(await run(s, cloud, U1, FILL)).toEqual({ status: "payload-too-large" });
      expect(cloud.fills).toBe(0);
      expect(readMeta(s)).toBeNull();
    }
    for (const setup of [(c: MemCloud) => { c.limit = 100; }, (c: MemCloud) => { c.writesAllowed = false; }, (c: MemCloud) => { c.fillFailure = "fail"; }]) {
      const { cloud } = await emptyAccount();
      setup(cloud);
      const s = device();
      const before = new Map(s.data);
      const r = await run(s, cloud, U1, FILL);
      expect(r.status).not.toBe("ok");
      expect(cloud.total()).toBe(0);
      expect(readMeta(s)).toBeNull();
      expect(s.data.get("atlas:goals")).toBe(before.get("atlas:goals"));
    }
  });
});

describe("seeding (seed_cloud_copy): atomic, replay-safe, linked to the returned generation", () => {
  it("links with the NEW generation the database returned, so the next pass is an ordinary sync (no false reconnect)", async () => {
    const cloud = new MemCloud();
    const s = device();
    expect(cloud.generation).toBe("gen-1");
    await first(s, cloud);
    expect(cloud.generation).toBe("gen-seeded-1");
    expect(readMeta(s)?.cloudGeneration).toBe("gen-seeded-1");
    expect(await run(s, cloud)).toMatchObject({ status: "ok", pushed: 0, deletedRemote: 0, changedLocal: 0 });
    expect(cloud.pushes).toBe(0);
    expect(s.data.has(SYNC_PENDING_SEED_KEY)).toBe(false);
  });

  it("another device creates the copy first: D6-3 situation (seed-race); nothing from this device uploaded or changed", async () => {
    const cloud = new MemCloud();
    const s = device();
    const before = new Map(s.data);
    cloud.beforeSeed = () => {
      cloud.beforeSeed = () => {};
      // Device B's seed commits first.
      cloud.tables.set("goals", new Map([["weekly-pyq", { goal_type: "weekly-pyq", activated_at: new Date(T0).toISOString(), deleted_at: null }]]));
      cloud.seeded = true;
      cloud.seedId = "device-b-seed";
      cloud.generation = "gen-b";
    };
    expect(await first(s, cloud)).toEqual({ status: "needs-reconnect-choice", cloud: "exists", situation: "seed-race", localRecords: expect.any(Number) });
    expect(s.data).toEqual(before); // no sync record, no pending seed
    expect(cloud.live("goals").map((g) => g.goal_type)).toEqual(["weekly-pyq"]);
    expect(cloud.total()).toBe(1);
    // From then on: the ordinary choice for a copy that exists; never a merge.
    expect(await run(s, cloud)).toMatchObject({ status: "needs-reconnect-choice", cloud: "exists", situation: "never-linked" });
  });

  it("a device with no progress loses the race for an empty copy: it simply receives the other device's copy", async () => {
    const cloud = new MemCloud();
    const s = new MemStorage();
    cloud.beforeSeed = () => {
      cloud.beforeSeed = () => {};
      cloud.tables.set("goals", new Map([["weekly-pyq", { goal_type: "weekly-pyq", activated_at: new Date(T0).toISOString(), deleted_at: null }]]));
      cloud.seeded = true;
      cloud.seedId = "device-b-seed";
      cloud.generation = "gen-b";
    };
    expect(await run(s, cloud, U1, EMPTY_COPY)).toMatchObject({ status: "ok", pushed: 0 });
    expect(s.json("atlas:goals")).toEqual({ "weekly-pyq": T0 });
    expect(readMeta(s)?.cloudGeneration).toBe("gen-b");
  });

  it("D5a: a copy over 1 MB is refused before sending; nothing uploaded, recorded or changed", async () => {
    const big = Array.from({ length: 700 }, (_, i) => ({ id: randomUUID(), cls: "11", slug: "kinematics", chapterName: "Kinematics", resourceType: "dpp", questionId: String(i + 1), conceptTag: "x", difficulty: "easy", note: "न".repeat(600), createdAt: T0, resolvedAt: null }));
    const s = new MemStorage({ "atlas:mistakes": big });
    const before = new Map(s.data);
    const cloud = new MemCloud();
    expect(await first(s, cloud)).toEqual({ status: "payload-too-large" });
    expect(cloud.seeds).toBe(0); // never sent
    expect(cloud.seeded).toBe(false);
    expect(s.data).toEqual(before); // no sync record, no pending seed
  });

  it("D5a: the database's own refusal (payload-too-large) is handled the same way", async () => {
    const cloud = new MemCloud();
    cloud.limit = 100; // the database measures more than the client did
    const s = device();
    const before = new Map(s.data);
    expect(await first(s, cloud)).toEqual({ status: "payload-too-large" });
    expect(cloud.seeds).toBe(1);
    expect(cloud.total()).toBe(0);
    expect(s.data).toEqual(before);
  });

  it("a lost answer: the seed committed, the reply never came; after a reload the device recognises its seed and links, without sending it again", async () => {
    const cloud = new MemCloud();
    const s = device();
    cloud.seedFailure = "commit-then-lose";
    const r = await syncOnce({ storage: s, remote: cloud, userId: U1, enabled: true, now: () => T0, newSeedId: () => "seed-a", ...USE_THIS });
    expect(r).toMatchObject({ status: "error", stage: "push" });
    expect(readMeta(s)).toBeNull();
    expect(readPendingSeed(s)).toMatchObject({ accountId: U1, seedId: "seed-a", generation: "gen-1" });
    expect(cloud.seeded && cloud.seedId).toBe("seed-a");
    // Reload: a new page, the same browser storage, no answer given.
    cloud.seedFailure = null;
    const reloaded = new MemStorage();
    reloaded.data = new Map(s.data);
    const seeds = cloud.seeds;
    expect(await run(reloaded, cloud)).toMatchObject({ status: "ok", pushed: 0, deletedRemote: 0, changedLocal: 0 });
    expect(cloud.seeds).toBe(seeds); // recognised, not re-sent
    expect(readMeta(reloaded)?.cloudGeneration).toBe(cloud.generation);
    expect(reloaded.data.has(SYNC_PENDING_SEED_KEY)).toBe(false);
    expect(Object.keys(readMeta(reloaded)!.base["atlas:bookmarks"])).toHaveLength(1);
  });

  it("a seed that never reached the database: after a reload the record is discarded and the student is asked again (never re-sent unasked)", async () => {
    const cloud = new MemCloud();
    const s = device();
    cloud.seedFailure = "fail";
    expect(await first(s, cloud)).toMatchObject({ status: "error", stage: "push" });
    expect(readPendingSeed(s)).not.toBeNull();
    cloud.seedFailure = null;
    const seeds = cloud.seeds;
    expect(await run(s, cloud)).toMatchObject({ status: "needs-reconnect-choice", cloud: "empty", situation: "never-linked" });
    expect(cloud.seeds).toBe(seeds);
    expect(s.data.has(SYNC_PENDING_SEED_KEY)).toBe(false);
    expect(cloud.seeded).toBe(false);
  });

  it("a pending seed is never adopted for another copy or another account", async () => {
    const cloud = new MemCloud();
    await first(new MemStorage({ "atlas:goals": { "weekly-pyq": T0 } }), cloud); // the copy, seeded by another device
    for (const pending of [
      { version: 1 as const, accountId: U1, seedId: "not-this-copy", generation: "gen-1", base: {} },
      { version: 1 as const, accountId: U2, seedId: cloud.seedId!, generation: "gen-1", base: {} },
    ]) {
      const s = device();
      writePendingSeed(s, pending);
      expect(await run(s, cloud)).toMatchObject({ status: "needs-reconnect-choice", cloud: "exists", situation: "never-linked" });
      expect(readMeta(s)).toBeNull();
      expect(s.data.has(SYNC_PENDING_SEED_KEY)).toBe(false);
    }
  });

  it("the database refusing the seed for this student (not-allowed): nothing written, the pending seed removed", async () => {
    const cloud = new MemCloud();
    cloud.writesAllowed = false;
    const s = device();
    const before = new Map(s.data);
    expect(await first(s, cloud)).toEqual({ status: "not-allowed" });
    expect(s.data).toEqual(before);
    expect(cloud.total()).toBe(0);
  });

  it("the copy sent is the device's records as the adapters map them: no tombstones, only ticked checklist items", async () => {
    const cloud = new MemCloud();
    let sent: CloudCopy | null = null;
    const realSeed = cloud.seed.bind(cloud);
    cloud.seed = async (g, id, copy) => { sent = copy; return realSeed(g, id, copy); };
    await first(device(), cloud);
    const rows = Object.values(sent!).flat();
    expect(rows.some((r) => r?.deleted_at)).toBe(false);
    expect(sent!.checklist_items!.every((r) => r.done === true)).toBe(true);
    expect(Object.keys(sent!).sort()).toEqual(["bookmarks", "checklist_items", "goals", "mistakes", "revision_rounds", "streaks"]);
    expect(rows.some((r) => "user_id" in (r ?? {}))).toBe(false);
  });
});

describe("push refusals (push_cloud_rows) never advance this device's sync record", () => {
  /** A linked device with something to push in two tables. */
  async function linkedWithChanges() {
    const cloud = new MemCloud();
    const s = device();
    await first(s, cloud);
    s.setItem("atlas:goals", JSON.stringify({ "daily-dpp": T0, "weekly-pyq": T0 }));
    s.setItem("atlas:bookmarks", JSON.stringify([...s.json("atlas:bookmarks"), { id: "12:atoms:chapter", cls: "12", slug: "atoms", type: "chapter", chapterName: "Atoms", label: "Atoms", path: "/class-12/atoms", bookmarkedAt: T0 }]));
    return { cloud, s, before: new Map(s.data) };
  }

  it("the copy withdrawn between two pushes (generation-changed): stops, device and record unchanged, then asks (never merges)", async () => {
    const { cloud, s, before } = await linkedWithChanges();
    cloud.beforePush = (_t, n) => { if (n === 1) cloud.withdrawAll("gen-w"); }; // the first push lands, then the copy goes
    const r = await run(s, cloud);
    expect(r).toEqual({ status: "needs-reconnect-choice", cloud: "empty", situation: "reconnect", localRecords: expect.any(Number) });
    expect(s.data).toEqual(before); // sync record included: not advanced
    expect(cloud.total()).toBe(0);
  });

  it("a stale generation (another device re-seeded after a withdrawal): stops, then asks with the new copy", async () => {
    const { cloud, s, before } = await linkedWithChanges();
    cloud.beforePush = (_t, n) => {
      if (n !== 0) return;
      cloud.beforePush = () => {};
      cloud.withdrawAll("gen-w");
      cloud.tables.set("goals", new Map([["weekly-revision", { goal_type: "weekly-revision", activated_at: new Date(T0).toISOString(), deleted_at: null }]]));
      cloud.seeded = true;
      cloud.seedId = "other";
      cloud.generation = "gen-other";
    };
    expect(await run(s, cloud)).toMatchObject({ status: "needs-reconnect-choice", cloud: "exists", situation: "reconnect", cloudRecords: 1 });
    expect(s.data).toEqual(before);
    expect(cloud.live("goals").map((g) => g.goal_type)).toEqual(["weekly-revision"]);
  });

  it("not-allowed (the switch turned off mid-sync) and payload-too-large: refused, record unchanged", async () => {
    for (const refuse of [(c: MemCloud) => { c.writesAllowed = false; }, (c: MemCloud) => { c.limit = 10; }]) {
      const { cloud, s, before } = await linkedWithChanges();
      refuse(cloud);
      const r = await run(s, cloud);
      expect(["not-allowed", "error"]).toContain(r.status);
      expect(s.data).toEqual(before);
    }
  });

  it("a refusal is never success: an implementation answering only refusals leaves the record exactly as it was", async () => {
    const { cloud, s, before } = await linkedWithChanges();
    const refusing: RemoteStore = { ...bind(cloud), push: async () => ({ status: "not-seeded" }) };
    const r = await run(s, refusing);
    expect(r.status).not.toBe("ok");
    expect(s.data).toEqual(before);
  });
});

/** A RemoteStore object with the cloud's methods bound (to replace one of them). */
const bind = (c: MemCloud): RemoteStore => ({ syncAllowed: c.syncAllowed.bind(c), cloudState: c.cloudState.bind(c), pull: c.pull.bind(c), push: c.push.bind(c), seed: c.seed.bind(c), fill: c.fill.bind(c) });

describe("a cloud copy deleted outright (withdrawal, then re-consent): owner review B1", () => {
  const SYNCED = ["atlas:bookmarks", "atlas:checklist", "atlas:revision", "atlas:mistakes", "atlas:goals", "atlas:study-streak"];
  /** Device B synced earlier, so its base lists every record; then the student withdrew on device A. */
  async function staleDeviceB() {
    const cloud = new MemCloud();
    const b = device();
    expect((await first(b, cloud)).status).toBe("ok");
    expect(Object.keys(readMeta(b)!.base["atlas:bookmarks"])).toHaveLength(1);
    const before = new Map(b.data);
    cloud.withdrawAll("gen-2"); // withdraw_cloud_copies(): rows gone, no tombstones, new generation, no seed
    return { cloud, b, before };
  }

  // ── Owner decision O-7 (2026-11-30): no automatic merge after a deleted copy; the student chooses. ──
  /** After a withdrawal, device A (never linked here) makes the new cloud copy: one goal. */
  async function newCopyFromA(cloud: MemCloud) {
    const a = new MemStorage({ "atlas:goals": { "weekly-pyq": T0 + day } });
    expect((await first(a, cloud)).status).toBe("ok");
    return a;
  }
  const untouched = (b: MemStorage, before: Map<string, string>) => expect(b.data).toEqual(before);

  it("first device back (cloud empty): asks, writes nothing anywhere; an answer for another situation never uploads", async () => {
    const { cloud, b, before } = await staleDeviceB();
    for (const extra of [{}, EMPTY_COPY]) {
      const r = await syncOnce({ storage: b, remote: cloud, userId: U1, enabled: true, now: () => T0, ...extra });
      expect(r).toEqual({ status: "needs-reconnect-choice", cloud: "empty", situation: "reconnect", localRecords: expect.any(Number) });
      untouched(b, before);
      expect(cloud.seeds).toBe(1); // only device B's first sync, before the withdrawal
      expect(cloud.pushes).toBe(0);
      expect(cloud.tables.size).toBe(0);
    }
  });

  it("first device, 'Use this device's progress as the new cloud copy': uploads it as-is; local stores byte-identical", async () => {
    const { cloud, b, before } = await staleDeviceB();
    const r = await run(b, cloud, U1, USE_THIS);
    expect(r).toMatchObject({ status: "ok", deletedRemote: 0, changedLocal: 0, conflicts: 0 });
    for (const k of SYNCED) expect(b.data.get(k), k).toBe(before.get(k));
    expect(cloud.live("bookmarks")).toHaveLength(1);
    expect(cloud.live("checklist_items")).toHaveLength(2);
    expect(cloud.live("revision_rounds")).toHaveLength(2);
    expect(cloud.live("mistakes")).toHaveLength(1);
    expect(cloud.live("goals")).toHaveLength(1);
    expect(cloud.live("streaks")).toHaveLength(1);
    expect(readMeta(b)?.cloudGeneration).toBe(cloud.generation);
    expect(cloud.generation).not.toBe("gen-2"); // the seed replaced it
  });

  it("first device, 'Keep cloud sync off on this device': nothing is called, and every later pass asks again (no merge, ever)", async () => {
    const { cloud, b, before } = await staleDeviceB();
    expect((await run(b, cloud)).status).toBe("needs-reconnect-choice"); // the student chose "keep": nothing more is called
    await newCopyFromA(cloud); // later, another device makes a new copy
    for (let i = 0; i < 2; i++) expect(await run(b, cloud)).toMatchObject({ status: "needs-reconnect-choice", cloud: "exists", situation: "reconnect" });
    untouched(b, before);
    expect(cloud.live("goals").map((g) => g.goal_type)).toEqual(["weekly-pyq"]); // nothing of B's was uploaded
  });

  it("'use this device' only into an account with no copy: another device creating one first means asking again (D6-3), nothing uploaded", async () => {
    const { cloud, b, before } = await staleDeviceB();
    cloud.beforeSeed = () => { // after B decided to upload, another device's seed commits first
      cloud.beforeSeed = () => {};
      cloud.tables.set("goals", new Map([["weekly-pyq", { goal_type: "weekly-pyq", activated_at: new Date(T0).toISOString(), deleted_at: null }]]));
      cloud.seeded = true;
      cloud.seedId = "a";
      cloud.generation = "gen-a";
    };
    expect(await run(b, cloud, U1, USE_THIS)).toEqual({ status: "needs-reconnect-choice", cloud: "exists", situation: "seed-race", localRecords: expect.any(Number) });
    expect(cloud.total()).toBe(1);
    untouched(b, before);
  });

  it("an answer that no longer fits is never acted on: 'use this device' with a copy present, 'use the cloud copy' with none", async () => {
    const { cloud, b, before } = await staleDeviceB();
    expect(await run(b, cloud, U1, useCloud(b))).toMatchObject({ status: "needs-reconnect-choice", cloud: "empty" }); // never empties the device
    untouched(b, before);
    await newCopyFromA(cloud);
    const seeds = cloud.seeds;
    expect(await run(b, cloud, U1, USE_THIS)).toMatchObject({ status: "needs-reconnect-choice", cloud: "exists" });
    expect(cloud.seeds).toBe(seeds);
    expect(cloud.pushes).toBe(0);
    untouched(b, before);
  });

  it("second device (a new copy exists): asks with both counts; nothing merged, nothing written", async () => {
    const { cloud, b, before } = await staleDeviceB();
    await newCopyFromA(cloud);
    const r = await syncOnce({ storage: b, remote: cloud, userId: U1, enabled: true });
    expect(r).toEqual({ status: "needs-reconnect-choice", cloud: "exists", situation: "reconnect", localRecords: expect.any(Number), cloudRecords: 1 });
    expect(cloud.pushes).toBe(0);
    untouched(b, before);
  });

  it("second device, 'Replace this device's local progress with the cloud copy': the device holds exactly the cloud copy; nothing is pushed; local-only data untouched", async () => {
    const { cloud, b, before } = await staleDeviceB();
    await newCopyFromA(cloud);
    const r = await run(b, cloud, U1, useCloud(b));
    expect(r).toMatchObject({ status: "ok", pushed: 0, deletedRemote: 0 });
    expect(cloud.pushes).toBe(0);
    for (const a of ADAPTERS) {
      const cloudLive = new Map(cloud.live(a.table).map((row) => [a.rowKey(row), a.fromRow(row)]));
      const onDevice = (a as (typeof ADAPTERS)[number]).read(b.data.get(a.key) ?? null) as Map<string, unknown>;
      expect([...onDevice.keys()].sort(), a.key).toEqual([...cloudLive.keys()].sort());
    }
    expect(b.data.get("atlas:study-streak")).toBe("null"); // none in the copy: the app's own empty streak
    expect(b.json("atlas:goals")).toEqual({ "weekly-pyq": T0 + day });
    // Entries the cloud can't hold stay on the device (here: the old-browser mistake id), as on every sync.
    expect(b.json("atlas:mistakes").map((m: { id: string }) => m.id)).toEqual(["1763000000000-k3j2h"]);
    for (const k of ["atlas:activity-log", "atlas:recent-searches", "atlas:reading-progress"]) expect(b.data.get(k), k).toBe(before.get(k));
    expect(readMeta(b)?.cloudGeneration).toBe(cloud.generation);
    // From now on an ordinary sync: nothing stale goes up, nothing changes.
    expect(await run(b, cloud)).toMatchObject({ status: "ok", pushed: 0, deletedRemote: 0, changedLocal: 0 });
    expect(cloud.pushes).toBe(0);
  });

  it("'replace' never overwrites progress the backup doesn't hold: a snapshot that differs, or a store changed after it, replaces nothing", async () => {
    const { cloud, b, before } = await staleDeviceB();
    await newCopyFromA(cloud);
    const stale = useCloud(b);
    b.setItem("atlas:goals", JSON.stringify({ "daily-dpp": T0, "new-after-backup": T0 + 2 * day })); // changed after the backup
    const changed = new Map(b.data);
    expect(await run(b, cloud, U1, stale)).toEqual({ status: "local-changed" });
    expect(b.data).toEqual(changed);
    // A snapshot without every synced store is not a backup of them either.
    const partial = { reconnect: { choice: "use-cloud-copy" as const, localSnapshot: { "atlas:goals": b.data.get("atlas:goals") ?? null } } };
    expect(await run(b, cloud, U1, partial)).toEqual({ status: "local-changed" });
    expect(b.data).toEqual(changed);
    expect(before.get("atlas:goals")).not.toBe(changed.get("atlas:goals"));
  });

  it("no stale record comes back: a bookmark deleted on another device before the withdrawal is never re-uploaded by an old device", async () => {
    const { cloud, b } = await staleDeviceB(); // B still holds the bookmark
    await newCopyFromA(cloud); // the new copy, without it
    // "Keep this device's local progress and remain unlinked", then repeated syncs, with any answer that doesn't fit:
    for (const extra of [{}, USE_THIS, EMPTY_COPY]) expect((await run(b, cloud, U1, extra)).status).toBe("needs-reconnect-choice");
    expect(cloud.live("bookmarks")).toHaveLength(0);
    // "Replace…": the bookmark leaves this device (it is in the backup), and is never uploaded.
    await run(b, cloud, U1, useCloud(b));
    expect(b.json("atlas:bookmarks")).toEqual([]);
    await run(b, cloud);
    expect(cloud.live("bookmarks")).toHaveLength(0);
  });

  it("the device that withdrew (forgetCloudCopy): keeps its account link, so it reconnects by choice, never by linking afresh", async () => {
    const { cloud, b, before } = await staleDeviceB();
    forgetCloudCopy(b);
    expect(readMeta(b)).toEqual({ version: 1, accountId: U1, lastSyncedAt: T0, base: {} });
    for (const k of SYNCED) expect(b.data.get(k), k).toBe(before.get(k));
    expect(await run(b, cloud)).toMatchObject({ status: "needs-reconnect-choice", cloud: "empty", situation: "reconnect" });
    await newCopyFromA(cloud);
    expect(await run(b, cloud)).toMatchObject({ status: "needs-reconnect-choice", cloud: "exists", situation: "reconnect" });
    expect(cloud.live("goals")).toHaveLength(1);
    // Never synced on this device: nothing to forget.
    const fresh = new MemStorage();
    forgetCloudCopy(fresh);
    expect(fresh.data.size).toBe(0);
  });

  it("a device with nothing to lose (no local progress) simply receives the new copy", async () => {
    const { cloud } = await staleDeviceB();
    await newCopyFromA(cloud);
    const empty = new MemStorage({ [SYNC_META_KEY]: JSON.stringify({ version: 1, accountId: U1, lastSyncedAt: T0, cloudGeneration: "gen-1", base: {} }) });
    expect(await run(empty, cloud)).toMatchObject({ status: "ok", pushed: 0 });
    expect(empty.json("atlas:goals")).toEqual({ "weekly-pyq": T0 + day });
  });

  it("a sync record written before generations existed is treated as another generation (asks, no merge)", async () => {
    const { cloud, b, before } = await staleDeviceB();
    const meta = readMeta(b)!;
    delete meta.cloudGeneration;
    b.setItem(SYNC_META_KEY, JSON.stringify(meta));
    const withMeta = new Map(b.data);
    expect((await run(b, cloud)).status).toBe("needs-reconnect-choice");
    expect(b.data).toEqual(withMeta);
    expect((await run(b, cloud, U1, USE_THIS)).status).toBe("ok");
    for (const k of SYNCED) expect(b.data.get(k), k).toBe(before.get(k));
  });

  it("a withdrawal committing DURING the pull: the pass stops and writes nothing anywhere", async () => {
    const cloud = new MemCloud();
    const b = device();
    await first(b, cloud);
    const before = new Map(b.data);
    const pushes = cloud.pushes;
    cloud.afterPull = (t) => { if (t === "checklist_items") cloud.withdrawAll("gen-3"); };
    const r = await run(b, cloud);
    // Stopped either by the generation re-check or, where present, by the missing-records check (M1).
    expect(["error", "cloud-incomplete"]).toContain(r.status);
    expect(b.data).toEqual(before);
    expect(cloud.pushes).toBe(pushes);
  });

  it("a withdrawal committing right AFTER the last pull: the generation re-check stops the pass", async () => {
    const cloud = new MemCloud();
    const b = device();
    await first(b, cloud);
    b.setItem("atlas:goals", JSON.stringify({ "daily-dpp": T0, "weekly-pyq": T0 })); // something to push
    const before = new Map(b.data);
    const pushes = cloud.pushes;
    cloud.afterPull = (t) => { if (t === "streaks") cloud.withdrawAll("gen-4"); }; // every pull saw the old copy
    const r = await run(b, cloud);
    expect(r).toEqual({ status: "error", stage: "pull", message: "the cloud copy changed during this sync" });
    expect(b.data).toEqual(before);
    expect(cloud.pushes).toBe(pushes);
  });

  it("no profile (no generation): an error, nothing read into the device or written", async () => {
    const cloud = new MemCloud();
    cloud.generation = null;
    const b = device();
    const before = new Map(b.data);
    expect((await run(b, cloud, U1, USE_THIS)).status).toBe("error");
    expect(b.data).toEqual(before);
    expect(cloud.tables.size).toBe(0);
    expect(cloud.seeds).toBe(0);
  });
});

describe("offline, failures and retries", () => {
  it("a pull failure changes nothing on the device", async () => {
    const cloud = new MemCloud();
    const s = device();
    await first(s, cloud);
    const before = new Map(s.data);
    cloud.failPull = true;
    expect(await run(s, cloud)).toMatchObject({ status: "error", stage: "pull" });
    expect(s.data).toEqual(before);
  });

  it("an interrupted upload leaves the device untouched and the retry converges without duplicates", async () => {
    const cloud = new MemCloud();
    const s = device();
    await first(s, cloud);
    s.setItem("atlas:goals", JSON.stringify({ "daily-dpp": T0, "weekly-pyq": T0 }));
    s.setItem("atlas:bookmarks", JSON.stringify([...s.json("atlas:bookmarks"), { id: "12:atoms:chapter", cls: "12", slug: "atoms", type: "chapter", chapterName: "Atoms", label: "Atoms", path: "/class-12/atoms", bookmarkedAt: T0 }]));
    const m = s.json("atlas:mistakes");
    s.setItem("atlas:mistakes", JSON.stringify([{ ...m[0], resolvedAt: T0 + day }, m[1]]));
    const before = new Map(s.data);
    cloud.failPushAfter = 1; // the second upload fails
    expect(await run(s, cloud)).toMatchObject({ status: "error", stage: "push" });
    expect(s.data).toEqual(before); // the sync record wasn't advanced either
    cloud.failPushAfter = Infinity;
    expect((await run(s, cloud)).status).toBe("ok");
    expect((await run(s, cloud)) as object).toMatchObject({ pushed: 0, changedLocal: 0 });
    expect(cloud.live("bookmarks")).toHaveLength(2);
    expect(cloud.live("goals")).toHaveLength(2);
    expect(cloud.live("mistakes")).toHaveLength(1);
  });
});

describe("question identity", () => {
  it("namespaces legacy positions so a rebuilt question can never inherit an old mistake", () => {
    const legacy = toQuestionRef({ questionId: "17", resourceType: "pyq", cls: "12", slug: "atoms" });
    expect(legacy).toBe("legacy:pyq:12/atoms#17");
    expect(fromQuestionRef(legacy)).toBe("17");
    expect(toQuestionRef({ questionId: "pyq-neet-2024-x1-q17", resourceType: "pyq", cls: "12", slug: "atoms" })).toBe("pyq-neet-2024-x1-q17");
    expect(legacy).not.toBe("pyq-neet-2024-x1-q17");
    expect(toQuestionRef({ questionId: "../17", resourceType: "pyq", cls: "12", slug: "atoms" })).toBeNull();
    expect(toQuestionRef({ questionId: undefined, resourceType: "dpp", cls: "11", slug: "kinematics" })).toBeNull();
  });

  it("every cloud question_ref the adapter produces matches the database CHECK constraint", () => {
    const sql = readFileSync(path.resolve(__dirname, "..", "..", "..", "supabase", "migrations", readdirSync(path.resolve(__dirname, "..", "..", "..", "supabase", "migrations"))[0]), "utf8");
    const pattern = /question_ref ~ '(\^[^']+\$)'/.exec(sql)![1];
    const re = new RegExp(pattern);
    for (const q of ["17", "0", "99999", "q-c11-units-0001", "pyq-neet-2024-x1-q12"]) {
      const ref = toQuestionRef({ questionId: q, resourceType: "pyq", cls: "12", slug: "atoms" });
      expect(ref && re.test(ref), `${q} → ${ref}`).toBe(true);
    }
    const row = mistakesAdapter.toRow({ id: M2, cls: "11", slug: "kinematics", chapterName: "K", resourceType: "dpp", questionId: "3", conceptTag: "c", difficulty: "easy", note: "", createdAt: T0, resolvedAt: null });
    expect(re.test(String(row.question_ref))).toBe(true);
  });
});

describe("merge core", () => {
  it("fingerprints are order-independent and change with content", () => {
    expect(stableStringify({ b: 1, a: [2, { d: 1, c: 0 }] })).toBe('{"a":[2,{"c":0,"d":1}],"b":1}');
    expect(fingerprint({ a: 1, b: 2 })).toBe(fingerprint({ b: 2, a: 1 }));
    expect(fingerprint({ a: 1 })).not.toBe(fingerprint({ a: 2 }));
  });

  it("covers every base/local/remote combination deterministically", () => {
    const f = (v: number) => fingerprint(v);
    const out = threeWayMerge<number>({
      base: new Map([["same", f(1)], ["localEdit", f(1)], ["remoteEdit", f(1)], ["localDel", f(1)], ["remoteDel", f(1)], ["bothDel", f(1)], ["editVsDel", f(1)]]),
      local: new Map([["same", 1], ["localEdit", 2], ["remoteEdit", 1], ["remoteDel", 1], ["editVsDel", 5], ["newLocal", 7], ["firstBoth", 3]]),
      remote: new Map([["same", 1], ["localEdit", 1], ["remoteEdit", 9], ["localDel", 1], ["newRemote", 8], ["firstBoth", 4]]),
      remoteDeleted: new Set(["remoteDel", "bothDel", "editVsDel"]),
      combine: (l, r) => Math.max(l, r),
    });
    expect(Object.fromEntries(out.merged)).toEqual({ same: 1, localEdit: 2, remoteEdit: 9, editVsDel: 5, newLocal: 7, newRemote: 8, firstBoth: 4 });
    // firstBoth merges to 4, which the cloud already holds, so it is not pushed.
    expect([...out.push.keys()].sort()).toEqual(["editVsDel", "localEdit", "newLocal"]);
    expect([...out.deleteRemote]).toEqual(["localDel"]);
    expect([...out.changedLocal].sort()).toEqual(["firstBoth", "newRemote", "remoteDel", "remoteEdit"].sort());
    expect(out.conflicts).toEqual(["firstBoth"]);
  });
});

// ─────────────────────────────────────────────────────────────────
// M1 (PR #25 review): an account that synced while verified, and then reads
// as unverified. The verified-email SELECT policy hides its cloud rows, and
// that absence must never be read as "deleted in the cloud".
// ─────────────────────────────────────────────────────────────────
describe("M1: an account that becomes unverified after syncing keeps its device progress", () => {
  const STUDY_KEYS = ["atlas:bookmarks", "atlas:checklist", "atlas:revision", "atlas:mistakes", "atlas:goals", "atlas:study-streak"];
  const snapshot = (s: MemStorage) => new Map(s.data);
  /** A device that has synced once while the account was verified (base recorded), and a cloud holding its rows. */
  async function syncedWhileVerified() {
    const s = device();
    const cloud = new MemCloud();
    expect((await first(s, cloud)).status).toBe("ok");
    expect(Object.keys(readMeta(s)!.base["atlas:bookmarks"] ?? {})).toHaveLength(1); // the base remembers the synced bookmark
    return { s, cloud };
  }
  const expectStudyDataIntact = (s: MemStorage) => {
    expect(s.json("atlas:bookmarks")).toHaveLength(1);
    expect(s.json("atlas:bookmarks")[0].id).toBe("11:kinematics:chapter");
    expect(s.json("atlas:mistakes").map((m: { id: string }) => m.id)).toEqual([M1, "1763000000000-k3j2h"]);
    expect(s.json("atlas:goals")).toEqual({ "daily-dpp": T0 });
    expect(s.json("atlas:checklist")).toEqual({ "11:kinematics": { notes: true, dpp: false }, "12:atoms": { formulaSheet: true } });
    expect(s.json("atlas:revision")["11:kinematics"]).toHaveLength(2);
    expect(s.json("atlas:study-streak")).toEqual({ current: 3, longest: 7, lastActiveDate: "2026-11-03" });
  };

  it("the exact M1 scenario: sync_allowed() is false and the rows are hidden → refused before any read; nothing changes", async () => {
    const { s, cloud } = await syncedWhileVerified();
    const before = snapshot(s);
    const pullsBefore = cloud.pulls;
    cloud.allowed = async () => false; // email no longer verified: sync_allowed() answers false
    cloud.hidden = true; //               and the SELECT policy hides the rows
    expect(await run(s, cloud)).toEqual({ status: "not-allowed" });
    expect(cloud.pulls).toBe(pullsBefore); // nothing was even read
    expect(s.data).toEqual(before); //       every key byte-identical, sync meta included
    expectStudyDataIntact(s);
  });

  it("defence in depth: even if the gate wrongly said yes, hidden rows are never read as deletions (bookmarks, mistakes, goals, checklist ticks kept)", async () => {
    const { s, cloud } = await syncedWhileVerified();
    const before = snapshot(s);
    cloud.hidden = true; // allowed() still answers true
    const r = await run(s, cloud);
    expect(r.status).toBe("cloud-incomplete");
    expect(s.data).toEqual(before);
    expectStudyDataIntact(s);
    // Before the fix this pass returned "ok" and deleted 8 local records (the bookmark, the synced
    // mistake, the goal, both checklist ticks and more). Assert the absence of every deletion explicitly:
    for (const k of STUDY_KEYS) expect(s.data.get(k), k).toBe(before.get(k));
  });

  it("a partial answer (one previously synced row missing, e.g. a truncated response) is refused too; nothing is pushed or changed", async () => {
    const { s, cloud } = await syncedWhileVerified();
    cloud.tables.get("mistakes")!.clear(); // a synced mistake vanished from the answer without a tombstone
    const before = snapshot(s);
    const pushes = cloud.pushes;
    expect(await run(s, cloud)).toMatchObject({ status: "cloud-incomplete", table: "mistakes", missing: 1 });
    expect(cloud.pushes).toBe(pushes);
    expect(s.data).toEqual(before);
    expectStudyDataIntact(s);
  });

  it("only an explicit true lets a sync run: errors, null, undefined, 'true' and 1 all refuse before any read", async () => {
    for (const answer of [async () => { throw new Error("rpc failed"); }, async () => null, async () => undefined, async () => "true", async () => 1, async () => ({ ok: true })]) {
      const s = device();
      const cloud = new MemCloud();
      cloud.allowed = answer;
      const before = snapshot(s);
      expect(await run(s, cloud, U1, USE_THIS)).toEqual({ status: "not-allowed" });
      expect(cloud.pulls).toBe(0);
      expect(cloud.seeds).toBe(0);
      expect(cloud.tables.size).toBe(0);
      expect(s.data).toEqual(before);
    }
  });

  it("an unverified account that never synced: refused, and no choice is asked for", async () => {
    const s = device();
    const cloud = new MemCloud();
    cloud.allowed = async () => false;
    expect(await syncOnce({ storage: s, remote: cloud, userId: U1, enabled: true })).toEqual({ status: "not-allowed" });
    expect(s.data.has(SYNC_META_KEY)).toBe(false);
  });

  it("once the address is verified again, sync resumes with nothing lost on either side", async () => {
    const { s, cloud } = await syncedWhileVerified();
    cloud.allowed = async () => false;
    cloud.hidden = true;
    expect((await run(s, cloud)).status).toBe("not-allowed");
    cloud.allowed = async () => true;
    cloud.hidden = false;
    expect(await run(s, cloud)).toMatchObject({ status: "ok", pushed: 0, deletedRemote: 0, changedLocal: 0 });
    expectStudyDataIntact(s);
    expect(cloud.live("bookmarks")).toHaveLength(1);
  });

  it("real deletions still propagate: a tombstone (not an absence) removes the record on the other device", async () => {
    const { s: d1, cloud } = await syncedWhileVerified();
    const d2 = new MemStorage();
    expect((await run(d2, cloud)).status).toBe("ok");
    d1.setItem("atlas:bookmarks", "[]");
    expect((await run(d1, cloud)).status).toBe("ok"); // pushes a tombstone
    expect((await run(d2, cloud)).status).toBe("ok");
    expect(d2.json("atlas:bookmarks")).toEqual([]);
  });
});

// ─────────────────────────────────────────────────────────────────
// supabaseRemote against a fake Supabase client: every write goes through the
// two functions, every answer is checked, and only 40P01 is retried.
// ─────────────────────────────────────────────────────────────────
type Call = { fn: string; args: Record<string, unknown> | undefined };
function fakeClient(answer: (fn: string, args: Record<string, unknown> | undefined, n: number) => { data?: unknown; error?: unknown } | Error, profile: unknown = null) {
  const calls: Call[] = [];
  const client = {
    rpc: async (fn: string, args?: Record<string, unknown>) => {
      calls.push({ fn, args });
      const r = answer(fn, args, calls.length);
      if (r instanceof Error) throw r;
      return { data: r.data ?? null, error: r.error ?? null };
    },
    from: (table: string) => ({
      select: (cols: string) => ({
        eq: (col: string, v: unknown) => {
          calls.push({ fn: `select ${table}`, args: { cols, col, v } });
          const res = { data: table === "profiles" ? profile : [], error: null };
          return { maybeSingle: async () => res, then: (ok: (x: unknown) => unknown) => Promise.resolve(res).then(ok) };
        },
      }),
      insert: () => { throw new Error("no direct cloud write"); },
      upsert: () => { throw new Error("no direct cloud write"); },
      update: () => { throw new Error("no direct cloud write"); },
    }),
  };
  return { client: client as unknown as Parameters<typeof supabaseRemote>[0], calls };
}
const noWait = { sleep: async () => {} };

describe("supabaseRemote.syncAllowed", () => {
  const fake = (result: { data?: unknown; error?: unknown } | Error) =>
    ({ rpc: async (fn: string) => { expect(fn).toBe("sync_allowed"); if (result instanceof Error) throw result; return result; } }) as unknown as Parameters<typeof supabaseRemote>[0];
  it("is true only for an explicit boolean true without an error", async () => {
    expect(await supabaseRemote(fake({ data: true, error: null }), U1).syncAllowed()).toBe(true);
    for (const r of [{ data: false, error: null }, { data: null, error: null }, { data: "true", error: null }, { data: true, error: { message: "denied" } }, { data: 1, error: null }])
      expect(await supabaseRemote(fake(r), U1).syncAllowed(), JSON.stringify(r)).toBe(false);
  });
  it("a thrown network error rejects, and the engine treats that as not allowed", async () => {
    const remote = supabaseRemote(fake(new Error("offline")), U1);
    await expect(remote.syncAllowed()).rejects.toThrow("offline");
    const s = device();
    expect(await syncOnce({ storage: s, remote, userId: U1, enabled: true, ...USE_THIS })).toEqual({ status: "not-allowed" });
  });
});

describe("supabaseRemote: function-only writes, every answer checked", () => {
  const goal = (g: string, extra: object = {}) => ({ goal_type: g, activated_at: new Date(T0).toISOString(), deleted_at: null, ...extra });

  it("cloudState reads the generation, the seed state and the seed id together", async () => {
    const { client, calls } = fakeClient(() => ({}), { cloud_generation: "g1", cloud_seeded_at: "2026-12-04T00:00:00Z", cloud_seed_id: "s1" });
    expect(await supabaseRemote(client, U1).cloudState()).toEqual({ generation: "g1", seeded: true, seedId: "s1" });
    expect(calls[0]).toEqual({ fn: "select profiles", args: { cols: "cloud_generation, cloud_seeded_at, cloud_seed_id", col: "user_id", v: U1 } });
    for (const [p, want] of [[null, null], [{ cloud_generation: "g2", cloud_seeded_at: null, cloud_seed_id: null }, { generation: "g2", seeded: false, seedId: null }], [{ cloud_generation: "" }, null]] as const)
      expect(await supabaseRemote(fakeClient(() => ({}), p).client, U1).cloudState()).toEqual(want);
  });

  it("push calls push_cloud_rows with the generation, no user id, rows in key order", async () => {
    const { client, calls } = fakeClient(() => ({ data: { status: "pushed", written: 2 } }));
    const out = await supabaseRemote(client, U1).push("goals", [goal("z", { user_id: "spoofed" }), goal("a")], "gen-7");
    expect(out).toEqual({ status: "pushed", written: 2 });
    expect(calls).toHaveLength(1);
    expect(calls[0].fn).toBe("push_cloud_rows");
    expect(calls[0].args!.expected_generation).toBe("gen-7");
    expect(calls[0].args!.cloud_table).toBe("goals");
    const rows = calls[0].args!.cloud_rows as Row[];
    expect(rows.map((r) => r.goal_type)).toEqual(["a", "z"]);
    expect(rows.some((r) => "user_id" in r)).toBe(false);
  });

  it("splits large pushes into byte-bounded chunks (each under the budget) and sums what was written", async () => {
    const { client, calls } = fakeClient((_f, args) => ({ data: { status: "pushed", written: (args!.cloud_rows as unknown[]).length } }));
    const rows = Array.from({ length: 450 }, (_, i) => goal(`g-${String(i).padStart(3, "0")}`));
    expect(await supabaseRemote(client, U1).push("goals", rows, "g")).toEqual({ status: "pushed", written: 450 });
    expect(calls.length).toBe(3);
    for (const c of calls) expect(jsonbTextBytes(c.args!.cloud_rows)).toBeLessThan(SERVER_PAYLOAD_LIMIT);
  });

  it("a refusal is never success: it is returned, and no later chunk is sent", async () => {
    for (const status of ["not-allowed", "not-seeded", "generation-changed", "payload-too-large", "no-profile"]) {
      const { client, calls } = fakeClient(() => ({ data: { status }, error: null }));
      const rows = Array.from({ length: 450 }, (_, i) => goal(`g-${i}`));
      expect(await supabaseRemote(client, U1).push("goals", rows, "g"), status).toEqual({ status });
      expect(calls, status).toHaveLength(1);
    }
  });

  it("an unrecognised answer, a missing answer, or a database error is an error (never success)", async () => {
    for (const r of [{ data: { status: "ok" } }, { data: null }, { data: true }, { error: { code: "23514", message: "check" } }]) {
      const { client } = fakeClient(() => r);
      await expect(supabaseRemote(client, U1, noWait).push("goals", [goal("a")], "g"), JSON.stringify(r)).rejects.toThrow(/push goals/);
    }
  });

  it("errors name the operation and SQLSTATE, never row contents", async () => {
    const { client } = fakeClient(() => ({ error: { code: "23514", message: "violates check constraint" } }));
    await expect(supabaseRemote(client, U1).push("goals", [goal("SECRET-GOAL")], "g")).rejects.toThrow(/^push goals: 23514/);
    await supabaseRemote(client, U1).push("goals", [goal("SECRET-GOAL")], "g").catch((e: Error) => expect(e.message).not.toContain("SECRET"));
  });

  it("retries a deadlocked call (40P01), and nothing else", async () => {
    const dead = fakeClient((_f, _a, n) => (n < 3 ? { error: { code: "40P01", message: "deadlock detected" } } : { data: { status: "pushed", written: 1 } }));
    expect(await supabaseRemote(dead.client, U1, noWait).push("goals", [goal("a")], "g")).toEqual({ status: "pushed", written: 1 });
    expect(dead.calls).toHaveLength(3);
    const other = fakeClient(() => ({ error: { code: "40001", message: "serialization" } }));
    await expect(supabaseRemote(other.client, U1, noWait).push("goals", [goal("a")], "g")).rejects.toThrow(/40001/);
    expect(other.calls).toHaveLength(1);
    const always = fakeClient(() => ({ error: { code: "40P01" } }));
    await expect(supabaseRemote(always.client, U1, noWait).push("goals", [goal("a")], "g")).rejects.toThrow(/40P01/);
    expect(always.calls).toHaveLength(4); // bounded
  });

  it("a row too large to send on its own: refused, nothing sent", async () => {
    const { client, calls } = fakeClient(() => ({ data: { status: "pushed", written: 1 } }));
    expect(await supabaseRemote(client, U1).push("mistakes", [{ id: M1, note: "x".repeat(1_000_000) }], "g")).toEqual({ status: "payload-too-large" });
    expect(calls).toHaveLength(0);
  });

  it("seed calls seed_cloud_copy once with the seed id and the whole copy, and returns the NEW generation", async () => {
    const { client, calls } = fakeClient(() => ({ data: { status: "seeded", generation: "g-new", inserted: {} } }));
    const out = await supabaseRemote(client, U1).seed("g-old", "seed-1", { goals: [goal("b", { user_id: "x" }), goal("a")] });
    expect(out).toEqual({ status: "seeded", generation: "g-new", replayed: false });
    expect(calls).toHaveLength(1);
    expect(calls[0].fn).toBe("seed_cloud_copy");
    expect(calls[0].args!.expected_generation).toBe("g-old");
    expect(calls[0].args!.seed_id).toBe("seed-1");
    const copy = calls[0].args!.cloud_copy as CloudCopy;
    expect(copy.goals!.map((r) => r.goal_type)).toEqual(["a", "b"]);
    expect(copy.goals!.some((r) => "user_id" in r)).toBe(false);
    const replay = fakeClient(() => ({ data: { status: "seeded", generation: "g-new", replayed: true } }));
    expect(await supabaseRemote(replay.client, U1).seed("g-old", "seed-1", {})).toEqual({ status: "seeded", generation: "g-new", replayed: true });
  });

  it("seed: refusals are returned; a seeded answer without a generation, or anything unrecognised, is an error", async () => {
    for (const status of ["already-exists", "not-empty", "generation-changed", "payload-too-large", "not-allowed", "no-profile"])
      expect(await supabaseRemote(fakeClient(() => ({ data: { status } })).client, U1).seed("g", "s", {}), status).toEqual({ status });
    for (const r of [{ data: { status: "seeded" } }, { data: { status: "ok" } }, { data: null }, { error: { code: "22023", message: "invalid cloud copy" } }])
      await expect(supabaseRemote(fakeClient(() => r).client, U1).seed("g", "s", {}), JSON.stringify(r)).rejects.toThrow(/seed/);
  });

  it("seed: a copy over 1 MB is not sent at all", async () => {
    const { client, calls } = fakeClient(() => ({ data: { status: "seeded", generation: "g" } }));
    const rows = Array.from({ length: 600 }, (_, i) => ({ id: `${i}`, note: "न".repeat(700) }));
    expect(jsonbTextBytes({ mistakes: rows })).toBeGreaterThan(SERVER_PAYLOAD_LIMIT);
    expect(await supabaseRemote(client, U1).seed("g", "s", { mistakes: rows })).toEqual({ status: "payload-too-large" });
    expect(calls).toHaveLength(0);
  });

  it("seed: a deadlocked seed is retried with the SAME seed id (an aborted seed left nothing; a committed one is recognised)", async () => {
    const { client, calls } = fakeClient((_f, _a, n) => (n === 1 ? { error: { code: "40P01" } } : { data: { status: "seeded", generation: "g2" } }));
    expect(await supabaseRemote(client, U1, noWait).seed("g", "seed-x", {})).toMatchObject({ status: "seeded" });
    expect(calls.map((c) => c.args!.seed_id)).toEqual(["seed-x", "seed-x"]);
  });

  it("fill calls fill_empty_cloud_copy once (its own function, never seed_cloud_copy) and returns the NEW generation; refusals are returned", async () => {
    const { client, calls } = fakeClient(() => ({ data: { status: "filled", generation: "g-new", inserted: {} } }));
    expect(await supabaseRemote(client, U1).fill("g-old", "fill-1", { goals: [goal("b", { user_id: "x" }), goal("a")] })).toEqual({ status: "filled", generation: "g-new", replayed: false });
    expect(calls).toHaveLength(1);
    expect(calls[0].fn).toBe("fill_empty_cloud_copy");
    expect(calls[0].args).toMatchObject({ expected_generation: "g-old", seed_id: "fill-1" });
    const copy = calls[0].args!.cloud_copy as CloudCopy;
    expect(copy.goals!.map((r) => r.goal_type)).toEqual(["a", "b"]);
    expect(copy.goals!.some((r) => "user_id" in r)).toBe(false);
    for (const status of ["not-seeded", "not-empty", "generation-changed", "payload-too-large", "not-allowed", "no-profile"])
      expect(await supabaseRemote(fakeClient(() => ({ data: { status } })).client, U1).fill("g", "s", {}), status).toEqual({ status });
    // "seeded" is not a fill's answer, and neither is anything else unrecognised.
    for (const r of [{ data: { status: "seeded", generation: "g" } }, { data: { status: "filled" } }, { data: null }, { error: { code: "22023", message: "invalid cloud copy" } }])
      await expect(supabaseRemote(fakeClient(() => r).client, U1).fill("g", "s", {}), JSON.stringify(r)).rejects.toThrow(/fill/);
  });

  it("fill: over 1 MB is not sent; a deadlocked fill is retried with the SAME seed id, bounded", async () => {
    const big = fakeClient(() => ({ data: { status: "filled", generation: "g" } }));
    const rows = Array.from({ length: 600 }, (_, i) => ({ id: `${i}`, note: "न".repeat(700) }));
    expect(await supabaseRemote(big.client, U1).fill("g", "s", { mistakes: rows })).toEqual({ status: "payload-too-large" });
    expect(big.calls).toHaveLength(0);
    const dead = fakeClient((_f, _a, n) => (n === 1 ? { error: { code: "40P01" } } : { data: { status: "filled", generation: "g2" } }));
    expect(await supabaseRemote(dead.client, U1, noWait).fill("g", "fill-x", {})).toMatchObject({ status: "filled" });
    expect(dead.calls.map((c) => c.args!.seed_id)).toEqual(["fill-x", "fill-x"]);
    const always = fakeClient(() => ({ error: { code: "40P01" } }));
    await expect(supabaseRemote(always.client, U1, noWait).fill("g", "s", {})).rejects.toThrow(/^fill: 40P01/);
    expect(always.calls).toHaveLength(4);
  });

  it("never writes a cloud table directly", () => {
    const src = readFileSync(path.resolve(__dirname, "..", "sync", "supabase-remote.ts"), "utf8");
    expect(src).not.toMatch(/\.(upsert|insert|update|delete)\(/);
    expect(src).toMatch(/rpc\("push_cloud_rows"/);
    expect(src).toMatch(/rpc\("seed_cloud_copy"/);
    expect(src).toMatch(/rpc\("fill_empty_cloud_copy"/);
  });
});

describe("source guarantees", () => {
  it("sync code never removes or resets a study key, and never names a local-only key outside the policy", () => {
    const dir = path.resolve(__dirname, "..", "sync");
    for (const f of readdirSync(dir)) {
      const src = readFileSync(path.join(dir, f), "utf8");
      expect(src, f).not.toMatch(/localStorage\.(removeItem|clear)/);
      if (f !== "policy.ts") for (const k of LOCAL_ONLY_KEYS) expect(src, `${f} mentions ${k}`).not.toContain(k);
    }
  });

  it("the engine has no automatic merge for a device that isn't linked (no confirmLink path, no needs-link-confirmation)", () => {
    const src = readFileSync(path.resolve(__dirname, "..", "sync", "engine.ts"), "utf8");
    expect(src).not.toMatch(/confirmLink|needs-link-confirmation/);
  });
});
