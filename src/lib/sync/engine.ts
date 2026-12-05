// ─────────────────────────────────────────────────────────────────
// Sync engine: one sync pass between this device and the student's cloud copy.
//
// Order (crash-safe):
//   1. refuse unless sync is enabled in code;
//   2. refuse if this device is linked to a different account;
//   3. refuse unless the database explicitly answers `true` to "may this
//      student sync?" (remote.syncAllowed()). An error, false or any other
//      value means no: nothing is read or written;
//   4. read the account's cloud state (generation, whether a cloud copy
//      exists, its seed id), and settle a seed this device started earlier;
//   5. without a cloud copy, or with a copy this device isn't linked to while
//      it has progress: ASK (below); nothing is merged or uploaded unasked;
//   6. pull every synced table. If a record this device and the cloud last
//      agreed on is MISSING from the pull (neither a row nor a tombstone),
//      the cloud copy is unreadable or incomplete (for example, Row Level
//      Security now hides it, or a response was truncated), not deleted:
//      stop, and change nothing. Only a tombstone can delete local data;
//   7. compute every merge in memory;
//   8. push upserts and tombstones through push_cloud_rows(), for the
//      generation the merges were computed against;
//   9. only then write each changed local store, skipping a store the
//      student changed during the sync (it's merged next time), and save
//      the new base fingerprints.
// A failure or refusal at 3–8 leaves the device and its sync record untouched;
// the next run converges because uploads are idempotent (same keys, same values).
//
// Cloud generation (owner review B1): the database deletes a cloud copy
// outright (no tombstones) when the student withdraws cloud-copy consent, and
// when an account is purged, and replaces profiles.cloud_generation each time
// (and on every new seed). A device's merge base counts only for the
// generation it was saved with; with any other, the device is not linked to
// the current copy. The generation is read again after the pull, and every
// push carries it: the database refuses a push for any other generation
// ("generation-changed") or when no copy exists ("not-seeded").
//
// Asking, never merging (owner decisions O-7 and D2, 2026-11-30; Stage 4D,
// T-33). A device not linked to the current copy (never linked, or its copy
// was deleted or replaced), which has progress, is NEVER merged
// automatically. The pass returns "needs-reconnect-choice":
//   * cloud "empty" (the account has no cloud copy): the student may use this
//     device's progress as the new cloud copy ({ choice: "use-this-device" }:
//     ONE seed_cloud_copy() call, which the database refuses if any copy
//     exists by then), or keep sync off (nothing is called);
//   * cloud "exists": the student may replace this device's progress with the
//     cloud copy ({ choice: "use-cloud-copy", localSnapshot }, only if the
//     device still holds exactly the snapshot taken with the backup), or keep
//     this device's progress and stay unlinked (again: nothing is called).
// A device with NO progress and no cloud copy is asked too
// ("needs-empty-copy-choice"; { choice: "create-empty-copy" } seeds an empty
// copy). A device with no progress and an existing copy simply receives it.
//
// An existing but completely EMPTY copy (owner decision 2026-12-04, "Option
// 2"): a NEVER-LINKED device with progress whose pull of the copy returns no
// row at all, in any table, tombstones included, is offered one more choice
// (cloud "empty-copy"): upload this device's progress into that copy
// ({ choice: "upload-to-empty-copy" }: ONE fill_empty_cloud_copy() call). The
// pass looks at the copy again before acting; if it isn't empty any more, the
// student gets the ordinary choices instead and nothing is sent. The database
// decides authoritatively: it refuses ("not-empty", "generation-changed")
// unless the copy is still empty and still the one this device looked at, and
// the pass then looks again and asks. A refusal never links the device.
// Neither choice combines records: a seed creates the copy whole, and a
// replacement writes only the cloud copy's records to the device.
//
// Seeding (Stage 4D): the copy is built from this device's records and sent
// in one seed_cloud_copy() call, at most 1 MB (D5a; larger: refused before
// sending, "payload-too-large"). The seed id and what was sent are recorded
// first (lib/sync/pending-seed.ts); if the answer is lost, the next pass
// recognises the committed seed by profiles.cloud_seed_id. On "seeded" the
// device links with the NEW generation the database returned.
// ─────────────────────────────────────────────────────────────────
import { ADAPTERS, type Adapter, type Row, type Storage } from "./adapters";
import { fingerprint, threeWayMerge } from "./merge";
import { SERVER_PAYLOAD_LIMIT, jsonbTextBytes } from "./payload";
import { clearPendingSeed, newSeedId, readPendingSeed, writePendingSeed } from "./pending-seed";
import { CLOUD_SYNC_ENABLED, SYNC_META_KEY } from "./policy";

