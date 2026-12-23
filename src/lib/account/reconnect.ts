// ─────────────────────────────────────────────────────────────────
// Reconnecting a device after its cloud copy was deleted (owner decision
// O-7, 2026-11-30). The engine (lib/sync/engine.ts) never merges such a
// device automatically; it returns "needs-reconnect-choice" and the account
// page offers exactly the approved choices:
//   cloud "empty" (first device back):
//     * "Use this device's progress as the new cloud copy" → explicit
//       confirmation → syncOnce({ reconnect: { choice: "use-this-device" } });
//     * "Keep cloud sync off on this device" → nothing is called.
//   cloud "exists" (another device made a new copy):
//     * "Replace this device's local progress with the cloud copy" → explicit
//       confirmation → a backup file of this device's data is downloaded and
//       its snapshot taken in the same moment → syncOnce({ reconnect: {
//       choice: "use-cloud-copy", localSnapshot } }), which replaces nothing
//       unless the device still holds exactly that snapshot;
//     * "Keep this device's local progress and remain unlinked" → nothing is
//       called.
// All wording here (the four choice labels and every other sentence) has been
// reviewed and approved by the owner (Stage 3, 2026-11-30).
//
// Stage 4D (T-33): the same choices also serve a device that has never synced
// with the account (owner decision D2: never merged automatically), and
// creating the copy is one seed. SYNC_WORDING holds the owner-approved texts
// for those situations, EXACTLY as approved (D6-1 to D6-4: 2026-11-30; A and
// B: 2026-12-04). Don't reword them without the owner's approval; the tests
// compare them character for character. D6-1 is the confirmation for every
// upload of this device's progress as a new cloud copy (it supersedes the
// earlier count-based confirmation). fillEmptyCopy (owner decision of
// 2026-12-04, "Option 2"): a never-linked device with progress whose
// account's copy exists and is completely empty may upload into it; the
// approved message and button, plus "Keep this device's local progress and
// remain unlinked". Never shown for a copy that holds anything.
// ─────────────────────────────────────────────────────────────────
import { exportDeviceData } from "@/lib/account/local-data";
import { SYNCED_KEYS } from "@/lib/sync/policy";

export const SYNC_WORDING = {
  /** D6-1: confirming an upload of this device's progress as the new cloud copy. */
  seedConfirm: "Upload this device's saved progress as your new cloud copy? It may include items deleted on another device that this device hasn't synced since. Nothing will be merged.",
  /** D6-2: the copy is over the 1 MB limit for one cloud copy (D5a). */
  payloadTooLarge: "This device's saved progress is too large to upload as one cloud copy. Nothing was uploaded. Cloud sync remains off on this device.",
  /** D6-3: another device created the cloud copy first. */
  seedRace: "Another device created your cloud copy first. Nothing from this device was uploaded or changed. Choose whether to use the cloud copy or keep this device's local progress.",
  /** D6-4: a never-linked device with progress; the account has no cloud copy. */
  neverLinkedNoCopy: "This device has saved progress, but your account has no cloud copy yet. You can upload this device's progress as the new cloud copy or keep cloud sync off. Nothing has been uploaded.",
  /** A: a never-linked device with progress; the account already has a cloud copy. */
  neverLinkedCopyExists: "Your account already has a cloud copy, but this device has never synced with it. You can replace this device's local progress with the cloud copy after a backup, or keep this device's local progress and remain unlinked. Nothing will be merged.",
  /** B: no progress on this device, and no cloud copy. */
  emptyCopy: {
    message: "This device has no saved progress, and your account has no cloud copy yet. You can create an empty cloud copy to enable syncing, or keep cloud sync off.",
    create: "Create an empty cloud copy",
    keep: "Keep cloud sync off",
    confirm: "Create an empty cloud copy for this account? No progress will be uploaded.",
  },
  /**
   * Option 2 (owner decision, 2026-12-04): a never-linked device with progress; the account's cloud copy exists and
   * is completely empty. The message is the confirmation; the button is the explicit choice that uploads.
   */
  fillEmptyCopy: {
    message: "Your account has an empty cloud copy. You can upload this device's saved progress as the cloud copy. Nothing will be merged. If another device adds progress first, this upload will be refused.",
    upload: "Upload this device's progress",
  },
} as const;

export const RECONNECT = {
  empty: {
    message: (n: number) => `The copy stored with your account was deleted since this device last synced, and your account has no cloud copy now. This device still has ${n} saved ${n === 1 ? "item" : "items"}; nothing on it was changed, and nothing was uploaded. Choose what to do.`,
    use: "Use this device's progress as the new cloud copy",
    useConfirmButton: "Upload them",
    keep: "Keep cloud sync off on this device",
    keptNotice: "Cloud sync stays off on this device. Nothing was uploaded, and nothing on this device was changed.",
  },
  exists: {
    message: (n: number, c: number) => `The copy stored with your account was replaced since this device last synced: there is a new cloud copy (${c} ${c === 1 ? "item" : "items"}) from another device. This device still has its own ${n} saved ${n === 1 ? "item" : "items"}. Nothing was merged, and nothing on this device was changed. Choose what to do.`,
    replace: "Replace this device's local progress with the cloud copy",
    replaceConfirm: "Replace this device's saved progress with the cloud copy? A backup file of this device's data will be downloaded first. This website cannot currently restore that backup for you. Your activity history, searches and reading position on this device aren't changed.",
    replaceConfirmButton: "Download a backup and replace",
    keep: "Keep this device's local progress and remain unlinked",
    keptNotice: "This device keeps its own progress and stays unlinked from your cloud copy. Nothing was uploaded, and nothing on this device was changed.",
  },
  cancel: "Cancel",
  replacedNotice: "This device now has the cloud copy. A backup file of its previous data was downloaded first.",
  localChangedNotice: "This device's progress changed after the backup was made, so nothing was replaced. Please try again.",
} as const;

/**
 * The backup offered before "Replace", and the snapshot the engine checks: both read in the same synchronous
 * step, so the backup holds exactly what the replacement may overwrite.
 */
export function backupBeforeReplace(storage: { getItem(key: string): string | null }, now = new Date()) {
  const localSnapshot: Record<string, string | null> = Object.fromEntries(SYNCED_KEYS.map((k) => [k, storage.getItem(k)]));
  const backup = exportDeviceData(storage, now);
  const filename = `ajaysahuphysics-device-backup-${now.toISOString().slice(0, 10)}.json`;
  return { localSnapshot, backup, filename };
}
