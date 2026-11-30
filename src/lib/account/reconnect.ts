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
// ─────────────────────────────────────────────────────────────────
import { exportDeviceData } from "@/lib/account/local-data";
import { SYNCED_KEYS } from "@/lib/sync/policy";

export const RECONNECT = {
  empty: {
    message: (n: number) => `The copy stored with your account was deleted since this device last synced, and your account has no cloud copy now. This device still has ${n} saved ${n === 1 ? "item" : "items"}; nothing on it was changed, and nothing was uploaded. Choose what to do.`,
    use: "Use this device's progress as the new cloud copy",
    useConfirm: (n: number) => `Upload this device's ${n} saved ${n === 1 ? "item" : "items"} as your new cloud copy?`,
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