export type CloudTable = "bookmarks" | "checklist_items" | "revision_rounds" | "mistakes" | "goals" | "streaks";
/** A whole cloud copy for seed_cloud_copy(): table → rows (absent: no rows). */
export type CloudCopy = Partial<Record<CloudTable, Row[]>>;

/** The signed-in student's cloud state (profiles; migrations 20261127000000 and 20261130120000). */
export type CloudState = {
  generation: string;
  /** profiles.cloud_seeded_at is set: the account has a cloud copy. */
  seeded: boolean;
  /** profiles.cloud_seed_id: the seed that created the current copy. */
  seedId: string | null;
};

/** push_cloud_rows(): "pushed", or a refusal (nothing written by that call). */
export type PushOutcome =
  | { status: "pushed"; written: number }
  | { status: "not-allowed" | "not-seeded" | "generation-changed" | "payload-too-large" | "no-profile" };
/** fill_empty_cloud_copy(): "filled" with the copy's new generation, or a refusal (nothing written). */
export type FillOutcome =
  | { status: "filled"; generation: string; replayed: boolean }
  | { status: "not-seeded" | "not-empty" | "generation-changed" | "payload-too-large" | "not-allowed" | "no-profile" };
/** seed_cloud_copy(): "seeded" with the copy's new generation, or a refusal (nothing written). */
export type SeedOutcome =
  | { status: "seeded"; generation: string; replayed: boolean }
  | { status: "already-exists" | "not-empty" | "generation-changed" | "payload-too-large" | "not-allowed" | "no-profile" };

export interface RemoteStore {
  /**
   * Whether the database allows this student to sync now (public.sync_allowed()).
   * Must resolve to exactly `true` to proceed; anything else, or a rejection, refuses the sync.
   */
  syncAllowed(): Promise<boolean>;
  /** The signed-in student's cloud state; null when there is no profile. */
  cloudState(): Promise<CloudState | null>;
  /** All rows the signed-in student owns in a table (RLS-limited), tombstones included. */
  pull(table: string): Promise<Row[]>;
  /** Idempotent upsert of the student's rows (tombstones included) into the copy of `expectedGeneration`. */
  push(table: string, rows: Row[], expectedGeneration: string): Promise<PushOutcome>;
  /** Creates the account's cloud copy, whole, for `expectedGeneration` (the copy must not exist yet). */
  seed(expectedGeneration: string, seedId: string, copy: CloudCopy): Promise<SeedOutcome>;
  /** Uploads this device's copy into the account's EXISTING copy of `expectedGeneration`, only if it is completely empty. */
  fill(expectedGeneration: string, seedId: string, copy: CloudCopy): Promise<FillOutcome>;
}

export type SyncMeta = {
  version: 1;
  /** Account this device's progress is linked to. */
  accountId: string;
  lastSyncedAt: number | null;
  /** The cloud generation the base below belongs to (absent: none, or written before it existed; treated as different). */
  cloudGeneration?: string;
  /** Per store: record key → fingerprint both sides agreed on. */
  base: Record<string, Record<string, string>>;
};

/** The student's explicit answer to a choice (O-7, D2). The "keep" answers call nothing. */
export type ReconnectChoice =
  | { choice: "use-this-device" }
  /** Only for a device with no progress, when the account has no cloud copy. */
  | { choice: "create-empty-copy" }
  /** Only for a never-linked device with progress, when the account's existing copy is completely empty. */
  | { choice: "upload-to-empty-copy" }
  /** localSnapshot: the raw value of every synced store when the backup was made (key → raw, or null if absent). */
  | { choice: "use-cloud-copy"; localSnapshot: Record<string, string | null> };

