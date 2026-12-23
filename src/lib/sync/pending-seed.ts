// ─────────────────────────────────────────────────────────────────
// The pending cloud-copy seed (Stage 4D, T-33; owner decision: persist the
// pending seed id across reloads).
//
// Before this device calls seed_cloud_copy(), it records the seed here: the
// account, the seed id it sends, the cloud generation the seed is for, and
// the merge base (record fingerprints) of exactly what it sends. If the
// answer never arrives (the tab closed, the connection dropped), the next
// sync reads profiles.cloud_seed_id: if the account's current copy carries
// this seed id, this device's seed committed, and the device links to it
// with the recorded base, as it would have on the lost answer. Otherwise the
// seed never committed (or that copy was later withdrawn): the record is
// discarded and the student is asked again. Nothing here is ever sent
// automatically: a recorded seed is only recognised, never re-sent.
// ─────────────────────────────────────────────────────────────────
import type { Storage } from "./adapters";
import { SYNC_PENDING_SEED_KEY } from "./policy";

export type PendingSeed = {
  version: 1;
  accountId: string;
  seedId: string;
  /** The cloud generation the seed was sent for (the one before the seed). */
  generation: string;
  /** Per synced store: record key → fingerprint of what the seed carried. */
  base: Record<string, Record<string, string>>;
};

export function readPendingSeed(storage: Storage): PendingSeed | null {
  try {
    const v = JSON.parse(storage.getItem(SYNC_PENDING_SEED_KEY) ?? "null");
    if (!v || v.version !== 1) return null;
    if (typeof v.accountId !== "string" || typeof v.seedId !== "string" || typeof v.generation !== "string") return null;
    if (!v.base || typeof v.base !== "object") return null;
    return v as PendingSeed;
  } catch {
    return null;
  }
}

export function writePendingSeed(storage: Storage, seed: PendingSeed): void {
  storage.setItem(SYNC_PENDING_SEED_KEY, JSON.stringify(seed));
}

export function clearPendingSeed(storage: Storage & { removeItem?(key: string): void }): void {
  if (storage.getItem(SYNC_PENDING_SEED_KEY) === null) return;
  if (storage.removeItem) storage.removeItem(SYNC_PENDING_SEED_KEY);
  else storage.setItem(SYNC_PENDING_SEED_KEY, "null");
}

/** A random seed id (UUID v4) from the platform's cryptographic generator. */
export function newSeedId(): string {
  return globalThis.crypto.randomUUID();
}
