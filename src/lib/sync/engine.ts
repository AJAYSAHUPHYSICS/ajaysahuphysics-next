// ─────────────────────────────────────────────────────────────────
// Sync engine: one sync pass between this device and the student's cloud copy.
//
// Order (crash-safe):
//   1. refuse unless sync is enabled in code;
//   2. refuse if this device is linked to a different account;
//   3. refuse unless the database explicitly answers `true` to "may this
//      student sync?" (remote.syncAllowed()). An error, false or any other
//      value means no: nothing is read or written;
//   4. refuse if this device has progress and hasn't been linked yet (asks
//      the student first);
//   5. pull every synced table. If a record this device and the cloud last
//      agreed on is MISSING from the pull (neither a row nor a tombstone),
//      the cloud copy is unreadable or incomplete (for example, Row Level
//      Security now hides it, or a response was truncated), not deleted:
//      stop, and change nothing. Only a tombstone can delete local data;
//   6. compute every merge in memory;
//   7. push upserts and tombstones;
//   8. only then write each changed local store, skipping a store the
//      student changed during the sync (it's merged next time), and save
//      the new base fingerprints.
// A failure or refusal at 3–7 leaves the device untouched; the next run converges
// because uploads are idempotent (same keys, same values).
//
// Cloud generation (owner review B1): the database deletes a cloud copy
// outright (no tombstones) when the student withdraws cloud-copy consent, and
// when an account is purged. A device whose merge base predates that would
// read every missing record as "deleted in the cloud" and delete its own
// copy. So the base is tied to profiles.cloud_generation, a random id the
// database replaces on every such deletion. If it differs from the one the
// base was saved with, the base is discarded.
// The generation is read again after the pull; if it changed meanwhile the
// pass stops and writes nothing.
//
// Reconnecting after a deleted cloud copy (owner decision O-7, 2026-11-30).
// A device whose base belongs to another generation, and which has progress,
// is NEVER merged automatically. The pass reads the cloud (writing nothing)
// and returns "needs-reconnect-choice":
//   * cloud "empty" (the first device back): the student may use this
//     device's progress as the new cloud copy ({ choice: "use-this-device" },
//     re-checked as still empty just before uploading), or keep sync off on
//     this device (nothing to call: the pass simply isn't run again);
//   * cloud "exists" (another device made a new copy): the student may
//     replace this device's progress with the cloud copy ({ choice:
//     "use-cloud-copy", localSnapshot }, only if the device still holds
//     exactly the snapshot taken with the backup), or keep this device's
//     progress and stay unlinked (again: nothing is called).
// Neither choice combines records: an upload goes only into an empty copy,
// and a replacement writes only the cloud copy's records to the device.
// ─────────────────────────────────────────────────────────────────
import { ADAPTERS, type Adapter, type Row, type Storage } from "./adapters";
import { fingerprint, threeWayMerge } from "./merge";
import { CLOUD_SYNC_ENABLED, SYNC_META_KEY } from "./policy";