export type SyncResult =
  | { status: "disabled" }
  /**
   * This device has progress and isn't linked to the account's current cloud copy. Nothing was written anywhere.
   * situation "never-linked": this device has never synced with this account; "reconnect": the copy it synced
   * with was deleted or replaced; "seed-race": its upload was refused because a copy was created first.
   */
  | { status: "needs-reconnect-choice"; cloud: "empty"; situation: "never-linked" | "reconnect"; localRecords: number }
  | { status: "needs-reconnect-choice"; cloud: "exists"; situation: "never-linked" | "reconnect"; localRecords: number; cloudRecords: number }
  | { status: "needs-reconnect-choice"; cloud: "exists"; situation: "seed-race"; localRecords: number }
  /** A never-linked device with progress; the account's copy exists and is completely empty (no row in any table). */
  | { status: "needs-reconnect-choice"; cloud: "empty-copy"; situation: "never-linked"; localRecords: number }
  /** No progress on this device, and no cloud copy: an empty one is created only if the student asks. */
  | { status: "needs-empty-copy-choice" }
  /** This device's progress is over the 1 MB limit for one cloud copy (D5a). Nothing was uploaded. */
  | { status: "payload-too-large" }
  /** "use-cloud-copy": this device's progress no longer matches the backup snapshot; nothing was replaced. */
  | { status: "local-changed" }
  | { status: "linked-to-another-account" }
  /** The database didn't explicitly allow sync (e.g. an unverified email address). Nothing read or written. */
  | { status: "not-allowed" }
  /** Records previously synced are missing from the cloud's answer: unreadable or incomplete, never treated as deletions. Nothing written. */
  | { status: "cloud-incomplete"; table: string; missing: number }
  | { status: "error"; stage: "pull" | "push"; message: string }
  | { status: "ok"; pushed: number; deletedRemote: number; changedLocal: number; conflicts: number; skippedStores: string[] };

export function readMeta(storage: Storage): SyncMeta | null {
  try {
    const v = JSON.parse(storage.getItem(SYNC_META_KEY) ?? "null");
    return v && v.version === 1 && typeof v.accountId === "string" ? (v as SyncMeta) : null;
  } catch {
    return null;
  }
}

function countLocal(storage: Storage): number {
  return ADAPTERS.reduce((n, a) => n + (a as Adapter<unknown>).read(storage.getItem(a.key)).size, 0);
}

/** One table's rows, and this device's store as read right after that table's pull (as before O-7). */
type Pulled = { adapter: Adapter<unknown>; rows: Row[]; rawBefore: string | null };
/** Live records (not tombstones) in a pull, by key. */
function liveRecords(p: Pulled): Map<string, unknown> {
  const out = new Map<string, unknown>();
  for (const r of p.rows) {
    const rec = p.adapter.fromRow(r);
    if (rec !== null) out.set(p.adapter.rowKey(r), rec);
  }
  return out;
}
const fingerprints = (records: Map<string, unknown>) => Object.fromEntries([...records].map(([k, v]) => [k, fingerprint(v)]));
const sameRecords = (a: Map<string, unknown>, b: Map<string, unknown>) =>
  a.size === b.size && [...a].every(([k, v]) => b.has(k) && fingerprint(b.get(k)) === fingerprint(v));
/**
 * "No streak": the app's own reader (lib/study-streak.ts) treats a stored null as its empty streak, and the
 * adapter reads it as no record. Used when the device's progress is replaced by a cloud copy without a streak.
 */
const NO_STREAK = "null";

type SyncOptions = {
  remote: RemoteStore;
  userId: string;
  storage: Storage;
  /** The student's explicit answer to a choice (O-7, D2); never inferred. */
  reconnect?: ReconnectChoice;
  /** Test hook; production uses the policy constant. */
  enabled?: boolean;
  now?: () => number;
  /** Test hook; production uses crypto.randomUUID(). */
  newSeedId?: () => string;
};

