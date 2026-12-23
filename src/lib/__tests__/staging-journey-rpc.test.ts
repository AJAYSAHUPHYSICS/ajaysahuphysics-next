import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

// Stage 4D (T-33): source rules for the staging journey (supabase/staging/journey.staging.ts, `npm run
// test:staging`), which talks to the real staging project and so never runs in CI. After migration
// 20261130120000 a direct cloud-table write is refused for every student, so a test that expects such a write
// to fail proves nothing about the gate it names. These rules keep the journey honest: each gate is checked
// through push_cloud_rows()/seed_cloud_copy() and their answers, the first upload is an explicit choice (D2),
// and the only direct cloud-table writes left are ones that must be refused.
const ROOT = path.resolve(__dirname, "..", "..", "..");
const src = readFileSync(path.join(ROOT, "supabase", "staging", "journey.staging.ts"), "utf8").replace(/\r\n/g, "\n");
const code = src.replace(/^\s*\/\/.*$/gm, "");
const STUDY = "bookmarks|checklist_items|revision_rounds|mistakes|goals|streaks";

describe("staging journey: written for function-only cloud writes (migration 10)", () => {
  it("never links a device by an automatic merge: no confirmLink; the first upload is the explicit 'use this device' choice", () => {
    expect(code).not.toMatch(/confirmLink|needs-link-confirmation|cloudGeneration:/);
    expect(code).toMatch(/const sync = \(s: Student, storage: Storage, remote: RemoteStore = supabaseRemote\(s\.client, s\.id\), reconnect\?: ReconnectChoice\) => syncOnce\(\{ remote, userId: s\.id, storage, enabled: true, reconnect \}\);/);
    expect(code).toMatch(/expect\(asked\)\.toMatchObject\(\{ status: "needs-reconnect-choice", cloud: "empty", situation: "never-linked" \}\);/);
    expect(code).toMatch(/situation: "never-linked" \}\);\s*expect\(await Promise\.all/);
  });

  it("checks every gate through the write function's own answer, not a direct write", () => {
    expect(code).toMatch(/expect\(await goal\("during-kill"\)\)\.toBe\("not-allowed"\);/);
    expect(code).toMatch(/expect\(await goal\("after-withdrawal"\)\)\.toBe\("not-allowed"\);/);
    expect(code).toMatch(/expect\(await goal\("before-new-copy"\)\)\.toBe\("not-seeded"\);/);
    expect(code).toMatch(/expect\(r\.status\)\.toBe\("generation-changed"\);/);
    expect(code).toMatch(/expect\(over\.error\?\.code\)\.toBe\("54000"\);/);
    expect(code).toMatch(/expect\(afterRequest\.status\)\.not\.toBe\("pushed"\);/);
    expect(code).toMatch(/const r = await pushRows\(B, t, \[row\]\);\s*expect\(r\.error, JSON\.stringify\(row\)\.slice\(0, 80\)\)\.toBeTruthy\(\);/);
  });

  it("the only direct cloud-table writes left are ones that must be refused", () => {
    const direct = [...code.matchAll(new RegExp(`\\.from\\(\\s*["'](${STUDY})["']\\s*\\)\\s*\\.(insert|upsert|update)\\(`, "g"))];
    expect(direct.length).toBe(3); // anonymous insert, B updating A's rows, B inserting as A
    expect(code).toMatch(/anon\.from\("bookmarks"\)\.insert\([^;]*;\s*expect\(ins\.error\)\.toBeTruthy\(\);/);
    expect(code).toMatch(/B\.client\.from\("goals"\)\.insert\(\{ user_id: A\.id[^;]*;\s*expect\(forged\.error\)\.toBeTruthy\(\);/);
    expect(code).toMatch(/B\.client\.from\("mistakes"\)\.update\(\{ note: "hacked" \}\)[\s\S]{0,200}expect\(still\?\.note\)\.not\.toContain\("hacked"\);/);
    // The helper used by every other direct-write check requires the privilege refusal (42501).
    expect(code).toMatch(/const directWriteRefused = async \(s: Student, table: string, row: Record<string, unknown>\) => \(await s\.client\.from\(table\)\.insert\(row\)\)\.error\?\.code === "42501";/);
  });

  it("is current with migrations 7 and 8: only the app's own consents, no age rule, no terms", () => {
    expect(code).toMatch(/import \{ SELF_CONSENT_KINDS \} from "@\/lib\/account\/profile-consent";/);
    expect(code).toMatch(/for \(const kind of SELF_CONSENT_KINDS\) \{/);
    expect(code).not.toMatch(/["']terms["']\s*,/); // never records a Terms of Use consent
    expect(code).not.toMatch(/not-available-for-under-18|age_band: "18-plus"/);
    expect(code).not.toMatch(/consents"\)\.insert\(\{[^}]*recorded_at/);
    expect(code).toMatch(/update\(\{ age_band: "under-18" \}\)[\s\S]{0,300}expect\(p\?\.sync_enabled\)\.toBe\(true\);\s*expect\(\(await B\.client\.rpc\("enable_sync"\)\)\.data\)\.toBe\("enabled"\);/);
  });

  it("follows the deletion gate (migration 3) without ever changing it", () => {
    expect(code).toMatch(/deletionGateOpen = cfg\.account_deletion_enabled === "true";/);
    expect(code).not.toMatch(/update\(\{ value: [^}]*\}\)\.eq\("key", "account_deletion_enabled"\)/);
    expect(code).toMatch(/if \(deletionGateOpen\) ctx\.skip\(\);[\s\S]{0,200}toMatch\(\/deletion-disabled\/\);[\s\S]{0,120}count\("deletion_requests", A\.id\)\)\.toBe\(0\);/);
    expect(code).toMatch(/if \(!deletionGateOpen\) ctx\.skip\(\);/);
    // The only app_config write left is the adult switch for the run, restored in afterAll.
    const writes = [...code.matchAll(/from\("app_config"\)\.update\(\{ value: [^}]*\}\)\.eq\("key", "([a-z_]+)"\)/g)].map((m) => m[1]);
    expect(new Set(writes)).toEqual(new Set(["adult_sync_permitted"]));
  });

  it("covers the Stage 4D journeys: D2, a real seed race, the 1 MB limit through the provider", () => {
    expect(code).toMatch(/situation: "seed-race"/);
    expect(code).toMatch(/near-limit seed through the provider/);
    expect(code).toMatch(/toEqual\(\{ status: "payload-too-large" \}\)/);
  });
});