export interface RemoteStore {
  /**
   * Whether the database allows this student to sync now (public.sync_allowed()).
   * Must resolve to exactly `true` to proceed; anything else, or a rejection, refuses the sync.
   */
  syncAllowed(): Promise<boolean>;
  /** profiles.cloud_generation for the signed-in student; null when there is no profile. */
  cloudGeneration(): Promise<string | null>;
  /** All rows the signed-in student owns in a table (RLS-limited), tombstones included. */
  pull(table: string): Promise<Row[]>;
  /** Idempotent upsert of the student's rows (including tombstones). */
  push(table: string, rows: Row[]): Promise<void>;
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

/** The student's explicit answer to "needs-reconnect-choice" (O-7). The two "keep" answers call nothing. */
export type ReconnectChoice =
  | { choice: "use-this-device" }
  /** localSnapshot: the raw value of every synced store when the backup was made (key → raw, or null if absent). */
  | { choice: "use-cloud-copy"; localSnapshot: Record<string, string | null> };

export type SyncResult =
  | { status: "disabled" }
  /** A device never linked to this account, with progress: asks before its first sync. */
  | { status: "needs-link-confirmation"; localRecords: number; reason: "first-sync" }
  /**
   * The cloud copy this device last synced with was deleted (a withdrawal), and this device has progress.
   * Nothing was written anywhere. "empty": the account has no cloud copy now; "exists": another device made one.
   */
  | { status: "needs-reconnect-choice"; cloud: "empty"; localRecords: number }
  | { status: "needs-reconnect-choice"; cloud: "exists"; localRecords: number; cloudRecords: number }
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

export async function syncOnce(opts: {
  remote: RemoteStore;
  userId: string;
  storage: Storage;
  /** The student explicitly agreed to link this (never linked) device's progress to this account. */
  confirmLink?: boolean;
  /** The student's explicit answer to "needs-reconnect-choice" (O-7); never inferred. */
  reconnect?: ReconnectChoice;
  /** Test hook; production uses the policy constant. */
  enabled?: boolean;
  now?: () => number;
}): Promise<SyncResult> {
  const { remote, userId, storage } = opts;
  const enabled = opts.enabled ?? CLOUD_SYNC_ENABLED;
  if (!enabled) return { status: "disabled" };

  const meta = readMeta(storage);
  if (meta && meta.accountId !== userId) return { status: "linked-to-another-account" };
  // Only an explicit `true` from the database lets the sync proceed: a successful call is not enough.
  let allowed: unknown = false;
  try {
    allowed = await remote.syncAllowed();
  } catch {
    allowed = false;
  }
  if (allowed !== true) return { status: "not-allowed" };
  const readGeneration = async () => {
    const g = await remote.cloudGeneration();
    if (typeof g !== "string" || g.length === 0) throw new Error("no cloud generation (no profile)");
    return g;
  };
  let generation: string;
  try {
    generation = await readGeneration();
  } catch (e) {
    return { status: "error", stage: "pull", message: (e as Error).message };
  }
  // The base counts only for the generation it was saved with.
  const replaced = meta !== null && meta.cloudGeneration !== generation;
  const agreedBase: SyncMeta["base"] = replaced ? {} : (meta?.base ?? {});
  const localRecords = countLocal(storage);
  if (!meta && !opts.confirmLink && localRecords > 0) return { status: "needs-link-confirmation", localRecords, reason: "first-sync" };
  // O-7: an old device with progress never merges into a replaced copy; the student chooses.
  const reconnecting = replaced && localRecords > 0;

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
  const choiceFor = (pulled: Pulled[]): Extract<SyncResult, { status: "needs-reconnect-choice" }> => {
    const anyRow = pulled.some((p) => p.rows.length > 0);
    if (!anyRow) return { status: "needs-reconnect-choice", cloud: "empty", localRecords };
    return { status: "needs-reconnect-choice", cloud: "exists", localRecords, cloudRecords: pulled.reduce((n, p) => n + liveRecords(p).size, 0) };
  };

  const pulled = await pullAll();
  if (!Array.isArray(pulled)) return pulled;
  if (reconnecting) {
    const situation = choiceFor(pulled);
    // Only the answer that fits what the cloud holds NOW is acted on; otherwise the student is asked again.
    const fits = (situation.cloud === "empty" && opts.reconnect?.choice === "use-this-device") || (situation.cloud === "exists" && opts.reconnect?.choice === "use-cloud-copy");
    if (!fits) return situation;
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
    if ((await readGeneration()) !== generation) return { status: "error", stage: "pull", message: "the cloud copy changed during this sync" };
  } catch (e) {
    return { status: "error", stage: "pull", message: (e as Error).message };
  }

  const saveMeta = (base: SyncMeta["base"]) => {
    const nextMeta: SyncMeta = { version: 1, accountId: userId, lastSyncedAt: (opts.now ?? Date.now)(), cloudGeneration: generation, base };
    storage.setItem(SYNC_META_KEY, JSON.stringify(nextMeta));
  };

  // ── O-7 "Replace this device's local progress with the cloud copy" ──
  // Nothing is pushed. Every check comes first, then every write, with no await in between.
  if (reconnecting && opts.reconnect?.choice === "use-cloud-copy") {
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
    saveMeta(base);
    return { status: "ok", pushed: 0, deletedRemote: 0, changedLocal, conflicts: 0, skippedStores: [] };
  }

  // ── O-7 "Use this device's progress as the new cloud copy": only into a copy that is STILL empty ──
  if (reconnecting) {
    const again = await pullAll();
    if (!Array.isArray(again)) return again;
    if (again.some((p) => p.rows.length > 0)) return choiceFor(again); // another device was faster: ask again
  }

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
    try {
      await remote.push(p.adapter.table, all);
    } catch (e) {
      return { status: "error", stage: "push", message: (e as Error).message };
    }
    pushed += rows.length;
    deletedRemote += tombstones.length;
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

  saveMeta(base);
  return { status: "ok", pushed, deletedRemote, changedLocal, conflicts: plans.reduce((n, p) => n + p.outcome.conflicts.length, 0), skippedStores };
}

/**
 * Unlinks this device from its account (e.g. "use this device with another
 * account"). Progress stays on the device; only the link and merge base go.
 */
export function unlinkDevice(storage: Storage & { removeItem?(key: string): void }): void {
  if (storage.removeItem) storage.removeItem(SYNC_META_KEY);
  else storage.setItem(SYNC_META_KEY, "null");
}

/**
 * After this device's own withdrawal was confirmed: the cloud copy its base described is gone. Keeps the
 * account link, drops the base and the generation, so a later sync on this device is a reconnection and
 * asks the student (O-7) instead of linking afresh, which would combine with any new cloud copy.
 * Study progress is never touched. No sync record (never synced here): nothing to do.
 */
export function forgetCloudCopy(storage: Storage): void {
  const meta = readMeta(storage);
  if (!meta) return;
  const next: SyncMeta = { version: 1, accountId: meta.accountId, lastSyncedAt: meta.lastSyncedAt, base: {} };
  storage.setItem(SYNC_META_KEY, JSON.stringify(next));
}