export function syncOnce(opts: SyncOptions): Promise<SyncResult> {
  return syncPass(opts, 0);
}

async function syncPass(opts: SyncOptions, depth: number): Promise<SyncResult> {
  const { remote, userId, storage } = opts;
  const enabled = opts.enabled ?? CLOUD_SYNC_ENABLED;
  if (!enabled) return { status: "disabled" };

  let meta = readMeta(storage);
  if (meta && meta.accountId !== userId) return { status: "linked-to-another-account" };
  // Only an explicit `true` from the database lets the sync proceed: a successful call is not enough.
  let allowed: unknown = false;
  try {
    allowed = await remote.syncAllowed();
  } catch {
    allowed = false;
  }
  if (allowed !== true) return { status: "not-allowed" };
  const readState = async () => {
    const s = await remote.cloudState();
    if (!s || typeof s.generation !== "string" || s.generation.length === 0) throw new Error("no cloud generation (no profile)");
    return s;
  };
  let state: CloudState;
  try {
    state = await readState();
  } catch (e) {
    return { status: "error", stage: "pull", message: (e as Error).message };
  }

  const saveMeta = (base: SyncMeta["base"], generation: string): SyncMeta => {
    const nextMeta: SyncMeta = { version: 1, accountId: userId, lastSyncedAt: (opts.now ?? Date.now)(), cloudGeneration: generation, base };
    storage.setItem(SYNC_META_KEY, JSON.stringify(nextMeta));
    return nextMeta;
  };

  // A seed this device started whose answer never arrived. If the account's copy carries its seed id, the seed
  // committed: link exactly as the lost answer would have (what was sent, the copy's generation). Otherwise it
  // never committed, or that copy was withdrawn since: forget it (the student is asked again; nothing is re-sent).
  const pending = readPendingSeed(storage);
  if (pending) {
    if (pending.accountId === userId && state.seeded && state.seedId === pending.seedId) meta = saveMeta(pending.base, state.generation);
    clearPendingSeed(storage);
  }

  const generation = state.generation;
  // The base counts only for the generation it was saved with.
  const linked = meta !== null && meta.cloudGeneration === generation;
  const agreedBase: SyncMeta["base"] = linked ? meta!.base : {};
  const situation = meta === null ? "never-linked" : "reconnect";
  const localRecords = countLocal(storage);
  const choice = opts.reconnect?.choice;
  const again = () => (depth > 0 ? null : syncPass({ ...opts, reconnect: undefined }, depth + 1));

  // ── No cloud copy: nothing is uploaded without the student's answer (D2, O-7), not even an empty copy. ──
  if (!state.seeded) {
    if (localRecords > 0) {
      if (choice !== "use-this-device") return { status: "needs-reconnect-choice", cloud: "empty", situation, localRecords };
      return seed("device");
    }
    if (choice !== "create-empty-copy") return { status: "needs-empty-copy-choice" };
    return seed("empty");
  }

  // ── A cloud copy exists. ──
  const pullAll = async (): Promise<Pulled[] | Extract<SyncResult, { status: "error" }>> => {
    const out: Pulled[] = [];
    for (const a of ADAPTERS as readonly Adapter<unknown>[]) {
      try {
        const rows = await remote.pull(a.table);
        out.push({ adapter: a, rows, rawBefore: storage.getItem(a.key) });
      } catch (e) {
        return { status: "error", stage: "pull", message: (e as Error).message };
      }
    }
    return out;
  };

  const pulled = await pullAll();
  if (!Array.isArray(pulled)) return pulled;
  // A device not linked to this copy, with progress: never merged; the student chooses (O-7, D2).
  const choosing = !linked && localRecords > 0;
  // Completely empty: not one row, live or tombstone, in any table (the database checks the same, authoritatively).
  const copyEmpty = pulled.every((p) => p.rows.length === 0);
  const mayFill = choosing && situation === "never-linked" && copyEmpty;
  if (choosing && choice === "upload-to-empty-copy" && mayFill) return seed("fill");
  if (choosing && choice !== "use-cloud-copy") {
    // Asked again (or "upload-to-empty-copy" when the copy isn't empty any more): nothing is sent.
    if (mayFill) return { status: "needs-reconnect-choice", cloud: "empty-copy", situation: "never-linked", localRecords };
    const cloudRecords = pulled.reduce((n, p) => n + liveRecords(p).size, 0);
    return { status: "needs-reconnect-choice", cloud: "exists", situation, localRecords, cloudRecords };
  }

  type Plan = { adapter: Adapter<unknown>; rawBefore: string | null; outcome: ReturnType<typeof threeWayMerge<unknown>>; remoteRows: Map<string, Row>; remoteLive: Map<string, unknown> };
  const plans: Plan[] = [];
  for (const p of pulled) {
    const a = p.adapter;
    const remoteMap = new Map<string, unknown>();
    const remoteDeleted = new Set<string>();
    const remoteRows = new Map<string, Row>();
    for (const r of p.rows) {
      const k = a.rowKey(r);
      remoteRows.set(k, r);
      const rec = a.fromRow(r);
      if (rec === null) remoteDeleted.add(k);
      else remoteMap.set(k, rec);
    }
    // A record both sides last agreed on always comes back, live or as a tombstone (the only server-side hard
    // delete is the account-deletion purge). If it's absent, the cloud copy is hidden or incomplete: stop before
    // the merge could read the absence as a deletion, and before anything is written anywhere.
    const agreed = Object.keys(agreedBase[a.key] ?? {}); // the generation-checked base (B1)
    const missing = agreed.filter((k) => !remoteRows.has(k)).length;
    if (missing > 0) return { status: "cloud-incomplete", table: a.table, missing };
    const rawBefore = p.rawBefore;
    const outcome = threeWayMerge({
      base: new Map(Object.entries(agreedBase[a.key] ?? {})),
      local: a.read(rawBefore),
      remote: remoteMap,
      remoteDeleted,
      combine: a.combine,
    });
    plans.push({ adapter: a, rawBefore, outcome, remoteRows, remoteLive: remoteMap });
  }

  // The cloud copy must still be the one the merges were computed against.
  try {
    if ((await readState()).generation !== generation) return { status: "error", stage: "pull", message: "the cloud copy changed during this sync" };
  } catch (e) {
    return { status: "error", stage: "pull", message: (e as Error).message };
  }

  // ── "Replace this device's local progress with the cloud copy" (O-7, D2) ──
  // Nothing is pushed. Every check comes first, then every write, with no await in between.
  if (choosing && opts.reconnect?.choice === "use-cloud-copy") {
    const snapshot = opts.reconnect.localSnapshot;
    for (const p of plans) {
      const current = storage.getItem(p.adapter.key);
      // The device must still hold exactly what the backup holds, and what this pass read.
      if (!Object.prototype.hasOwnProperty.call(snapshot, p.adapter.key) || snapshot[p.adapter.key] !== current || current !== p.rawBefore) return { status: "local-changed" };
    }
    const writes: [string, string][] = [];
    const base: SyncMeta["base"] = {};
    let changedLocal = 0;
    for (const p of plans) {
      const a = p.adapter;
      // The streak adapter keeps the old value when given no record, so "no streak in the copy" is written explicitly.
      const noStreak = a.key === "atlas:study-streak" && p.remoteLive.size === 0 && p.rawBefore !== null;
      const next = noStreak ? NO_STREAK : a.write(p.remoteLive, p.rawBefore);
      const nowOnDevice = a.read(next);
      // Afterwards the device's syncable records ARE the cloud copy, exactly; otherwise nothing is replaced.
      if (!sameRecords(nowOnDevice, p.remoteLive)) return { status: "error", stage: "pull", message: `can't replace ${a.key} exactly` };
      const before = a.read(p.rawBefore);
      for (const k of new Set([...before.keys(), ...nowOnDevice.keys()])) {
        if (!before.has(k) || !nowOnDevice.has(k) || fingerprint(before.get(k)) !== fingerprint(nowOnDevice.get(k))) changedLocal++;
      }
      const untouched = p.rawBefore === null && p.remoteLive.size === 0; // never create a store just to empty it
      if (!untouched && next !== p.rawBefore) writes.push([a.key, next]);
      base[a.key] = untouched ? {} : fingerprints(nowOnDevice);
    }
    for (const [k, v] of writes) storage.setItem(k, v);
    saveMeta(base, generation);
    return { status: "ok", pushed: 0, deletedRemote: 0, changedLocal, conflicts: 0, skippedStores: [] };
  }

  // ── An ordinary pass: this device is linked to the current copy, or has no progress of its own. ──
  let pushed = 0;
  let deletedRemote = 0;
  for (const p of plans) {
    const rows = [...p.outcome.push.values()].map((r) => p.adapter.toRow(r));
    const local = p.adapter.read(p.rawBefore);
    const tombstones = [...p.outcome.deleteRemote].map((k) => {
      const known = local.get(k) ?? p.adapter.fromRow({ ...p.remoteRows.get(k), deleted_at: null });
      return known ? p.adapter.tombstone(known) : null;
    }).filter((r): r is Row => r !== null);
    const all = [...rows, ...tombstones];
    if (all.length === 0) continue;
    let out: PushOutcome;
    try {
      out = await remote.push(p.adapter.table, all, generation);
    } catch (e) {
      return { status: "error", stage: "push", message: (e as Error).message };
    }
    if (out.status === "pushed") {
      pushed += rows.length;
      deletedRemote += tombstones.length;
      continue;
    }
    // Refused: the device and its sync record stay exactly as they were (whatever earlier calls wrote is
    // idempotent and converges, or was deleted with a withdrawn copy).
    if (out.status === "not-allowed") return { status: "not-allowed" };
    if (out.status === "generation-changed" || out.status === "not-seeded") {
      // The copy was withdrawn or replaced during this pass. Look again (once): that asks the student; it never merges.
      return (await again()) ?? { status: "error", stage: "push", message: "the cloud copy changed during this sync" };
    }
    return { status: "error", stage: "push", message: `push ${p.adapter.table}: ${out.status}` };
  }

  const skippedStores: string[] = [];
  const base: SyncMeta["base"] = { ...agreedBase };
  let changedLocal = 0;
  for (const p of plans) {
    const current = storage.getItem(p.adapter.key);
    if (current !== p.rawBefore) {
      // The student changed this store while we were syncing: don't overwrite;
      // keep the old base so the next pass merges their change properly.
      skippedStores.push(p.adapter.key);
      continue;
    }
    if (p.outcome.changedLocal.size > 0) {
      storage.setItem(p.adapter.key, p.adapter.write(p.outcome.merged, p.rawBefore));
      changedLocal += p.outcome.changedLocal.size;
    }
    base[p.adapter.key] = Object.fromEntries(p.outcome.nextBase);
  }

  saveMeta(base, generation);
  return { status: "ok", pushed, deletedRemote, changedLocal, conflicts: plans.reduce((n, p) => n + p.outcome.conflicts.length, 0), skippedStores };

  // ── Creating the cloud copy ("use this device's progress", or an empty copy: one seed_cloud_copy() call), or
  // filling an existing empty one with this device's progress (one fill_empty_cloud_copy() call). ──
  async function seed(kind: "device" | "empty" | "fill"): Promise<SyncResult> {
    const copy: CloudCopy = {};
    const base: SyncMeta["base"] = {};
    let rowsSent = 0;
    for (const a of ADAPTERS as readonly Adapter<unknown>[]) {
      const records = kind === "empty" ? new Map<string, unknown>() : a.read(storage.getItem(a.key));
      base[a.key] = fingerprints(records);
      if (records.size === 0) continue;
      copy[a.table as CloudTable] = [...records.values()].map((r) => a.toRow(r));
      rowsSent += records.size;
    }
    // One transaction can't be split: over the limit, nothing is sent and nothing is recorded (D5a).
    if (jsonbTextBytes(copy) > SERVER_PAYLOAD_LIMIT) return { status: "payload-too-large" };

    const seedId = (opts.newSeedId ?? newSeedId)();
    writePendingSeed(storage, { version: 1, accountId: userId, seedId, generation, base });
    if (kind === "fill") {
      let filled: FillOutcome;
      try {
        filled = await remote.fill(generation, seedId, copy);
      } catch (e) {
        // As for a seed: the pending record stays, and the next pass recognises a committed fill by its seed id.
        return { status: "error", stage: "push", message: (e as Error).message };
      }
      if (filled.status === "filled") {
        saveMeta(base, filled.generation); // the copy's NEW generation, as the database returned it
        clearPendingSeed(storage);
        return { status: "ok", pushed: rowsSent, deletedRemote: 0, changedLocal: 0, conflicts: 0, skippedStores: [] };
      }
      clearPendingSeed(storage); // refused: nothing was written, and the device stays unlinked
      if (filled.status === "payload-too-large") return { status: "payload-too-large" };
      if (filled.status === "not-allowed") return { status: "not-allowed" };
      if (filled.status === "not-empty" || filled.status === "generation-changed" || filled.status === "not-seeded") {
        // Another device wrote first (or the copy was replaced or withdrawn). Look again: that asks; never merges.
        return (await again()) ?? { status: "error", stage: "push", message: "the cloud copy changed during this sync" };
      }
      return { status: "error", stage: "push", message: `fill: ${filled.status}` };
    }
    let out: SeedOutcome;
    try {
      out = await remote.seed(generation, seedId, copy);
    } catch (e) {
      // The answer may be lost after the seed committed: the pending seed stays, and the next pass recognises it.
      return { status: "error", stage: "push", message: (e as Error).message };
    }
    if (out.status === "seeded") {
      saveMeta(base, out.generation); // the copy's NEW generation, as the database returned it
      clearPendingSeed(storage);
      return { status: "ok", pushed: rowsSent, deletedRemote: 0, changedLocal: 0, conflicts: 0, skippedStores: [] };
    }
    clearPendingSeed(storage); // refused: nothing was written
    if (out.status === "payload-too-large") return { status: "payload-too-large" };
    if (out.status === "not-allowed") return { status: "not-allowed" };
    if (out.status === "already-exists" || out.status === "not-empty" || out.status === "generation-changed") {
      // Another device created a copy first, or the account changed meanwhile. Nothing from this device was sent.
      let now: CloudState;
      try {
        now = await readState();
      } catch (e) {
        return { status: "error", stage: "push", message: (e as Error).message };
      }
      if (now.seeded && localRecords > 0) return { status: "needs-reconnect-choice", cloud: "exists", situation: "seed-race", localRecords };
      return (await again()) ?? { status: "error", stage: "push", message: "the cloud copy changed during this sync" };
    }
    return { status: "error", stage: "push", message: `seed: ${out.status}` };
  }
}

/**
 * Unlinks this device from its account (e.g. "use this device with another
 * account"). Progress stays on the device; only the link, the merge base and
 * any pending seed go.
 */
export function unlinkDevice(storage: Storage & { removeItem?(key: string): void }): void {
  if (storage.removeItem) storage.removeItem(SYNC_META_KEY);
  else storage.setItem(SYNC_META_KEY, "null");
  clearPendingSeed(storage);
}

/**
 * After this device's own withdrawal was confirmed: the cloud copy its base described is gone. Keeps the
 * account link, drops the base and the generation, so a later sync on this device is a reconnection and
 * asks the student (O-7) instead of linking afresh, which would combine with any new cloud copy.
 * Study progress is never touched. No sync record (never synced here): nothing to do.
 */
export function forgetCloudCopy(storage: Storage): void {
  clearPendingSeed(storage);
  const meta = readMeta(storage);
  if (!meta) return;
  const next: SyncMeta = { version: 1, accountId: meta.accountId, lastSyncedAt: meta.lastSyncedAt, base: {} };
  storage.setItem(SYNC_META_KEY, JSON.stringify(next));
}
