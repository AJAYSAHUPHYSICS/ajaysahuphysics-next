import { describe, expect, it } from "vitest";
import { RECONNECT, backupBeforeReplace } from "@/lib/account/reconnect";
import { exportDeviceData } from "@/lib/account/local-data";
import { LOCAL_ONLY_KEYS, SYNCED_KEYS, SYNC_META_KEY } from "@/lib/sync/policy";

// Owner decision O-7 (2026-11-30): the choices an old device is offered, and the backup before "Replace".
// The engine's side (no automatic merge, no stale records) is in sync-engine.test.ts.

describe("the approved choices", () => {
  it("are offered with exactly the owner-approved labels", () => {
    expect(RECONNECT.empty.use).toBe("Use this device's progress as the new cloud copy");
    expect(RECONNECT.empty.keep).toBe("Keep cloud sync off on this device");
    expect(RECONNECT.exists.replace).toBe("Replace this device's local progress with the cloud copy");
    expect(RECONNECT.exists.keep).toBe("Keep this device's local progress and remain unlinked");
  });

  it("the explanations never claim a merge, an upload or a change that didn't happen", () => {
    for (const text of [RECONNECT.empty.message(3), RECONNECT.exists.message(3, 2), RECONNECT.empty.keptNotice, RECONNECT.exists.keptNotice]) {
      expect(text).toMatch(/nothing on (it|this device) was changed/i);
      expect(text).not.toMatch(/\b(merged|combined) (with|into)\b/i);
    }
    expect(RECONNECT.exists.message(3, 2)).toMatch(/Nothing was merged/);
    // Owner-approved, 2026-11-30: says plainly that the site can't restore the backup.
    expect(RECONNECT.exists.replaceConfirm).toBe("Replace this device's saved progress with the cloud copy? A backup file of this device's data will be downloaded first. This website cannot currently restore that backup for you. Your activity history, searches and reading position on this device aren't changed.");
    expect(RECONNECT.replacedNotice).toBe("This device now has the cloud copy. A backup file of its previous data was downloaded first.");
    expect(RECONNECT.empty.message(1)).toMatch(/1 saved item;/);
  });
});

describe("backupBeforeReplace", () => {
  const store = () => {
    const items = new Map<string, string>([
      ["atlas:bookmarks", "[1]"],
      ["atlas:goals", '{"daily-dpp":1}'],
      ["atlas:activity-log", "[\"private\"]"],
      [SYNC_META_KEY, "{\"version\":1}"],
      ["unrelated:other-site", "x"],
    ]);
    return { getItem: (k: string) => items.get(k) ?? null };
  };

  it("snapshots every synced store (null when absent), the stores a replacement may overwrite", () => {
    const { localSnapshot } = backupBeforeReplace(store());
    expect(Object.keys(localSnapshot).sort()).toEqual([...SYNCED_KEYS].sort());
    expect(localSnapshot["atlas:bookmarks"]).toBe("[1]");
    expect(localSnapshot["atlas:study-streak"]).toBeNull();
    for (const k of LOCAL_ONLY_KEYS) expect(k in localSnapshot, k).toBe(false);
  });

  it("the backup is the device's full export (the same as 'Download this device's data'), read in the same step", () => {
    const now = new Date("2026-11-30T10:00:00Z");
    const s = store();
    const { backup, filename } = backupBeforeReplace(s, now);
    expect(backup).toEqual(exportDeviceData(s, now));
    expect(filename).toBe("ajaysahuphysics-device-backup-2026-11-30.json");
    expect(Object.keys(backup.data)).not.toContain("unrelated:other-site");
  });
});
