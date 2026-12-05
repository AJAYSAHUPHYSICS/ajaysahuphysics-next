# Phase 2 release tracker

**This is the single authoritative Phase 2 tracker.**
- [`PHASE_2_COMPLETION_AUDIT.md`](PHASE_2_COMPLETION_AUDIT.md) is a dated snapshot (2026-11-23, 01:35 UTC).
- The release notes, runbook and rollback are in [`PHASE_2_RELEASE.md`](PHASE_2_RELEASE.md).

- A whole-project master audit snapshot of 2026-11-25 was proposed in #28. #28 was **closed unmerged on 2026-12-03 as a superseded snapshot**; its branch `docs/atlas-master-project-audit` is kept. The current findings are in "Audit findings (2026-12-03)" below.

Last updated 2026-12-04 (T-33, Stage 4D implemented on branch `feat/t33-stage-4d-sync-client` and verified locally; not merged. Earlier: the post-merge cleanup after #31; audit reference: the Project ATLAS master audit of 3 December 2026). No legal approval, production database change or production readiness is claimed anywhere in this file.

## Live status (current: 2026-12-03)
**Overall: RELEASE-INCOMPLETE.** Phase 2 is the complete scope: student accounts, verified email, account management, cloud sync, security, privacy and deletion (owner decision H, reaffirmed 2026-11-25).

**Current (2026-12-03). This block is authoritative.** The dated updates below it are historical; where they disagree, this block applies.
- **Current production deployment (the only current entry):** `main` = production = `542db12c7e142d2c8c8cb424cb5df884667d40a8`.
  - This is the merge commit of #31 (regular merge commit, merged 2026-12-03 09:27 UTC; documentation only: it changed only this tracker and `PHASE_2_RELEASE.md`). Its automatic deploy run `47076261676` succeeded on 2026-12-03 (`deploy` 09:28:56 UTC). The live site was not separately checked after that run.
  - **Last application change:** `ad1f41e8573007c561ffe30dbedec6f1040eb952`, the merge commit of #30: a regular merge commit, merged 2026-12-01 10:02 UTC on the owner's authorisation.
    - The tested PR head was `4f13d8325c0e7c7e8053447480fe90c71521c5b3`. The merge commit's tree is identical to it (tree `4dd5094`). `ci`, `db-concurrency`, `e2e-firefox` and `e2e-webkit` all passed on that head.
    - Deploy run `46622503285` succeeded on 2026-12-01: `build` finished 10:03:45 UTC, `deploy` 10:03:57 UTC.
- **Production verification (2026-12-01):** completed, read-only, in headless Chrome at desktop width and at 390 px. No sign-in and no account was created.
  - **Result:** the live site behaves as expected; no critical or major issue was found.
  - `/privacy/`: the paragraph changed by #30 is live.
  - `/account/`: "Cloud copy of your progress: Not available yet". No login, sign-up or account control, and no Supabase client loaded.
  - `/auth/callback/` and `/auth/reset-password/`: load, and show their safe no-code states. When framed, both hide their controls (F8 interim guard).
  - Those four pages: 0 console errors and 0 failed requests; Google Analytics isn't configured on `/auth/` pages; no horizontal scroll at 390 px.
  - **Minor observation, still open:** the auth pages' wording "Log in from the menu instead" (callback) and "when you log in" (reset-password) refers to a login control that is hidden while `ACCOUNTS_UI_ENABLED = false`. It predates #30, and only shows on a direct visit.
  - **Not verified:** signed-in journeys; real Safari or iOS devices.
- **Migrations (ten). A merged migration file is not an applied migration.** Three separate states:
  - **`main` (repository):** all ten migration files are present. Migrations 8–10 arrived with #30 (`ad1f41e`, 2026-12-01).
  - **Staging** (`wtuifivaxnhdnfwjsayk`): migrations 1–7 applied (6 and 7 on 2026-11-27). **8, 9 and 10 not applied.**
  - **Production:** **none applied** in the new project `fuznyurpfqgjricivopd`, nor in the current project `dykhwagloqxawgfkmjmc`.
  - **Migration 10 stays blocked until Stage 4D is implemented and verified** (T-33). Because `main`'s migrations directory now holds 8–10, any `db push` must come from a directory that stops at the approved migration, with a dry run listing exactly the intended ones.
- **Stage 4D** (T-33): **IMPLEMENTED on branch `feat/t33-stage-4d-sync-client` and verified locally (2026-12-04), including PGlite with migrations 1–10. Not merged; not verified on staging; migration 10 is still applied nowhere.** *(Until 2026-12-04: NOT STARTED.)*
- **Switches:** both feature flags remain **OFF**: `CLOUD_SYNC_ENABLED = false` (`src/lib/sync/policy.ts`) and `ACCOUNTS_UI_ENABLED = false` (`src/lib/auth/accounts-ui.ts`), checked on `main` at `ad1f41e`. Every `app_config` switch stays `'false'`.
- **Not authorised:**
  - production Auth configuration (T-10, outstanding);
  - any migration on staging or production;
  - the production cutover (T-30);
  - accounts UI or cloud-sync activation (T-21, T-23).
- **Open PRs:** #32 only (the post-merge cleanup of this tracker and `PHASE_2_RELEASE.md`; **open**, pending owner review and merge approval). #31, the 2026-12-03 status update, was **merged** on 2026-12-03 as `542db12`. #28 was **closed** on 2026-12-03 as a superseded snapshot, unmerged; its branch is kept.
- **New findings (2026-12-03):** see "Audit findings (2026-12-03)" below (T-34 to T-36, plus T-10, T-28 and T-33).

**Update (2026-12-01; historical, written before the #30 merge; superseded by the 2026-12-03 block above).**
- **Deployment (historical):** `main` = production = `328e87a` (#25, merged 2026-11-27; deploy run `45952588959`, success). Before it: `b9527e2` (#29; run `45581909462`). No live-journey check is recorded for either.
- **Migrations: ten.**
  - Seven were then on `main`; migrations 8–10 were then in #30 (open at the time; merged 2026-12-01).
  - Staging: 1–7 applied (2026-11-27). Production: none in either project. Migrations 8–10 aren't applied anywhere.
- **#30** (then head `a9df9f5`, pushed; not merged at the time):
  - F-01 is fixed in code: a recorded withdrawal deletes the cloud copy in the same transaction (T-31);
  - migration 10 adds atomic seeding and function-only cloud writes (Stages 4B, 4C, 4C.1; T-32).

  GitHub Actions on `a9df9f5`: `ci`, `db-concurrency` (migration 9 suite 22/22, migration 10 suite 34/34), `e2e-firefox` and `e2e-webkit` all passed. **Nothing in #30 is verified on Supabase staging or in production.**
- **Stage 4D** (the client for migration 10): **NOT STARTED** (T-33). **Gate: migration 10 must not be applied to staging or production until Stage 4D is implemented and ready.**
- **Switches:** `CLOUD_SYNC_ENABLED = false`, `ACCOUNTS_UI_ENABLED = false`, and every `app_config` switch `'false'`. Cloud sync isn't production-ready.
- **Deployment (historical, 2026-11-25; superseded):** `main` = production = `b3f7168` (#26, this tracker's reconciliation, squash-merged 2026-11-25 07:45 UTC; deploy run `45570635616`, success, with both its `build` and `deploy` jobs). Before it: `b18b62e` (#27; deploy run `45378204301`, 2026-11-24).
  - #27 changed only the staging guard, its script and tests; #26 changed only `README.md` and two files in `docs/`. So no page changed in either.
  - The live journeys were last run after `0244587` (2026-11-23): seven tools 14/14, hidden login 15/15, 0 console errors, and no Supabase request reached production.
  - After #27 and #26, only the site's reachability was re-checked (HTTP 200 on `/`, `/privacy/` and `/dashboard/`, 2026-11-25). **That's not a live-journey check.**
- **Live behaviour:** login is hidden (H1), account deletion shows as not set up, and cloud sync is off (`CLOUD_SYNC_ENABLED = false`).
- **Supabase projects:**

  | Project | Ref | Role | Phase 2 schema |
  |---|---|---|---|
  | Staging | `wtuifivaxnhdnfwjsayk` | Rehearsal, synthetic data only | Migrations 1–7 applied (6 and 7 on 2026-11-27; "Staging verification (2026-11-27)" below). Migrations 8–10 not applied |
  | Current production | `dykhwagloqxawgfkmjmc` | The project the live site's build points at | **None.** The owner's read-only inventory (2026-11-24) found an older legacy schema that isn't in git, with no application rows and no Storage objects. It has existing Auth accounts from before 2026-11-22; public sign-ups stay on (decision B) |
  | **New production** | `fuznyurpfqgjricivopd` | Destination for the Phase 2 database | **None.** The owner's read-only inventory (2026-11-24) found only the platform function `public.rls_auto_enable()` |

  **Fresh start (owner decision, 2026-11-24):** the Phase 2 schema is created in the new project from the repository migrations. **No old Auth account and no data is copied** (there's no application data to copy), so existing account holders register again. The site then switches projects by changing its two Supabase GitHub secrets (the cutover, T-30). The current project is only read until its retirement, which needs its own approval; it must never be deleted otherwise.
- **Privacy notice:** `/privacy` is a labelled draft, `noindex`, outside the sitemap.

Statuses: COMPLETED · IN PROGRESS · BLOCKED · AWAITING OWNER APPROVAL · POST-LAUNCH · NOT STARTED. COMPLETED means done and verified with the evidence shown. Work that is only prepared, documented or merged is not COMPLETED.

| ID | Workstream | Status | Owner | Dependency | Evidence | Next action |
|---|---|---|---|---|---|---|
| T-01 | Release baseline: `main` = deployed | COMPLETED | — | — | **Current (2026-12-03):** `542db12` (#31 merge commit, documentation only) = deploy run `47076261676` (success, 2026-12-03). **Last application change:** `ad1f41e` (#30 merge commit) = deploy run `46622503285` (success, 2026-12-01); live site verified 2026-12-01 (Live status). Earlier: `b3f7168` (#26) = deploy run `45570635616` (success, 2026-11-25); site reachable 2026-11-25. Before it: `b18b62e` (#27) = run `45378204301`; `0244587` = deployment `7995693613` | Re-check after every merge |
| T-02 | Seven student tools, local-first | COMPLETED | — | — | Live 14/14 after the `0244587` deploy (2026-11-23); #27 and #26 changed no page. E2E 90/90 in Chrome, Edge, Firefox and WebKit on the combined tree of #19–#24 (2026-11-23) | — |
| T-03 | Seven tools: browsers beyond Chrome | COMPLETED (engine level) | — | — | #23 merged (`86e3d59`). Firefox 157 and WebKit 27.2 at E2E 90/90; keyboard 22/22 and 15/15 (12 skipped: 5 H1, 7 Tab-to-link). Non-required `e2e-firefox` and `e2e-webkit` CI on every PR. **Not covered:** real Safari on macOS or iOS | — |
| T-04 | Documentation reconciled with the release | IN PROGRESS | Owner (merge the post-merge cleanup) | — | **Update (2026-12-01):** #25 (with `supabase/README.md`) was merged on 2026-11-27. #30 reconciles this tracker, `PHASE_2_RELEASE.md`, `supabase/README.md` and `README.md` with migrations 8–10 (commit `e190fca`, committed and pushed to `feat/account-profile-consent` on 2026-12-01). #19 merged (`0244587`). This tracker, `PHASE_2_RELEASE.md` and `README.md` were reconciled in #26, **merged** 2026-11-25 as `b3f7168`. Their status lines then still described #26 as open; a later tracker correction fixed that. *(Historical, 2026-11-25: `supabase/README.md` (#25) and the master audit (#28) were then still unmerged.)* *(2026-12-01, historical: #25 merged on 2026-11-27; then still unmerged: #28 and #30.)* **Current (2026-12-03):** #30, with that reconciliation, was **merged** on 2026-12-01 as `ad1f41e` and deployed (run `46622503285`). This 2026-12-03 status update of this tracker and `PHASE_2_RELEASE.md` is #31, **merged** on 2026-12-03 as `542db12` (regular merge commit; automatic deploy run `47076261676`, success). Its own status lines still described it as open; the post-merge cleanup corrects them. #28 (the master audit snapshot of 2026-11-25) was **closed** on 2026-12-03 as superseded, unmerged; its branch is kept | Merge the post-merge cleanup (separate owner approval); then COMPLETED |
| T-05 | Privacy notice: accurate statements | COMPLETED | — | — | #20 merged (`b238489`); live `/privacy` shows both corrected sentences, still a labelled draft, `noindex`, outside the sitemap | Update it for accounts and cloud sync before activation (T-24) |
| T-06 | Legal review (F12) | POST-LAUNCH | Owner, counsel | — | Owner decision I: formal counsel review after launch. A dispatch-ready question set (L-1 to L-20) is held privately. **Not legally approved**; a known, owner-accepted risk | Engage counsel after launch |
| T-07 | F10: read-only inventory tooling and procedure | COMPLETED | — | — | #21 merged (`6d39449`): `schema_inventory.sql` (10 tests); runbook 9, C.1a–C.1d. Read-only first line verified on staging | — |
| T-08 | Production read-only inventories (both projects) | COMPLETED | — | — | Decision C. Run by the owner on 2026-11-24 in each project's dashboard SQL editor, read-only, with the ref typed in; results reviewed privately. Current production: a legacy schema, 0 application rows, 0 Storage objects. New production: only `rls_auto_enable()`. The comparison found 0 blockers and 0 conflicts for a fresh start | Re-run the new project's inventory immediately before the first migration (runbook 9) |
| T-09 | Production backup | NOT STARTED (optional, at retirement) | Owner | Retirement of the current project | Decision D predates the fresh start. With nothing to copy, the migration needs no backup. A backup of the current project is an optional safeguard before its retirement, decided then. Any connection method that creates a temporary production role still needs its own approval | Decide at retirement |
| T-09b | Restore rehearsal | POST-LAUNCH | Owner (separate approval) | T-09 | Owner decision E | — |
| T-10 | F3: the **new production project's** Auth settings ("Confirm email" on; redirect URLs, Site URL, password minimum 10) | AWAITING OWNER APPROVAL | Owner | — | Decision K makes verification mandatory. **"Confirm email" must be on before #25 is merged and before any production migration**: while it's off, Supabase confirms new users automatically at sign-up, so "verified" wouldn't prove the address for new accounts. Changing the setting needs explicit authorisation. **Still outstanding and not authorised (2026-12-03)** | Authorise the F3 checklist (runbook 9, A.1); then read the setting back to verify it |
| T-11 | Public sign-ups | COMPLETED (kept on, current project) | — | — | Owner decision B: keep public sign-ups enabled on the current project; no change made. The new project's sign-up setting is part of T-10 | — |
| T-12 | `delete-account` function in the new project, with the gate off | AWAITING OWNER APPROVAL | Owner | T-10 | Not in the approval register: the Edge Function deployment, and the `ATLAS_DELETION_SWEEP_SECRET` secret. Neither production project has any Edge Function today. It must come **before** the migrations | Approve the deployment and the secret |
| T-13 | Migrations in the new project: ten, each separately approved (below) | AWAITING OWNER APPROVAL (each) | Owner | T-10, T-12; #30 merged for the eighth to tenth (done: `ad1f41e`, 2026-12-01); **T-33 (Stage 4D) implemented and verified for the tenth** | 0 of 10 in either production project. Staging: 7 of 10 (see "Staging verification (2026-11-27)"). The eighth to tenth are **on `main` as files only** (#30, `ad1f41e`) and **not applied anywhere**. A private approval package exists (it predates migrations 7–10) | Approve each, then run them consecutively in one window; without Stage 4D, stop after the ninth |
| T-14 | Least privilege on `deletion_log_id_seq` | COMPLETED on staging · production in T-13 | — | — | #22 merged (`561cb22`). **Applied to staging 2026-11-23** (decision F): fresh dry run listed only it; only that grant changed; `nextval` as a student denied (42501); the deletion log is still written; consent inserts work; `test:staging:release` 63/63; staging left with 0 users and every switch `'false'` | Production with T-13 |
| T-15 | Deletion sweep workflow configured | NOT STARTED | Owner (variables, secret) | T-13 | `deletion-sweep.yml` inert; 0 repository variables | Runbook 9, C.2.5 |
| T-16 | Deletion verification: staging, gate open (stage 1) | COMPLETED | — | — | `test:staging:deletion-gate` 38/38 on 2026-11-22 | — |
| T-17 | Deletion verification: production stages 2–5 | BLOCKED | Owner (approval at each stage) | T-15 | None | Runbook 9, C.3 |
| T-18 | Export pending deletions before a database rollback | COMPLETED | — | — | #24 merged (`bc9a960`): read-only export with a content-integrity ack; the rollback locks both tables and refuses unless the ack matches; 17 tests; staging, guard-only, synthetic data | — |
| T-19 | F7: analytics and CAPTCHA build switches | AWAITING OWNER APPROVAL | Owner | — | Switches work in code; not wired into `deploy.yml` | Approve a workflow PR |
| T-20 | F8: frame protection and security headers | AWAITING OWNER APPROVAL | Owner (hosting) | — | GitHub Pages sends only HSTS | Hosting decision, or the interim in-page guard |
| T-21 | Accounts UI activation | BLOCKED (not authorised, 2026-12-03) | Engineering, then launch | T-10, T-13, T-22, T-24 | Decision H keeps it in scope; decision L authorises launch once the technical gates pass. `ACCOUNTS_UI_ENABLED = false` | Activate after the gates |
| T-22 | E1: the 7 email checks | BLOCKED | Engineering (inbox) | T-10 | None recorded | Run on staging, then on production |
| T-23 | Cloud sync (every student; no age limit since decision P) | BLOCKED (not authorised, 2026-12-03) | Engineering, then launch | T-10 ("Confirm email" on), T-13 (all ten migrations, including #25's and #30's), T-33 (Stage 4D), T-21 | Decision H. `CLOUD_SYNC_ENABLED = false`; switches `'false'`. Activation needs the `adult_sync_permitted` switch (a historical name: it covers every student), a production database write. There is no separate under-18 track (T-23b superseded) | Activate after these gates |
| T-23b | Cloud sync for under-18s | **SUPERSEDED** by decision P (2026-11-26) | — | — | Historical: under decision O (2026-11-23), under-18 sync was to stay blocked until a verified parental-consent process existed (`minor_sync_permitted` plus `parental_consent_verified()`). Decision P removed every age rule: migration `20261126000000` (#25, merged as `328e87a`; applied to staging 2026-11-27, not in production) drops `parental_consent_verified()`, gives `sync_allowed()` and `enable_sync()` no age rule, and refuses any new parental consent from every role (`consents_no_parental`). `minor_sync_permitted` and `profiles.age_band` remain, but no access rule or sync check uses either (the staging scripts still require `minor_sync_permitted` to be `'false'`; `age_band`, if set, appears in the student's own export). A product decision; whether a parental-consent process is legally needed hasn't been reviewed by counsel (F12 below; decision I) | None |
| T-24 | Privacy notice and consent screens for accounts and sync | IN PROGRESS | Engineering | — | Decision J: approved before launch. The live notice is an accurate draft for the dormant platform; it doesn't yet describe live accounts and sync. #30 (merged 2026-12-01, `ad1f41e`): the cloud-copy label and the `/privacy` paragraph say what is copied and what a withdrawal does; the owner approved that wording on 2026-11-28, and the paragraph was verified live on 2026-12-01. It's owner-reviewed wording, not legal approval (T-06) | Update the notice; check the consent flow on staging |
| T-25 | Production target and access | COMPLETED (target decided) · access NOT VERIFIED | Owner | — | 2026-11-23: the owner confirmed the project the live site uses. **Superseded 2026-11-24:** the Phase 2 database goes to the new project `fuznyurpfqgjricivopd` (fresh start; Live status). The CLI's access to the new project hasn't been checked. Nothing has been run against either production project except the owner's read-only inventories | Verify CLI access to the new project, read-only, when its first approved step comes |
| T-26 | Verified email required for cloud sync (decision K), and the M1 sync fix | COMPLETED on `main` (`328e87a`, 2026-11-27) and staging · production in T-13 | Owner (T-10, then T-13) | T-10 | **Update (2026-12-01):** #25 was merged on 2026-11-27 as `328e87a` and deployed (run `45952588959`), so migrations 6 and 7 and the M1 fix are on `main`; both migrations were applied to staging the same day (T-29). T-10 is still awaiting approval: production "Confirm email" must be on before the production migrations and activation. The rest of this entry is the pre-merge record. #25, migration `20261124000000`. **Unverified accounts can neither read nor write** cloud-sync rows: the SELECT policies require `email_verified()`; the INSERT and UPDATE policies call `sync_allowed()`, which requires it. Export and deletion stay available. `db-verified-email.test.ts`: 15 tests. **M1** (`2f2a9d9`): hidden or missing cloud rows never delete device data. The engine proceeds only on an explicit `sync_allowed() = true`, and stops with `cloud-incomplete` when an agreed record is missing; 9 regression tests, 8 of which fail without the fix. **The M1 fix isn't on `main`, so sync must not be enabled from `main` as it stands.** Staging: not applied. **Known limitation (owner decision M):** existing Auth accounts are trusted as they stand | T-10, then the production migrations in T-13 |
| T-27 | Staging guard: allow only the staging project | COMPLETED | — | — | #27 merged (`b18b62e`): `guard.mjs` is an allow-list; both production refs are refused by name, even when "confirmed". `staging-guard.test.ts`, `staging-env.test.ts` | — (the CLI path is outside the guard: check the linked ref by hand) |
| T-28 | Staging: function ownership and rollback prerequisites | **NOT VERIFIED** (outstanding, 2026-12-03) | Owner (runs a read-only query) | — | The one attempt (2026-11-24) returned no usable result. A read-only query (revision 4) is prepared, not run; still no recorded result as of 2026-12-03. It checks the owners, `search_path`, EXECUTE grants, the six `_own_select` policies and the rollback's needs | Owner runs it in the **staging** SQL editor and shares the result |
| T-29 | Migration 6 on staging, and a `test:staging:verified-email` check | COMPLETED (staging) | — | — | Migrations 6 and 7 applied to staging on 2026-11-27 after the 2026-11-26 dry run; `test:staging:verified-email` 38/38 and `test:staging:release` 63/63 ("Staging verification (2026-11-27)" below). T-28's result isn't recorded | — |
| T-30 | Cutover: point the site at the new project | NOT STARTED (not authorised, 2026-12-03) | Owner (approval) | T-13 verified | Change `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` (record the current values privately first), redeploy, check the live site | Approve the cutover |
| T-31 | Decision J: withdrawal deletes the cloud copy; consent cap; lock order; cloud generation; **F-01** | **MERGED** (#30, `ad1f41e`, 2026-12-01; migration files on `main`) · staging NOT APPLIED · production NOT APPLIED | Owner (staging approvals) | — (`main` merged into #30 as `ae21eae`) | Migrations `20261126100000` and `20261127000000` and their rollbacks. **F-01 fixed in code** (owner decisions O-1 to O-7, 2026-11-30; commit `e348389`): recording a cloud-copy refusal for the current notice version deletes the cloud copy in the same transaction, by any role and route, or isn't recorded; `withdraw_cloud_copies()` deletes before it records; the consent cap locks the profile row first. In the app: a confirmation before the deletion, "Keep my cloud copy" cancels the whole save, and safe first- and later-device reconnect choices (a backup is downloaded before replacing a device's progress). Verified: PGlite; disposable local PostgreSQL 17 (`db-withdraw-concurrency.test.ts` 22/22); GitHub Actions on `a9df9f5` (`db-concurrency` 22/22; `ci`, `e2e-firefox`, `e2e-webkit` passed). **Staging: not applied. Production: not applied.** *(The status before 2026-12-01 was "AWAITING OWNER APPROVAL (merge #30)".)* | Merge done (2026-12-01). Next, each separately approved: the staging dry run and apply of migrations 8 and 9 only, from a directory that stops at the ninth; and a staging check of the withdrawal that never enables sync |
| T-32 | Migration 10: atomic cloud seeding and function-only cloud writes (Stages 4B, 4C, 4C.1) | **MERGED** (#30, `ad1f41e`, 2026-12-01; file on `main` only) · **NOT APPLIED anywhere** · **BLOCKED until T-33 is implemented and verified** | Owner | T-31 | Owner decisions D1, D3a, D4, D5a, D8 (2026-11-30). D2, approved the same day and listed in `d8f874d`'s commit message, is client-side work recorded under T-33; migration 10 doesn't implement it. Commits `d8f874d` (Stage 4B and 4C: `20261130120000_seed_cloud_copy.sql`, its rollback, tests) and `a9df9f5` (Stage 4C.1: `db-concurrency` runs both suites). `seed_cloud_copy()` (one transaction; one device wins; retries recognised); `push_cloud_rows()` (refused for a stale generation or an unseeded copy); 1 MB payload limit (provisional, D5a); students lose direct INSERT and UPDATE on the six cloud tables. Rollback `seed_cloud_copy_down.sql` is step 1 of six and refuses while sync is on. Verified: PGlite (`db-seed-cloud-copy.test.ts`, 31); disposable local PostgreSQL 17 (`db-seed-concurrency.test.ts` 34/34); GitHub Actions on `a9df9f5` (`db-concurrency` 34/34). **Not applied anywhere.** Open before activation: the 1 MB limit is below the largest account the schema allows (decision needed, informed by staging). *(The status before 2026-12-01 was "AWAITING OWNER APPROVAL (merge #30)".)* | Merge done (2026-12-01). Apply nowhere until T-33 is implemented and verified |
| T-33 | Stage 4D: the client for migration 10 (sync engine uses `seed_cloud_copy()` and `push_cloud_rows()`; staging checks updated) | **IMPLEMENTED · VERIFIED LOCALLY (PGlite, migrations 1–10)** · NOT MERGED · NOT VERIFIED ON STAGING (2026-12-04) | Owner (review; then commit and PR approvals; then the staging approvals) | T-32 | **Implementation (2026-12-04, branch `feat/t33-stage-4d-sync-client` from `9590935`; owner authorisation of the same day, with decisions: ask before creating an empty copy; refuse a copy over 1 MB; keep a pending seed id across reloads; PGlite verification before requesting migration 10 on staging; D6 wording recovered, never invented):**<br>1. **Writes only through the functions:** `supabase-remote.ts` calls `push_cloud_rows()` (with the device's generation) and `seed_cloud_copy()`; no direct cloud-table write remains. Every answer is checked: only "pushed" and "seeded" count as success; every refusal is returned; anything unrecognised is an error. Errors carry the operation and SQLSTATE, never row contents.<br>2. **D2:** `needs-link-confirmation`, `confirmLink` and the "Add this device's progress to my account" button are removed. A never-linked device with progress gets the choices (no copy: upload as the new copy, or keep sync off; a copy exists: replace after a backup, or stay unlinked). A device with no progress and no copy is asked before an empty copy is created. Nothing is merged unasked.<br>3. **Wording:** D6-1 to D6-4 (2026-11-30) and A and B (2026-12-04), exactly as approved (`SYNC_WORDING`, compared character for character in tests). D6-1 is the confirmation for every upload as a new copy.<br>4. **Deadlock retry:** only SQLSTATE `40P01`, at most 4 attempts, growing jittered waits (`retry.ts`). A seed is retried with the same seed id.<br>5. **Byte-based size:** `payload.ts` measures the jsonb text size PostgreSQL counts (equal to `octet_length(jsonb::text)` in PGlite tests); pushes are split under 900,000 bytes and 200 rows; a seed over 1,048,576 bytes is refused before sending (D6-2).<br>6. **Generations and seeding:** one atomic seed; the device links to the generation the database returns; a pending seed (`atlas:sync-pending-seed`) is written first, and a lost answer is recognised after a reload by `cloud_seed_id`, never re-sent. A push refused as "generation-changed" or "not-seeded" stops at once, leaves the device and its sync record unchanged, and re-evaluates, which asks instead of merging.<br>7. **Staging scripts:** the journey, release and verified-email checks use the functions and check their answers (a direct write is refused for every student now, so it no longer proves a gate). New journeys: D2, a real seed race, a stale generation, the 1 MB limit, and a near-1 MB seed through the provider (D5a's open measurement). Not run (staging has migrations 1–7).<br>**Local verification (2026-12-04):** `npm test` 1,012 passed, 55 skipped (baseline 935 / 53); after the owner review fixes: 1,014 passed, 57 skipped (the two new skips are L3 and L4, real PostgreSQL); after Option 2: 1,042 passed, 62 skipped, 0 failed (the five new skips are M1–M5, real PostgreSQL), build and build-output checks pass, E2E 90/90 and keyboard 22/22 in Chrome and Firefox 157; PGlite with migrations 1–10, the real engine and `supabaseRemote()`: 16/16 (`db-sync-engine-rpc.test.ts`); `tsc` and lint exit 0; static build and build-output checks pass; E2E 90/90 in Chrome, Firefox 157 and WebKit 27.2 (keyboard 22/22, 22/22 and 15/15). **Known limitation (D2, by design):** a never-linked device with progress can't upload into an existing copy, even an empty one; its choices are to replace or stay unlinked. *(Owner review of 2026-12-04: decided, Option 2, below.)*<br>**Owner review fixes (2026-12-04, same branch, not committed):**<br>a. **Concurrent row limits (data integrity):** `push_cloud_rows()` took the profile row `FOR SHARE`, so two pushes ran side by side and each row-limit count (`atlas_row_cap`, no lock of its own) missed the other's uncommitted rows: a student at 49 goals could end with 51. Migration 10 (never applied anywhere) now takes it `FOR NO KEY UPDATE`, like the seed: a student's writes run one at a time, every count sees every committed row, and two pushes can't deadlock each other. No limit changed. Structure rule updated (both functions, no `for share`).<br>b. **Staging journey current with migrations 3, 7 and 8:** only the `privacy` and `cloud-sync` consents (as the app records them; no `terms`), a profile with no age band, the under-18 check replaced by "no age rule" checks, the export's consent count corrected, and the deletion checks follow the deletion gate as configured (read only; gate `'false'`: the request and the function must refuse and nothing is deleted). New source rules in `staging-journey-rpc.test.ts`.<br>c. **Real-PostgreSQL scenarios** in `db-seed-concurrency.test.ts`, run only in CI's `db-concurrency` job (no local server): **not run yet; must pass in the PR's CI** before the implementation counts as verified. L1 (same rows, same order: the second waits at the profile row), L2 (opposite orders: no lock cycle, no `40P01`; it replaces the earlier provoked-deadlock scenario, which the new lock makes impossible), L3 (one goal each at 49 of 50: the second is refused with `54000`, exactly 50 remain), L4 (two goals each at 48: the second push refused as a whole; an update at the limit still works).<br>**Option 2: upload into an existing empty cloud copy (owner decision 2026-12-04, APPROVED; implemented on the same branch, not committed):** resolves the D2 limitation above for the narrow case it names. A **never-linked** device with progress, whose account's cloud copy **exists and is completely empty**, may upload its progress into that copy. This is not a merge: nothing in the cloud is deleted, overwritten or combined.<br>• **Database:** a separate function, `fill_empty_cloud_copy(expected_generation, seed_id, cloud_copy)` (migration 10, edited in place: applied nowhere; repository policy forbids editing only applied migrations). `seed_cloud_copy()` is unchanged and still refuses "already-exists". Same first step as seed, push, withdrawal and purge: the profile row `FOR NO KEY UPDATE`, so the emptiness check and the inserts are one atomic step. In order: a repeated seed id returns "filled" (replayed) before anything else; "not-allowed"; "not-seeded" (no copy: use the seed); "generation-changed" (not the copy the device looked at); "not-empty"; "payload-too-large" (1 MB); then the rows, validated as for a seed (no tombstones); `cloud_seed_id` becomes the fill's id and the copy gets a **new generation** (`cloud_seeded_at` unchanged). Refusals write nothing. EXECUTE: `authenticated` only; dropped by both rollbacks; listed in the schema inventory.<br>• **"Completely empty":** no row for the student, live or tombstone, in ANY of the six cloud-copy tables: `bookmarks`, `checklist_items`, `revision_rounds`, `mistakes`, `goals`, `streaks`, the same tables the seed checks and withdrawal deletes. Not checked (not cloud progress): `profiles` (the copy's metadata), `consents`, `deletion_requests`, `deletion_log`, `deletion_rate`, `app_config`.<br>• **Client:** a distinct choice, `upload-to-empty-copy`, and a distinct result, `needs-reconnect-choice` with cloud `"empty-copy"`, offered only when the device has never linked, has progress, and its fresh pull of the copy returns no row in any table. The pass looks again before acting; if the copy isn't empty any more, the student gets the existing choices and nothing is sent. The database's answer decides: a refusal ("not-empty", "generation-changed", "not-seeded") clears the pending record, links nothing and looks again, which shows the existing safe choices. Only "filled" links the device, with the generation the database returned. Pending seed id across reloads, the 1 MB limit and the `40P01` retry (same seed id) are the seed's.<br>• **Wording (approved, exact):** the notice "Your account has an empty cloud copy. You can upload this device's saved progress as the cloud copy. Nothing will be merged. If another device adds progress first, this upload will be refused." and the button "Upload this device's progress", next to the existing "Keep this device's local progress and remain unlinked". The message is the confirmation and the button the explicit choice; there is no second dialog, since no other text was approved. Never shown for a copy holding anything: that keeps the existing choices (replace after a backup, or keep and stay unlinked).<br>• **Races:** a push that commits first makes the fill "not-empty"; a fill that commits first gives a later push (or a second fill) "generation-changed", so the device still linked to the empty copy is asked, never merged; two fills: exactly one succeeds; withdrawal or purge after a fill removes everything; a fill after them is refused.<br>• **Tests:** PGlite `db-seed-cloud-copy.test.ts` (9 new: first seed unchanged, fill once, replay, each of the six tables alone and a tombstone make it non-empty, refusals write nothing, stale device refused, withdrawal and purge; structure rules: lock first, emptiness after the generation check and before any write, the six tables, no delete); PGlite `db-sync-engine-rpc.test.ts` (5 new, with the real engine and `supabaseRemote()`); `sync-engine.test.ts` (9 engine and 2 remote tests); wording and screen wiring. **Real PostgreSQL (CI only, NOT RUN locally):** M1 push first then fill ("not-empty"), M2 fill first then push ("generation-changed"), M3 two fills, M4 fill versus withdrawal (both orders), M5 fill versus purge (both orders); they must pass in the PR's `db-concurrency` job with L1–L4.<br>*Before 2026-12-04:* The engine still wrote with direct upserts (`src/lib/sync/supabase-remote.ts`), which migration 10 revokes; no app code calls the two functions. **Gate: migration 10 must not be applied to staging or production until Stage 4D is implemented and ready**, and sync must never be switched on with only one of the two. The old `test:staging` journey writes cloud rows directly and would fail against migration 10. **Owner decision D2 (2026-11-30): APPROVED, NOT YET IMPLEMENTED.** It removes the automatic merge for never-linked devices: a device that has never linked, but has local progress, gets the same single-copy choices as reconnection, never a combine. If no cloud copy exists, the choice is to create it from this device (`seed_cloud_copy()`) or to keep cloud sync off. If one exists, the choice is to replace this device's progress with the cloud copy (after a backup download) or to keep it local and unlinked. The current code still has the merge path: `needs-link-confirmation` and the `confirmLink` option (`src/lib/sync/engine.ts`) and the "Add this device's progress to my account" button (`src/app/account/AccountClient.tsx`). Migration 10 doesn't remove it: `push_cloud_rows()` still accepts writes to a current seeded copy. **Outstanding Stage 4D work (master audit, 2026-12-03):**<br>1. **RPC-based cloud writes:** seed through `seed_cloud_copy()` and push through `push_cloud_rows()`, replacing the direct upserts in batches of 200 (`src/lib/sync/supabase-remote.ts`).<br>2. **D2, no automatic merge** for never-linked devices: remove `needs-link-confirmation`, `confirmLink` and the "Add this device's progress to my account" button.<br>3. **D6 wording** (approved, not used yet).<br>4. **Deadlock retry:** retry SQLSTATE `40P01` with bounded backoff, safely, given seeding's retry recognition.<br>5. **Byte-based payload chunking** under the 1 MB limit (D5a), not only by row count.<br>6. **Generation-mismatch handling:** a stale `cloud_generation` or an unseeded copy refused by `push_cloud_rows()` leads to the reconnect choices, never a silent overwrite.<br>7. **Staging script updates:** `test:staging` and the other staging checks use the functions, not direct writes. | Owner review of the implementation; then, each separately approved: commit and PR; the staging dry run and apply of migrations 8–9; migration 10 on staging; the updated staging suites |
| T-34 | CI on the merged `main` state | NOT STARTED (finding, 2026-12-03) | Owner (workflow PR or ruleset setting) | — | `ci.yml` and `db-concurrency.yml` use `push: branches-ignore: ["main"]`, so neither runs on `main`. `deploy.yml` builds but runs no tests. The ruleset's required `ci` check doesn't require up-to-date branches (F2). #30 was safe: `ad1f41e`'s tree equals the tested head `4f13d83`. Nothing guarantees that for later merges | Decide: run `ci` on pushes to `main`, or require branches to be up to date (F2) |
| T-35 | Dependency audit advisories | NOT STARTED (finding, 2026-12-03) | Engineering (PR, approval) | — | `npm audit` on the `main` lockfile (2026-12-03): 15 advisories (1 critical `cross-spawn`; high: `postcss`, `zod`, `js-yaml`, `browserslist`, `brace-expansion`; 9 moderate). Production dependency tree: 1 moderate (`baseline-browser-mapping`, build time only). None is shipped to the browser as runtime code; all need resolving | A dependency-update PR with CI green |
| T-36 | Backup and restore policy for the new production project | NOT STARTED (finding, 2026-12-03) | Owner (decision) | — | T-09 covers only the current project's retirement, and T-09b a post-launch restore rehearsal. No policy exists yet for backing up and restoring the new project once it holds student data (backup tier, recovery point and time, who restores). `PHASE_2_RELEASE.md` section 9, C.1d still lists "a verified C.1b backup" as a migration prerequisite; reconcile it with the fresh start when this is decided | Owner decision before activation (T-21, T-23) |

### Production migrations (T-13): ten, in filename order
| # | Migration | Purpose | `main` | Staging | Production |
|---|---|---|---|---|---|
| 1 | `20261120000000_student_accounts.sql` | Tables, RLS, consent gate, export, two-step deletion; schema-wide client revokes | Yes | Applied | Not applied |
| 2 | `20261121000000_service_role_grants.sql` | Server-role least privilege | Yes | Applied | Not applied |
| 3 | `20261122000000_account_deletion_gate.sql` | Deletion gate (off, fails closed) | Yes | Applied | Not applied |
| 4 | `20261122010000_deletion_rate_limit.sql` | Deletion rate limits | Yes | Applied | Not applied |
| 5 | `20261123000000_deletion_log_sequence_privilege.sql` | T-14 | Yes | **Applied 2026-11-23** | Not applied |
| 6 | `20261124000000_require_verified_email_for_sync.sql` | Decision K | Yes (#25, merged as `328e87a`) | **Applied 2026-11-27** (staging only; evidence: "Staging verification (2026-11-27)" below, and `supabase/README.md`, staging record, 2026-11-26 dry run and 2026-11-27 apply) | Not applied |
| 7 | `20261126000000_remove_age_restrictions.sql` | No age limit (decision P) | Yes (#25, merged as `328e87a`) | **Applied 2026-11-27** (staging only; evidence: "Staging verification (2026-11-27)" below, and `supabase/README.md`, staging record, 2026-11-26 dry run and 2026-11-27 apply) | Not applied |
| 8 | `20261126100000_consent_recorded_at_server_only.sql` | Students can't set `consents.recorded_at` | Yes, file only (#30, merged as `ad1f41e` on 2026-12-01) | Not applied | Not applied |
| 9 | `20261127000000_withdraw_cloud_copies.sql` | Decision J and F-01: withdrawal deletes the cloud copy | Yes, file only (#30, merged as `ad1f41e` on 2026-12-01) | Not applied | Not applied |
| 10 | `20261130120000_seed_cloud_copy.sql` | Atomic cloud seeding; function-only cloud writes (T-32). **Not before Stage 4D (T-33) is implemented and verified** | Yes, file only (#30, merged as `ad1f41e` on 2026-12-01) | Not applied (blocked) | Not applied (blocked) |

"Production" means the **new** project `fuznyurpfqgjricivopd`. None of the ten is applied in either production project. **The `main` column records whether the file is in the repository; it never means applied.** The Staging and Production columns are the only record of applied migrations.

**Each needs its own approval.**
- **Migration 10 waits for Stage 4D** (T-33). `db push` applies every pending migration, so any push before Stage 4D must come from a migrations directory that stops at the ninth, with a dry run listing exactly the intended ones.
- **Run them consecutively in one maintenance window.** Migration 1 alone would leave `request_account_deletion()` without its gate until migration 3, while public sign-ups are on.
- **The function deployment (T-12) comes first.**

### Current release procedure (authoritative)
This is the only current procedure. `PHASE_2_RELEASE.md` section 9 gives the same order with each step's details. Where any older text disagrees, this one applies. Every step targets the **new** project `fuznyurpfqgjricivopd` unless it says otherwise; confirm the ref in the dashboard address bar each time.
1. **Staging rehearsal of migration 6** (T-28, T-29): the read-only ownership check, staging "Confirm email" read back, then the approved staging apply and the `test:staging:verified-email` check. *Done 2026-11-27 (T-29); T-28's result isn't recorded.*
2. **The new project's Auth settings, with "Confirm email" on** (T-10, separate approval), then read back. This **must precede step 6**: #25's check is only meaningful for new accounts once Supabase stops auto-confirming. *(#25 was merged on 2026-11-27, before T-10.)*
3. **Merge #25** (owner approval), so the sixth migration and the M1 sync fix are on `main`. *Done: `328e87a`, 2026-11-27.*
   - **Then #30** (T-31, T-32): merge (approval; *done: `ad1f41e`, 2026-12-01, deployed by run `46622503285`; migration files only, nothing applied*); the staging dry run and apply of migrations 8 and 9 only, and a staging withdrawal check that never enables sync (separate approvals); **Stage 4D** (T-33); then migration 10 on staging with the staging checks updated for it, and the provider's request-size and timeout limits measured against the 1 MB limit.
4. **Re-run the new project's read-only inventory and the preflight** (T-08): still empty apart from `rls_auto_enable()`, with an empty migration history.
5. **`delete-account` function and its secret** (T-12, separate approvals).
6. **The ten migrations** (T-13), **each separately approved**, applied consecutively in one window; migration 10 only once Stage 4D is ready and rehearsed on staging, otherwise stop after the ninth. Then verify: the inventory, `schema_inventory.sql`, RLS on every table, no `anon` or PUBLIC grants, and the function owners.
7. **Cutover** (T-30, approval): record the two current GitHub secret values privately, switch them to the new project, redeploy, check the live site.
8. **Deletion sweep workflow** (T-15) and the production deletion stages (T-17), each approved.
9. **Privacy notice and consent screens** (T-24), then the 7 email checks (T-22).
10. **Activation** (decision L, once every technical gate passes):
    - accounts UI (T-21);
    - cloud sync (T-23), only with all ten migrations and Stage 4D (T-33) in place. It covers every student: there is no age rule and no separate under-18 step (decision P; T-23b superseded).
11. **Retirement of the current project** `dykhwagloqxawgfkmjmc`, only with its own approval after an observation period. Decide then on a backup or erasure (T-09).

**Legal review isn't a gate for these steps.** Owner decision I moved formal counsel review to after launch. The privacy notice stays labelled a draft, and no legal approval is claimed (T-06).

**Superseded instructions, kept as historical:**
- **`PHASE_2_RELEASE.md`:** reconciled in #26. The legal-sign-off gate is removed (decision I), the order matches this procedure, and the earlier merge-and-audit material is labelled historical. Reconciled again in #30 (2026-12-01): ten migrations, the six-step rollback and the Stage 4D gate.
- **The 2026-11-23 version of this procedure** (CLI access to the current project, then its inventory and backup) is superseded by the fresh start of 2026-11-24.
- **This file's "Release dependencies" and "Merge readiness" sections below** are the 2026-11-22 plan: legal sign-off first, four migrations.

### Phase 2 completion criteria (2026-11-25)
| # | Criterion | Status |
|---|---|---|
| 1 | All agreed functionality implemented | IN PROGRESS: code built; T-26 merged (#25, 2026-11-27); #30 merged (T-31, T-32; `ad1f41e`, 2026-12-01; migrations 8–10 are files on `main`, not applied anywhere); Stage 4D implemented and verified locally on a branch, not merged (T-33, 2026-12-04) |
| 2 | Seven tools verified | COMPLETED at engine level; real Safari devices not tested |
| 3 | Tests pass on the release SHA | COMPLETED for `ad1f41e` (2026-12-01): its tree is identical to #30's tested head `4f13d83`, on which `ci`, `db-concurrency`, `e2e-firefox` and `e2e-webkit` passed. CI didn't run on `ad1f41e` itself (T-34). Earlier, COMPLETED for `b3f7168`: `ci` (runs `45566799220`, `45566809431`), `e2e-firefox` and `e2e-webkit` (run `45566809426`) passed on #26's head `3e0c93b`, whose tree is identical to `b3f7168`. Before it: `b18b62e`, via #27's head `7a47353` |
| 4 | Production deployment verified | PARTIAL: COMPLETED for the public site and local tools (latest live verification of `ad1f41e`: 2026-12-01, no critical or major issue); the accounts and sync in scope aren't active |
| 5 | Legal approval | POST-LAUNCH (decision I) |
| 6 | Production schema verified | NOT STARTED: the new project's read-only inventory is done (T-08); no migration applied (T-13). Under the fresh start a backup is only an optional retirement safeguard (T-09) |
| 7 | Auth configuration verified | AWAITING OWNER APPROVAL (T-10) |
| 8 | Deletion safely tested | Staging COMPLETED; production BLOCKED |
| 9 | Security and RLS verified | Staging and PGlite COMPLETED; production BLOCKED |
| 10 | Accounts UI live and verified | BLOCKED (T-21) |
| 11 | Cloud sync live and verified | BLOCKED (T-23) |
| 12 | Documentation matches the release | IN PROGRESS: this tracker, `PHASE_2_RELEASE.md` and `README.md` were reconciled in #26, merged 2026-11-25 as `b3f7168`. #25 merged (2026-11-27); #30 merged (2026-12-01, `ad1f41e`), with the reconciliation of migrations 8–10. The 2026-12-03 status update of this tracker and `PHASE_2_RELEASE.md` (#31) was merged on 2026-12-03 as `542db12`; its status lines still described #31 as open, and the post-merge cleanup corrects them. #28 was closed as superseded on 2026-12-03. `PHASE_2_COMPLETION_AUDIT.md` is a dated snapshot |
| 13 | Tracker reflects the actual state | IN PROGRESS: #30 merged on 2026-12-01, but `main`'s tracker then still described #30 as open, with two current deployment SHAs. The 2026-12-03 status update (#31, merged 2026-12-03 as `542db12`) corrects both, but still described itself as open; met once the post-merge cleanup is merged |
| 14 | No critical or high unresolved technical security issue | **NOT MET for activation.** It holds only for the current dormant deployment: login hidden; `CLOUD_SYNC_ENABLED = false`; no Phase 2 schema in either production project; no known critical or high issue in what is live. **Open, and blocking activation:** T-10 ("Confirm email", which #25's verified-email gate relies on; #25 itself was merged on 2026-11-27); migrations 8–10 (merged with #30 on 2026-12-01 as files only; not applied) and Stage 4D (T-31 to T-33); production RLS and permissions can't be verified until the schema is deployed (T-13); function ownership on staging NOT VERIFIED (T-28). **Accepted limitation:** existing Auth accounts are trusted as they stand (decision M) |

**Met: 2 of 14** (criteria 2 and 3). Criterion 4 is partial: met for the public site only, which is how the 2026-11-23 version of this table reached 3 of 14. Criteria 13 and 14 were counted as met in `main`'s 2026-11-23 version (4 of 14) and no longer hold. The **6 of 14** in #26's first commit (`8deef97`: criteria 2, 3, 4, 12, 13 and 14) was withdrawn by the owner's review corrections (`df57534`): 12 and 13 can't be met while the documentation is unmerged, and 14 holds only while the platform is dormant. *Historical (2026-11-25): the #26 merge didn't change the count; 12 and 13 then waited for #25, #28 and that tracker correction.* **Current (2026-12-03):** #25 (merged 2026-11-27) and #30 (merged 2026-12-01, `ad1f41e`) are merged, and #28 was closed unmerged on 2026-12-03 as superseded. #31 was merged on 2026-12-03 (`542db12`); criteria 12 and 13 now wait only for the post-merge cleanup. Staging-only results (criteria 8 and 9) don't count, because staging doesn't prove production readiness.

### Merged PRs (2026-11-23)
All six were merged in the authorised order:
- each branch was updated with `main`, and its head verified as the approved head plus `main` only;
- `ci` was green on that head;
- each was squash-merged, pinned with `--match-head-commit`;
- each deploy and the live site were checked before the next merge.

| Order | PR | Approved head | Squash commit | Deployment | Visitor-visible change |
|---|---|---|---|---|---|
| 1 | #20 | `516f1db` | `b238489` | `7994820790` | `/privacy` text only, as intended |
| 2 | #22 | `52ef94d` | `561cb22` | `7994983071` | None |
| 3 | #24 | `751980f` | `bc9a960` | `7995154361` | None |
| 4 | #21 | `98e385e` | `6d39449` | `7995316599` | None |
| 5 | #23 | `2426f82` | `86e3d59` | `7995490927` | None |
| 6 | #19 | `acf1dd2` | `0244587` | `7995693613` | None |

**Combined verification before merging** (the six exact heads, in this order):
- unit 659 passed, 1 skipped;
- build, `verify-build` and build-output 11 passed, 2 skipped;
- E2E 90/90 in Chrome, Edge, Firefox and WebKit; keyboard 22/22 (WebKit 15/15, 12 skipped);
- of 228 built pages, only `/privacy` changed in visible text.

**Since then:**

| PR | Approved head | Squash commit | Deploy run | Merged | Visitor-visible change |
|---|---|---|---|---|---|
| #27 (staging guard allow-list) | `7a47353` | `b18b62e` | `45378204301` (success) | 2026-11-24 | None |
| #26 (tracker, release doc and README reconciliation) | `3e0c93b` | `b3f7168` | `45570635616` (success; `build` and `deploy`) | 2026-11-25 07:45 UTC | None |

#26 was merged on the owner's explicit authorisation. Before merging: up to date with `main`, all four checks green on `3e0c93b`, no reviews or open threads. It was squash-merged pinned with `--match-head-commit`, and the merged tree equals the approved head's.

**Later merges (recorded 2026-12-01):**

| PR | Approved head | Commit on `main` | Deploy run | Merged | Visitor-visible change |
|---|---|---|---|---|---|
| #29 (tracker: record the #26 merge) | Not recorded here | `b9527e2` | `45581909462` (success) | 2026-11-25 | None |
| #25 (verified email, M1 fix, no age limit) | Not recorded here | `328e87a` (merge commit) | `45952588959` (success) | 2026-11-27 | Not recorded here |
| #30 (profile and consent forms, withdrawal, migrations 8–10 as files, frame guard) | `4f13d83` (tree identical to the merge commit) | `ad1f41e` (regular merge commit, owner's choice) | `46622503285` (success) | 2026-12-01 | The `/privacy` paragraph; Google Analytics not configured on `/auth/` pages; the frame guard. Live-verified 2026-12-01 (Live status) |
| #31 (Phase 2 tracker and release status update, 2026-12-03) | `fd80e5c` (tree identical to the merge commit) | `542db12` (regular merge commit) | `47076261676` (success) | 2026-12-03 | None (documentation only) |

*Open (2026-12-01, historical): #28 and #30.* **Open (2026-12-03, after the #31 merge):** #32 only (the post-merge cleanup; open, pending owner review and merge approval). #28 (the master audit snapshot) was closed unmerged on 2026-12-03 as superseded; its branch is kept.

### Owner approval register (2026-11-25)
| ID | Decision | Effect here |
|---|---|---|
| A | The six PR merges | Done (table above) |
| B | Keep Supabase public sign-ups enabled (current project) | T-11; no change |
| C | Read-only production inventory | Done for both projects, 2026-11-24 (T-08) |
| D | Secured production backup, no restore | Superseded by the fresh start: optional, at retirement (T-09) |
| E | Restore rehearsal after launch, with separate approval | T-09b |
| F | T-14 on staging | Done (T-14) |
| G | Prepare the production migrations; **each needs its own approval** to run | T-13 |
| H | Keep accounts and cloud sync in Phase 2 | T-21, T-23 |
| I | Formal legal review after launch; the notice is not to be described as approved | T-06 |
| J | Privacy notice, consent, export and deletion screens before launch | T-24 |
| K | Mandatory email verification; no sync for unverified accounts | T-10, T-26 |
| L | Phase 2 launch once the technical gates pass; individual migration approvals still required | T-21, T-23 |
| — | Production project identity confirmed by the owner (2026-11-23): the project the live site uses | T-25 (CLI access still pending) |
| M | Existing Supabase Auth accounts are trusted as they stand; no re-verification migration (2026-11-23) | T-26 (accepted limitation) |
| N | Unverified accounts blocked from both reading and writing cloud-sync records; export and deletion preserved (2026-11-23) | T-26 (#25) |
| O | Under-18 sync stays separately blocked until a verified parental-consent process exists; it doesn't silently exclude minors or block adult sync (2026-11-23). **Superseded by decision P (2026-11-26)** | T-23b (superseded), T-23 |
| — | Fresh start: the Phase 2 database goes to the new project `fuznyurpfqgjricivopd`; no old Auth account or data is migrated (2026-11-24) | T-08, T-09, T-25, T-30 |
| — | Merge #27, the staging guard allow-list (2026-11-24) | T-27 (done) |
| — | Merge #26, the documentation reconciliation (2026-11-25) | T-04 (done: `b3f7168`) |
| — | Phase 2 is the complete scope; keep a GitHub master audit (#28) and a separate management dashboard (2026-11-25). *(#28 itself was closed unmerged on 2026-12-03 as a superseded snapshot.)* | Decision H; T-04 |
| P | **No age limit** (2026-11-26: "There will be NO AGE LIMIT on this website"): students of any age may register, use their account and record their own consents; cloud sync has no age rule; no parental consent is required, and none can be recorded. Supersedes decision O. A product decision, not a statement of legal compliance. The same day, the owner also dropped the `terms` consent requirement (no Terms of Use document exists yet) | T-23 (every student), T-23b (superseded); migration `20261126000000` (#25, `328e87a`; staging 2026-11-27; production in T-13) |
| — | Decision J, option B (2026-11-27): withdrawing cloud-copy consent deletes the cloud copy; the browser's progress stays | T-24, T-31 |
| — | Consent cap, Option A (2026-11-28): past 200 rows, 20 genuine changes per rolling 24 hours; a genuine withdrawal is always recorded; repeats are skipped | T-31 |
| — | First refusal (2026-11-28): always recorded for the current notice version only, never widened to other versions | T-31 |
| — | Wording (2026-11-28): the cloud-copy label, the `/privacy` paragraph and the consent-limit message in #30 | T-24 |
| — | F-01 remediation, O-1 to O-7 (2026-11-30): a recorded withdrawal deletes the cloud copy in the same transaction or isn't recorded; confirmation before deletion; the reconnect policy for first and later devices; and the approved wording | T-31 |
| — | Migration 10 and Stage 4D decisions (2026-11-30). For migration 10, D1, D3a, D4, D5a and D8: atomic seeding, function-only writes, the provisional 1 MB limit, the rollback refusing while sync is on. For Stage 4D, D2, removing the automatic merge for never-linked devices (approved, not yet implemented), and the D6 wording (not used yet) | T-32 (D1, D3a, D4, D5a, D8), T-33 (D2, D6) |
| — | Commit and push #30's three commits and update its CI (2026-11-30); the documentation and PR description update (2026-12-01). Neither authorises a merge, a migration or activation | T-31, T-32 |
| — | Merge #30 as a regular merge commit, and its automatic deployment (2026-12-01). It authorised only that merge and deployment, not database migrations, sync activation or further implementation | T-31, T-32 (done: `ad1f41e`, run `46622503285`) |
| — | Documentation-only update of this tracker and `PHASE_2_RELEASE.md` from the master audit of 2026-12-03. No commit, push or merge is included | T-04 |
| — | Commit and push the 2026-12-03 update on a new branch from `origin/main` and open a documentation-only PR; close #28 as a superseded snapshot, keeping its branch and commits (2026-12-03). *Done: #31 opened (commit `1133b9c`); #28 closed. #31 was later merged under a separate approval (below)* | T-04 |
| — | A documentation-only correction commit on #31, updating the #28 references after its closure (2026-12-03) | T-04 (done: `d2323cd`) |
| — | A documentation-only cleanup commit on #31, separating historical and current #25, #28 and #30 status (2026-12-03) | T-04 (done: `fd80e5c`) |
| — | Merge #31 as a regular merge commit (2026-12-03). Documentation only; it did not authorise any migration, Auth change, feature-flag change or activation | T-04 (done: `542db12`, automatic deploy run `47076261676`, success) |
| — | Commit the documentation-only post-merge cleanup on a new branch from `origin/main` (`542db12`), push it and open a documentation-only PR (2026-12-03); then a documentation-only commit on that PR recording it as open. *Done: #32 opened (commit `9475f7f`).* This approval doesn't include merging #32, which needs a separate owner approval | T-04 |
| — | Stage 4D (T-33) decisions (2026-12-04): ask before creating an empty cloud copy; refuse a copy over 1 MB safely; keep a pending seed id across reloads; PGlite verification before requesting approval for migration 10 on staging; never invent D6 wording. New approved wording A (a never-linked device when a copy exists) and B (an empty cloud copy: message, two buttons, confirmation) | T-33 |
| — | Option 2 (2026-12-04): a never-linked device may upload its progress into the account's existing cloud copy only if it is completely empty (all six cloud-copy tables), through a separate request mode checked by the database; never a merge, never an overwrite. Approved wording: the empty-copy notice and "Upload this device's progress". Migration 10 may be edited in place (applied nowhere); no migration 11 | T-33 (implemented, not committed) |
| — | Implement Stage 4D in a separate clean worktree on branch `feat/t33-stage-4d-sync-client` from `9590935` (2026-12-04). No commit, push, PR, migration, Supabase, Auth, secret or flag change | T-33 (done: implemented and verified locally, not committed) |

**Not covered by any approval yet (2026-12-03; updated 2026-12-04):**
- the staging ownership check's run (T-28);
- the new project's Auth settings (T-10);
- CI on `main` (T-34), the dependency update (T-35), and the backup and restore policy (T-36);
- committing, pushing or merging the Stage 4D implementation (T-33; implementation itself authorised 2026-12-04);
- the Edge Function deployment and its secret (T-12);
- each of the ten migrations in the new project (T-13);
- the cutover (T-30), and later the current project's retirement;
- the staging dry run and apply of migrations 8 and 9, and a staging check of the withdrawal flow that never enables sync (T-31);
- migration 10 on staging, after Stage 4D (T-32, T-33);
- the payload-limit decision for activation (T-32).

### Staging verification (2026-11-27)
**For staging only, this supersedes the older staging entries above** (until 2026-12-01 the Live status table, T-13, T-26 and T-29 still said staging had migrations 1–5; corrected then). Evidence: `supabase/README.md`, "Staging verification record".
- **Migrations 1–7 applied to staging** (`wtuifivaxnhdnfwjsayk`). The dry run from #25 (`7847cda`) on 2026-11-26 listed exactly `20261124000000` and `20261126000000`; they were applied on 2026-11-27 with the owner's approval, and the history was read back. **Production: none applied.**
- **`npm run test:staging:release`: 63/63** on `7847cda`, with migration 7.
- **`npm run test:staging:verified-email`: 38/38** (the T-29 check, added in #25). An unconfirmed account can't sign in; a confirmed account is trusted as recorded and still gets "not-available-yet"; every bypass attempt is refused.
- **Local validation** on the same tree: `npm test` 734 passed, 1 skipped; `tsc` and lint exit 0; the new check's source rules caught 21/21 mutations.
- **After both runs, read back independently:** all three launch switches `'false'`; synthetic accounts removed (0 Auth users); 0 rows in the 10 application tables; `deletion_log` gained 3 and then 2 PII-free rows, as expected.
- **Not verified:** an authenticated unverified account's study-table reads on staging (no such session exists while "Confirm email" is on; `db-verified-email.test.ts` covers the policy). Staging "Confirm email" relies on the owner's confirmation; the refused sign-in is consistent with it. T-28 was reviewed by the owner; its result isn't recorded here.
- **Still incomplete:** T-10, T-12, T-13 and T-30 in production, Stage 4D (T-33), and activation. *(Historical: when written, this list also included merging #30 and #28. Neither is pending now: #25 was merged on 2026-11-27, #30 on 2026-12-01 as `ad1f41e`, and #28 was closed unmerged on 2026-12-03 as superseded.)* **Phase 2 stays RELEASE-INCOMPLETE; no production deployment, release or readiness is claimed.**

### Audit findings (2026-12-03)
From the read-only master audit of 3 December 2026. **None of these is authorised for action yet.** Phase 2 stays **RELEASE-INCOMPLETE**.

| # | Finding | Tracked in |
|---|---|---|
| A-1 | CI doesn't run on pushes to `main` (`branches-ignore: ["main"]` in `ci.yml` and `db-concurrency.yml`), and branches needn't be up to date before merging | T-34, F2 |
| A-2 | Dependency audit advisories (15; 1 critical, dev-only) need resolving | T-35 |
| A-3 | Function ownership on staging is still not verified | T-28 |
| A-4 | Stage 4D isn't started; its seven outstanding items are listed in T-33 *(as found by the audit of 2026-12-03)*. **Update (2026-12-04):** implemented on branch `feat/t33-stage-4d-sync-client` and verified locally (PGlite; real-PostgreSQL scenarios not run yet, CI only); not committed, not merged, not verified on staging | T-33 |
| A-5 | Production Auth configuration ("Confirm email", redirect URLs, Site URL, password minimum) is outstanding | T-10 |
| A-6 | No backup and restore policy for the new production project | T-36 |
| A-7 | Production cutover and activation aren't authorised | T-30, T-21, T-23 |
| A-8 | Both feature flags remain OFF (`CLOUD_SYNC_ENABLED = false`, `ACCOUNTS_UI_ENABLED = false`, on `main` at `ad1f41e`) | Live status |
| A-9 | Minor: the auth pages' "log in" wording refers to a hidden control (live check, 2026-12-01) | Live status |
| A-10 | Migrations 8–10 are merged as files only; staging has 1–7 and production none; migration 10 is blocked until Stage 4D is implemented and verified | T-13, T-31, T-32 |

## Audit record (2026-11-21 to 2026-11-23)

**Historical record.** It's kept as evidence of what was found and done. Where it conflicts with the live status or the current release procedure above, those apply.

**Safeguards (2026-11-22):**
- `CLOUD_SYNC_ENABLED = false`.
- On staging, `adult_sync_permitted`, `minor_sync_permitted` and the deletion gate are `'false'`.
  - `minor_sync_permitted` has never been enabled.
  - `adult_sync_permitted` was enabled once on staging, temporarily, by the 2026-11-21 `test:staging` run, and restored.
  - The deletion gate is opened only by `test:staging:deletion-gate`, during its own run.
  - In production, none of these objects exists yet. (That was the position on 2026-11-22. It hasn't been confirmed by an inventory; see T-08.)
- No production Supabase or Auth change.
- The safe staging check is `npm run test:staging:release` (63/63). The check makes one deliberate authenticated student-side UPDATE attempt against `app_config`. The server must deny it. No successful `app_config` modification occurs, and the script's server key never writes to `app_config`. `npm run test:staging` is not used, because it enables sync.

The audit was **read-only**: no merges, deploys, Supabase changes or production data access. File references are on this branch (`phase-2b-staging-verification`, PR #10) unless marked `(#6)`, `(#8)` or `(main)`, which means that PR's branch or `main`. The audit evidence for F4, F5, F6 and F11 describes the code **before** the deletion-gate fix (#15), so its references are at commit `3f1029b`; references marked `(main)` describe `main` before #7 was merged, at `2734e98`; the progress notes under each finding describe the fix.

## How to read this
| Priority | Meaning |
|---|---|
| P0 | Blocks a merge or a production step until it's done |
| P1 | Do before the step it depends on |
| P2 | Hardening; doesn't block the release |

| Status | Meaning |
|---|---|
| OPEN | Action not started |
| VERIFIED | Checked against the code or a live setting; no action needed beyond what's listed |
| DOCUMENTED | The safeguard is written into `PHASE_2_RELEASE.md`; nothing else to build |
| NOT VERIFIED | Couldn't be checked (no access, or not tested) |
| OWNER DECISION | Needs the owner's choice or approval |
| BLOCKED | Waiting on someone outside engineering (counsel) |

## Summary
| ID | Severity | Priority | Status | Blocks | Owner |
|---|---|---|---|---|---|
| F1 | High | P0 | RESOLVED · #12 closed · stack collapsed (#15 → `c76349d`, #10 → `fd71d32`) · #7 squash-merged into `main` as `9019a1c` (2026-11-23) | Nothing | — |
| F2 | Medium | P0 | VERIFIED: every merge since 2026-11-22 (#16, #14, #17, #18) had fresh CI on an up-to-date head; #7's head `9c1b51f` is 0 behind `main` with green CI | Nothing | — |
| F3 | High | P0 | OPEN · NOT VERIFIED. #7 merged with login hidden (H1), so F3 now gates turning the accounts UI on (T-10, T-11) | Turning the accounts UI on | Owner (production Auth settings) |
| F4 | Medium | P1 | RESOLVED: fixed in #15, merged with #7 (`9019a1c`) and deployed · live-verified: delete button disabled with DELETE typed | Nothing | — |
| F5 | High | P0 | Gate, rate limits and scheduler merged with #7 (`9019a1c`) · staging stage 1 VERIFIED (38/38) · scheduler NOT CONFIGURED · production stages OPEN (T-15, T-17) | Enabling account deletion in production | Owner (scheduler settings, staged production steps) |
| F6 | Low | P2 | RESOLVED: gaps 1, 2 and 3 fixed in #15, merged with #7 (`9019a1c`) · staging VERIFIED | Nothing | — |
| F7 | Medium | P1 | OPEN · OWNER DECISION | Switching analytics off; CAPTCHA | Engineering (PR), owner (approval) |
| F8 | Medium | P2 | OPEN · OWNER DECISION (hosting) | Nothing | Engineering (interim), owner (hosting) |
| F9 | Medium | P0 | VERIFIED on staging (production-configured build of `main` + #10) · after #7: CSP on every live page, 0 violations · a live login is NOT VERIFIED (login hidden, H1) | Turning the accounts UI on (live login check) | Engineering |
| F10 | High | P0 | Tooling ready in #21 (read-only inventory, 10 tests, staging-validated) · production run OWNER DECISION (T-08, T-09) | Production database | Owner (approve the read-only inventory) |
| F11 | Medium | P1 | DOCUMENTED · pending-deletion step OPEN | Any rollback | Owner |
| F12 | Critical | P0 | POST-LAUNCH (owner decision I, 2026-11-23): formal counsel review after launch. It no longer gates production steps; the notice stays a labelled draft | Nothing before launch; post-launch notice updates | Counsel, then owner |
| F13 | Low | P2 | OWNER DECIDED (2026-11-23): publish `/privacy` as a labelled draft pending legal review, noindex, outside the sitemap · LIVE-VERIFIED · the final notice still needs counsel (F12) | Finalising the notice | Counsel (F12) |
| H1 | High | P0 | UI gate DEPLOYED (#16, `357b061`) and LIVE-VERIFIED (no login control on desktop or mobile; Log out works with a simulated session) · the same switch is in #7 · Auth API sign-ups still possible (dashboard setting, OPEN) | Nothing | Owner (dashboard setting) |
| M1 | Medium | P1 | FIXED and DEPLOYED (#17, `5bc0cd8`) · LIVE-VERIFIED: no #418 with the clock at +1 and +3 days | Nothing | — |
| T1 | Low | P2 | Duplicate chapter-visit entries in the activity log: FIXED and DEPLOYED (#18, `367d430`) · LIVE-VERIFIED · E2E now covers checklists, streaks and goals | Nothing | — |
| E1 | Medium | P1 | 7 manual inbox checks NOT VERIFIED | Turning the accounts UI on | Owner (needs an inbox) |

### H1 · Production sign-up was open before legal sign-off
- **Evidence:**
  - `main`'s `AuthModal.tsx` calls `signUp`, and production builds include the Supabase keys, so the live navbar offered "Login / Sign Up" and created accounts before F12 and F13.
  - Owner decision on 2026-11-22: hide login and sign-up until the release.
- **Done:**
  - #16 (`phase-2-5-hide-login`, onto `main`) and #15 (the stack) add `ACCOUNTS_UI_ENABLED = false` (`src/lib/auth/accounts-ui.ts`).
  - Signed-out visitors see no login or sign-up control (desktop, mobile menu, account page); signed-in visitors keep "Log out".
  - Guards:
    - `accounts-ui.test.ts`: every opener of the login dialog goes through the switch, and only `AuthModal` calls `signUp`;
    - the keyboard E2E: no login control is visible or reachable.

    Both fail on the previous code.
- **Limitation:** Supabase Auth still accepts sign-ups through its API. Disabling that is a dashboard setting, and an owner decision.
- **Done when:** #16 is deployed (and the stack keeps the switch), and the owner has decided on the dashboard setting.

### M1 · Hydration error on /dashboard/activity/
- **Evidence:** the live site on 2026-11-22 (the build was 2026-11-21): React error #418, six times. `ActivityClient` read `Date.now()` at prerender time, so the build day's dates were in the HTML. `RevisionClient` had the same pattern, without a visible error.
- **Done:** #17 (`phase-2-5-activity-hydration`, onto `main`): `useClientNow()` is `null` until hydration ends; same-size placeholders.
- **Tests:**
  - the server HTML is identical across build days;
  - E2E with the browser clock 3 days past the build.

  The previous code fails both, with #418.
- **Done when:** #17 is deployed and the live page shows no #418.

## Findings

### F1 · Stacked PRs don't reach `main` on their own
- **Severity:** High. **Priority:** P0. **Status:** OPEN.
- **Evidence:**
  - From the GitHub API: #12 is `phase-2b-dashboard-focus → phase-2b-study-tools`, and #10 is `phase-2b-staging-verification → phase-2b-accounts-platform`.
  - The repository has `delete_branch_on_merge: false`, so GitHub doesn't retarget either PR when its base merges.
  - The `main` ruleset allows merge, squash and rebase merges.
- **Risk:** merged as-is, #12 and #10 land in their feature branches. Nothing deploys and nothing warns. Squashing #8 or #7 would also leave #12 or #10 with conflicts or duplicated history.
- **Action:**
  - Merge #8 and #7 with a merge commit.
  - Then run `gh pr edit 12 --base main` and `gh pr edit 10 --base main`, and wait for green CI on each before merging.
- **Depends on:** #8 merged (for #12); #7 merged (for #10).
- **Done when:** both PRs show base `main` with green CI before they are merged.
- **Update (2026-11-21, after the merges):** #9, #11, #6, #8 and #13 were **squash-merged**, not merged with merge commits. #12's change was rebased onto `main` as #13 and is deployed; #12 is superseded and can be closed (owner's call). #10 is still stacked on #7's branch. Because squash is the method in use, the safe path is: squash-merge #7, then rebase #10 onto `main` (as was done for #12 → #13), wait for green CI, then merge.

### F2 · No intermediate `main` state has been built in CI
- **Severity:** Medium. **Priority:** P0. **Status:** OPEN.
- **Evidence:**
  - The `main` ruleset's required check is `ci` with `strict_required_status_checks_policy: false`.
  - All seven PRs' CI ran against `main` at `9c0d09e`. The full combined release was tested only locally, on an unpushed detached HEAD.
- **Risk:** each merge deploys a combination CI has never built.
- **Action:** before every merge, click "Update branch" and wait for green CI on the updated head. Optionally, turn on "require branches to be up to date" in the ruleset (an owner setting).
- **Depends on:** nothing.
- **Done when:** each merged PR's last CI run was on a head that included the then-current `main`.
- **Update (2026-11-21):** `main` at `2734e98` (after #9, #11, #6, #8, #13): all five deploy runs succeeded; locally, lint and `tsc` clean, unit 461 passed and 1 skipped, build-output 11 passed and 2 skipped, E2E 69/69, keyboard 17/17 (5 skipped). `main` + #10 (which contains #7), merged locally without conflicts: lint and `tsc` clean, unit 550 passed and 1 skipped, build-output 11 passed and 2 skipped, E2E 69/69, keyboard 24/24. #7 and #10 are 5 commits behind `main`, so their CI hasn't run on that combination: update both branches before merging.

### F3 · #7 changes the live auth flow; production redirect URLs come first
- **Severity:** High. **Priority:** P0. **Status:** OPEN · NOT VERIFIED (no access to production Auth settings).
- **Evidence:**
  - Today's live flow uses the implicit default and sends no redirect URL: `src/components/AuthModal.tsx:27-28` (main), `src/lib/supabase-client.ts:14-15` (main).
  - Production builds have auth on: both Supabase repository secrets are set, and `.github/workflows/deploy.yml:37-41` passes them to the build.
  - #7 switches to PKCE with `detectSessionInUrl: false`: `src/lib/supabase-client.ts:20-25`.
  - Sign-up sends its link to `/auth/callback/` (`src/components/AuthModal.tsx:89`). Password reset sends its link to `/auth/reset-password/` (`src/components/AuthModal.tsx:94`). Both paths come from `authRedirect` in `src/lib/auth/auth-policy.ts:9-15`.
- **Risk:**
  - If those URLs aren't on production's redirect allow-list, Supabase sends the student to the Site URL, where nothing completes sign-in.
  - Confirmation still succeeds on Supabase's side, but **password reset can't be finished**.
  - The 10-character minimum is enforced only in the browser until Supabase's own setting matches.
  - Confirmation emails sent before the merge use `#access_token` links, which the new client no longer reads. The email is still confirmed.
- **Action:**
  - Before merging #7, add `https://ajaysahuphysics.com/auth/callback/` and `https://ajaysahuphysics.com/auth/reset-password/` to production's redirect URLs.
  - Check the Site URL, and set the minimum password length to 10.
  - After the deploy, test sign-up, login and reset with a test account.
- **Depends on:** owner access to the production Auth settings.
- **Done when:** the settings are confirmed and the live checks pass.
- **Update (2026-11-23):** #7 was merged at `9019a1c` **before** these settings were confirmed, with login hidden (H1, owner-approved). No student can start a sign-up or a reset from the site, so the UI can't produce a broken email link. F3 now gates **turning the accounts UI on**, not a merge. The full settings checklist and the API sign-up options are in `PHASE_2_RELEASE.md` section 9, A.1 (#21).

### F4 · Account features without the production database; delete button enabled before the check finishes
- **Severity:** Medium. **Priority:** P1. **Status:** OPEN (code fix and test required). The handling of a missing database is VERIFIED.
- **Evidence:**
  - The account page calls the `sync_allowed` RPC (`src/app/account/AccountClient.tsx:54-63`) and treats any error as "not set up". After that, account export is hidden (`src/app/account/AccountClient.tsx:175`).
  - Deletion is disabled with a pointer to the Contact page (`src/app/account/AccountClient.tsx:198-200`), and cloud copies show as not available (`src/app/account/AccountClient.tsx:153`).
  - The sync engine returns `disabled` (`src/lib/sync/engine.ts:68-69`) while `CLOUD_SYNC_ENABLED = false` (`src/lib/sync/policy.ts:15`).
- **Defect:**
  - The delete button is disabled only for `cloudReady === false` (`src/app/account/AccountClient.tsx:198`). While the check is still running (`cloudReady === null`), the button is **enabled**.
  - `cloudReady === null` means "not yet known" and must be recorded and handled as a **disabled** state. A deletion control must never be usable before the environment has been confirmed ready.
  - Also, each visit logs a 404 for the RPC in the console (cosmetic).
- **Action:**
  - Code fix (a separate change, not part of this documentation update): enable the button only when `cloudReady === true`, so `null` and `false` both mean disabled.
  - Add a test that the button is disabled while the check is in flight, and when it fails.
- **Depends on:** nothing. It is required before account deletion is enabled (F5).
- **Done when:** the fix and its test are merged, and the test passes in CI.
- **Update (2026-11-23):** DONE. The fix is in #15, merged with #7 (`9019a1c`). Live-verified with a synthetic session: the delete button stays disabled with DELETE typed.

### F5 · No sweep scheduler and no deletion gate; deletions can be left unfinished
- **Severity:** High. **Priority:** P0 for the production database. **Status:** OPEN (deletion gate and scheduler not started).
- **Requirement:** account deletion **must remain disabled (gate off) in production** until all of the following are true:
  - the staged verification in `PHASE_2_RELEASE.md` section 9, C.3 is complete;
  - its evidence is recorded;
  - the owner has explicitly approved opening the gate.

  The staged verification covers three parts: the migrations, the `delete-account` function with its secrets, and the scheduled sweep. Until the gate opens, students are pointed to the Contact page for deletion.
- **Gate requirements:**
  - **Enforced server-side.** Disabling the button in the page isn't enough. While the gate is off, the server-side function that starts a deletion (`request_account_deletion()`) and the `delete-account` function must both reject requests, including direct calls that bypass the page.
  - **No exemptions.** The gate applies to every account and every deletion-related request: starting a deletion, the function's user path, and the scheduled sweep. There is no test-account exemption and no bypass, in staging or in production.
  - **Off by default.** The gate starts off, and only a deliberate owner-approved change opens it.
  - **Fails closed.** If the gate's configuration is missing, unreadable or unavailable, both `request_account_deletion()` and the function treat it as off and reject the request.
- **Evidence:**
  - If `request_account_deletion` succeeds (`src/app/account/AccountClient.tsx:107`) but the function call fails, the student is told "We'll finish deleting your account" (`src/app/account/AccountClient.tsx:118`).
  - Only the sweep can then finish it. The sweep is "optional for staging" (`supabase/README.md:87`), and the repository has no scheduler: no `pg_cron` migration, no workflow and no `supabase/config.toml`.
  - Nothing in code enforces the requirement. The account page enables deletion as soon as the `sync_allowed` RPC answers (`src/app/account/AccountClient.tsx:54-63`; `src/app/account/AccountClient.tsx:198`), that is, as soon as the migrations are applied, whether or not the function and the sweep work.
- **Risk:** in production, a deletion the student was promised never completes. This is a privacy and legal exposure.
- **Action:**
  - Add an explicit server-side deletion gate that meets the gate requirements above, for example an `app_config` switch defaulting to off, checked by both `request_account_deletion()` and the function. A build flag or a UI-only check doesn't qualify. This is a separate change, with tests. It must be deployed **before** the production migrations are applied.
  - Deploy the function with its secrets **before** applying the migrations (runbook section 9, C.2).
  - Build the scheduler: `pg_cron` + `pg_net` with the secret kept in Vault, or a scheduled GitHub Actions job using a repository secret. Test it on staging.
  - Add an alert for `deletion_requests` rows older than a threshold.
  - Follow the staged verification in `PHASE_2_RELEASE.md` section 9, C.3:
    1. **Staging, gate open:** full end-to-end deletion test covering request initiation, function execution, the scheduled sweep, failure handling and alerting.
    2. **Production, gate off:** non-destructive infrastructure and configuration checks covering migrations, function deployment, secrets, scheduler configuration, permissions and alerting. Then confirm that deletion requests are rejected while the gate is off.
    3. **Evidence and approval:** record the evidence and obtain the owner's explicit approval.
    4. **After approval:** open the gate, then run a controlled end-to-end production test with a dedicated disposable account that is subject to the same gate. Monitor the workflow and the alerts.
    5. **If it fails:** close the gate immediately and investigate. Every deletion request accepted while the gate was open remains an obligation. An authorized operator completes it through a documented, auditable procedure, verifies the account and its data are gone, confirms the deletion log, and records the outcome with no secrets or personal data.
- **Depends on:** F4 fix; owner choice of scheduler; staging test; F10 (inventory) before the production migrations. (F12 was a prerequisite here until owner decision I, 2026-11-23.)
- **Done when:**
  - the server-side gate is merged, with tests proving that while it is off:
    - a direct call to `request_account_deletion()` by a signed-in student is rejected, and no deletion request is recorded;
    - a direct request to the `delete-account` function with a valid user token is rejected, and nothing is purged or deleted;
    - a sweep request with a valid sweep secret is rejected, and nothing is purged or deleted;
    - with the gate's configuration missing or unreadable, both paths reject the request (fail closed);
    - the gate's default, as created by the migrations, is off;
  - and that, once the gate is open, the same requests succeed;
  - with no exemption for any account, including test accounts;
  - **staging (gate open):** the complete deletion workflow has passed, with evidence recorded:
    - request initiation;
    - function execution;
    - a scheduled sweep completing a planted pending request;
    - failure handling;
    - the alert firing on an old row;
  - **production (gate off), infrastructure and configuration only:** the non-destructive checks have passed and are recorded. They cover migrations, function deployment, secrets, scheduler configuration, permissions and alerting, and they confirm that deletion requests are rejected while the gate is off. **This is not evidence that production deletion works end to end**;
  - the owner's explicit approval to open the gate is recorded;
  - **production (gate open), end to end:** the controlled test with the dedicated disposable account has passed while the workflow and alerts were monitored, and the result is recorded. Only from this point may production deletion be described as tested end to end. If the test fails, the gate is closed immediately and the investigation is recorded. Every request accepted while the gate was open is then completed by an authorized operator through a documented, auditable procedure, with deletion of the account and its data verified, the deletion log confirmed, and the outcome recorded without secrets or personal data.

  **Progress (2026-11-22), in PR #15 (`phase-2b-deletion-gate`, stacked on #10). Merged with #7 as `9019a1c` on 2026-11-23:**
  - **Built:** migration `20261122000000` (gate, created `'false'`, fails closed); gated `request_account_deletion()`; function user path and sweep gated (403 off, 503 unreadable); the hourly `deletion-sweep.yml` workflow, inert until `vars.ATLAS_DELETION_SWEEP_ENABLED` is `'true'`, with the alert as its exit code.
  - **Tests:** PGlite gate tests, 10 (all fail without the migration); handler tests, 13 (9 fail with the old handler); availability and sweep tests. On `main` + the branch: unit 583 passed and 1 skipped, E2E 69/69, keyboard 24/24.
  - **Staging, gate open (stage 1):** `npm run test:staging:deletion-gate` 30/30, covering rejection while off, deletion with a log row, a planted request swept by the real script, the alert firing with the gate closed while a request is outstanding, and the operator procedure. Account page: 8/8 with the gate off, browser journey 15/15 with it open. Staging was left with the gate off, sync off, and 0 users.
  - **Rate limits (F6 gap 3), added 2026-11-22:** migration `20261122010000`; per verified user, 5 requests per hour and 6 function calls per 10 minutes; the sweep and the operator procedure are not limited. Staging 38/38, with exact limits under parallel calls.
  - **Still open:**
    - ~~the owner's PR review and merge~~ (done with #7, 2026-11-23);
    - the scheduler variables and secret;
    - running the sweep from the scheduled workflow itself (on staging it was run by hand);
    - production stages 2 to 5.

    Production deletion has **not** been tested.

### F6 · Deletion function: correct authentication, three small gaps
- **Severity:** Low. **Priority:** P2. **Status:** VERIFIED (authentication and CORS) · 3 fixes OPEN.
- **Evidence (correct):**
  - The user token is checked with the Auth server (`supabase/functions/delete-account/index.ts:35-38`).
  - A recorded deletion request is required first (`supabase/functions/delete-account/handler.ts:44`).
  - The sweep secret is compared in constant time (`supabase/functions/delete-account/index.ts:27-32`), and the sweep is refused when the secret is unset (`supabase/functions/delete-account/handler.ts:49`).
  - The new secret key is preferred, with the legacy key as fallback (`supabase/functions/delete-account/runtime-config.ts:22-35`).
  - CORS allows the production origin plus validated extra origins (`supabase/functions/delete-account/runtime-config.ts:38-53`). The production origin is the canonical host: `www` returns a 301 to `https://ajaysahuphysics.com/`, and that is the Pages custom domain.
- **Gaps:**
  1. The sweep hides database errors: `pendingBefore` returns an empty list when the query fails (`supabase/functions/delete-account/index.ts:43-46`), so a broken sweep reports "processed: 0".
  2. No `supabase/config.toml` pins `verify_jwt = false`. A deploy that forgets the flag can block the sweep. It fails closed, but the sweep stops working.
  3. The public endpoint has no rate limiting.
- **Action:** return 500 when a query fails; add `[functions.delete-account] verify_jwt = false`; watch invocation counts after launch.
- **Depends on:** nothing.
- **Done when:** gaps 1 and 2 are fixed, with tests.
- **Update (2026-11-23):** RESOLVED. All three gaps are fixed in #15 and merged with #7 (`9019a1c`): query errors now return 500 or 503, `supabase/config.toml` pins `verify_jwt = false`, and the rate limits are in migration `20261122010000`.

### F7 · The analytics and CAPTCHA switches aren't wired into the deploy
- **Severity:** Medium. **Priority:** P1. **Status:** OPEN · OWNER DECISION (workflow change).
- **Evidence:**
  - The switch works in code:
    - `src/lib/analytics-config.ts:15-19` (#6) and `src/components/Analytics.tsx:11` (#6) remove GA;
    - `scripts/inject-csp.mjs:43` (#6) and `scripts/inject-csp.mjs:53-56` (#6) remove the Google origins from the CSP.
  - The deploy build passes only the two Supabase variables (`.github/workflows/deploy.yml:37-41`), and the repository has no Actions variables.
- **Risk:**
  - Production analytics is always on, and switching it off (for example, on counsel's advice about under-18 visitors) needs a workflow PR and a deploy.
  - CAPTCHA can't be turned on. Enabling Supabase bot protection without the site key would make every login and sign-up fail.
- **Action:** in a reviewed PR, add `NEXT_PUBLIC_ANALYTICS: ${{ vars.NEXT_PUBLIC_ANALYTICS }}` and `NEXT_PUBLIC_TURNSTILE_SITE_KEY: ${{ vars.NEXT_PUBLIC_TURNSTILE_SITE_KEY }}` to the build step of `.github/workflows/deploy.yml`.
- **Depends on:** #6 merged (it adds the switch); owner approval of the workflow change.
- **Done when:** setting the repository variable to `off` produces a deploy with no GA and no Google origins in the CSP.

### F8 · GitHub Pages sends no security headers beyond HSTS
- **Severity:** Medium. **Priority:** P2. **Status:** OPEN · OWNER DECISION (hosting).
- **Evidence:**
  - `curl -I https://ajaysahuphysics.com/` returns only `Strict-Transport-Security`: no CSP header, `X-Frame-Options`, `X-Content-Type-Options` or `Referrer-Policy`.
  - A meta-tag CSP ignores `frame-ancestors` (`scripts/inject-csp.mjs:13-15` (#6); `SECURITY_REVIEW.md:98` (#6); `SECURITY_REVIEW.md:109` (#6)).
  - The source has no frame-busting code and no referrer meta tag.
- **Risk:**
  - **Clickjacking:** after #7, `/account` can be framed. "Remove this device's progress" takes two clicks, so a hidden frame could wipe a student's local progress. Account deletion needs DELETE typed in, which mitigates it.
  - **`nosniff`:** missing, but low risk: the site serves only its own static files.
  - **Referrer:** browser defaults (`strict-origin-when-cross-origin`) are acceptable.
  - **Low, not verified:** GA might record the one-time `?code=` on `/auth/callback/` before it is removed from the address bar (`src/lib/auth/exchange-code.ts:18-22`). The code is useless without the browser's verifier.
- **Action:**
  - Interim: on `/account`, hide or disable the actions when `window.top !== window.self`; skip GA on `/auth/*`.
  - Long term: a host that sends headers. Cloudflare Pages is assessed but not authorised.
- **Depends on:** the owner's hosting decision (long term).
- **Done when:** the interim guards ship with tests, or the site moves to a host that sends `frame-ancestors` and `nosniff`.

### F9 · No browser test of a production-configured build
- **Severity:** Medium. **Priority:** P0 for #6 and #7. **Status:** VERIFIED on staging (see Result) · live login check after #7 OPEN.
- **Evidence:**
  - CI builds with auth off on purpose (`.github/workflows/ci.yml:52-56`), so its E2E run (`.github/workflows/ci.yml:73-79` (#8)) never sees accounts switched on, and its CSP falls back to `*.supabase.co`.
  - Staging browser journeys ran on `npm run dev`, which doesn't inject the CSP.
  - No record was found of a static build with Supabase configured and the exact-origin CSP being tested in a browser. That combination is what #6 deploys for today's live login, and what #7 deploys.
- **Action:**
  - Build locally with the **staging** URL and publishable key, serve `out/`, and run the login and account journey under the CSP, checking for console errors.
  - Do this on #6 and again on #7. After each deploy, test login live.
- **Depends on:** the staging project (available).
- **Done when:** both runs pass with 0 CSP violations, and the result is recorded here.
- **Result (2026-11-21):**
  - #6 was merged before a separate #6 run. Instead, the live site at `2734e98` was audited read-only: 23 pages, with the CSP meta tag on every page, 0 CSP violations and 0 console errors, and the login dialog opens. The live CSP's `connect-src` names the production Supabase origin. No live sign-in was attempted.
  - `main` + #10 (contains #7) was built with `next build` and the **staging** URL and publishable key. The CSP was injected on 228 pages with `connect-src` set to the staging origin, and no production ref appears in the output. The build was served locally like GitHub Pages and never deployed.
  - The staging browser journey ran against that build with CSP reporting added: **15/15 passed**, 0 CSP violations, CSP meta on every navigation, 0 console errors, 0 failed requests. It covers a wrong password, login, session restore, the account page, export, sync shown unavailable, logout keeping device progress, deletion from the UI with the server user gone, and phone width.
  - Remaining: a live login check straight after #7 deploys.

### F10 · Schema-wide revokes against an unknown production schema
- **Severity:** High. **Priority:** P0 for the production database. **Status:** OPEN · OWNER DECISION.
- **Evidence:** `supabase/migrations/20261120000000_student_accounts.sql:400-402` revokes all table, sequence and function privileges across the whole `public` schema. It was safe on an empty staging project; production's `public` schema has not been inventoried.
- **Risk:** any existing production table, view or function in `public`, for example one created in the dashboard, loses its access.
- **Action:** with the owner's approval, run a read-only inventory of production's `public` schema (object names, owners, grants, no row data). If anything is there, scope the revokes to the Atlas objects.
- **Depends on:** owner approval. (Legal sign-off, F12, was a prerequisite until owner decision I, 2026-11-23.)
- **Done when:** the inventory is recorded and the migration is confirmed safe for it.
- **Update (2026-11-23):** the inventory script is in #21 (`schema_inventory.sql`). It reports table, function **and index-name** collisions; every other `public` object, selected by kind; sequences and their grants; client grants from `pg_class.relacl`; and default privileges. It's validated read-only on staging. The production run is an owner decision (T-08). New low finding: T-14.

### F11 · Rollback for partly completed releases
- **Severity:** Medium. **Priority:** P1. **Status:** DOCUMENTED (`PHASE_2_RELEASE.md` section 10) · pending-deletion step OPEN.
- **Evidence:**
  - #10 contains #7's commits, so the two can't be reverted independently.
  - `supabase/rollback/student_accounts_down.sql:27-29` drops `deletion_requests` and `deletion_log` with the other tables.
  - The script uses `IF EXISTS` throughout.
  - Whether the CLI wraps each migration file in its own transaction has not been verified.
- **Risk:**
  - Reverting #7 alone breaks #10's code.
  - Re-merging after a revert brings nothing back without a revert of the revert.
  - A database rollback loses pending deletion requests and the record of completed deletions.
- **Action:**
  - Revert in reverse order.
  - Before any database rollback, finish or export pending deletions and export `deletion_log`.
  - Optionally, add an export step to the rollback script itself.
- **Depends on:** nothing.
- **Done when:** the pending-deletion export is scripted or added to the rollback steps and checked on staging.

### F12 · Legal sign-off
- **Severity:** Critical (production database and sync). **Priority:** P0. **Status:** POST-LAUNCH (owner decision I, 2026-11-23; T-06). It was BLOCKED (counsel) until then, and it **isn't a release blocker**.
- **Evidence:**
  - Counsel hasn't reviewed DPDP compliance, whether a verified parental-consent process is legally needed for under-18 students (owner decision P set no age limit, and no such process exists), the retention period, or GA4 for under-18 visitors.
  - Cloud sync is off in code (`src/lib/sync/policy.ts:15`) and in the database switches.
- **Action (2026-11-21, historical; superseded by the update below):** counsel review. No production database change, sweep or sync launch happens before sign-off. The retention job, the incident runbook and whether a parental-consent process is legally needed depend on counsel's answers.
- **Depends on:** counsel.
- **Done when (historical; superseded by the update below):** written sign-off exists and the owner authorises each production step.
- **Update (2026-11-23), superseding the Action and Done-when above:** owner decision I moved formal counsel review to **after launch**.
  - Production database steps no longer wait for counsel sign-off; they wait for their own individual approvals (T-13).
  - The notice stays labelled "Draft notice, pending legal review", and no legal approval or compliance is claimed.
  - **Post-launch follow-up (still open):** counsel's advice on DPDP compliance, on whether a parental-consent process is legally needed for under-18 students, on the retention period and on GA4 for under-18 visitors. The retention job and the incident runbook still depend on that advice.
  - Tracked as T-06 (POST-LAUNCH). This is an owner-accepted legal and privacy risk.

### F13 · Draft privacy notice and a dependency advisory
- **Severity:** Low. **Priority:** P2. **Status:** OWNER DECISION (checklist below).
- **Evidence:**
  - #7 publishes `/privacy`, marked as a draft and not indexed (`src/app/privacy/page.tsx:5-10`; `src/app/privacy/page.tsx:26`).
  - Its statement that searches aren't sent to GA holds: no search terms are put in page URLs.
  - `npm audit --omit=dev` reports 1 moderate advisory, in a build-time tool.
- **Update (2026-11-23):** decided: Option B (labelled draft, `noindex`, outside the sitemap); #7 merged. #20 corrects two statements that didn't match the live site (deletion and the GA4 events).
- **Action (original):** the owner works through the decision checklist below before #7 merges. Recheck the advisory at each dependency update.
- **Depends on:** owner and counsel.
- **Done when:** the checklist is completed and the decision is recorded here.

#### Owner decision checklist: privacy notice
Choose **one** option:
- [ ] **Option A: publish as the final notice.** Requires every item in "Before publishing" below.
- [ ] **Option B: keep it as a draft and not indexed** (as #7 currently ships it). Requires every item in "Before keeping it as a draft" below.
- [ ] **Option C: hold the page back.** Remove `/privacy` from #7, or don't merge #7, until counsel approves the wording.

Before publishing (Option A):
- [ ] Counsel has reviewed and approved the wording in writing (F12).
- [ ] Every statement matches the site's behaviour on the day it ships:
  - progress is kept in the browser only;
  - accounts hold an email address, a hashed password and sign-in records;
  - no cloud copies of study data;
  - GA4 is in use.
- [ ] The GA4 statement matches the decision on analytics for under-18 visitors (F7, F12).
- [ ] The account-deletion statement matches what is live. While deletion is gated off (F5), the notice must point to the Contact page rather than a self-service button.
- [ ] The Contact route for data requests works, and someone is assigned to answer it.
- [ ] The "Draft notice, pending legal review" banner is removed, an effective date and version are added, and indexing is switched on (`robots: { index: true }`). These are code changes, in a reviewed PR.
- [ ] The page is linked from the site footer, and the version is recorded for consent records.

Before keeping it as a draft (Option B):
- [ ] The owner accepts that the draft notice stays **publicly accessible** at `/privacy` without counsel review, although it is marked as a draft and excluded from search-engine indexing.
- [ ] `robots: { index: false }` stays in place, and the page isn't listed in the sitemap.
- [ ] No consent is collected against the draft. Cloud sync stays off (`CLOUD_SYNC_ENABLED = false`).
- [ ] The deletion and contact statements are accurate for what is live (see F5).
- [ ] A review date is set for replacing the draft with a reviewed notice.

Record:
- [ ] Decision (A, B or C): ______
- [ ] Decided by: ______. Date: ______.
- [ ] Counsel review reference, if any: ______.

## Release dependencies (historical, 2026-11-22)
**Superseded** by "Current release procedure" in the live status above. It predates owner decision I (legal review after launch) and the fifth and sixth migrations. Kept for the record.

1. **Done:** #9, #11, #6, #8 and #13 are merged and deployed (squash). #12 is closed, superseded by #13.
2. **Independent PRs onto `main`**, each after an updated branch and green CI: #14 (accessibility), #16 (H1) and #17 (M1). **#16 must be merged before the release stack** (its keyboard check expects no login control).
3. **The release stack, #7 → #10 → #15. DONE: squash-merged as `9019a1c` on 2026-11-23 with login hidden; F3 moved to the accounts-UI step:**
   - **Before merging:** the production Auth redirect URLs, the Site URL check and the password length (F3); the F13 decision; F7 is optional.
   - **Recommended:** merge #15 into #10's branch and #10 into #7's branch (no deploys), update #7 with `main` (keep the stack's `AuthButton.tsx`), wait for green CI, then squash-merge #7 once.
   - **The alternative** (squash #7, then `rebase --onto` #10 and #15) is in `PHASE_2_RELEASE.md` section 1. Don't use GitHub's "Update branch" on #10 or #15.
   - F9 has passed on staging.
4. **Production database:** in this order:
   1. F12 (legal), then F10 (inventory) and a backup;
   2. the release stack merged and deployed (it has the F4 fix and follows the gate);
   3. the function deployed before the migrations;
   4. **all four** migrations together, in this order:
      1. `20261120000000_student_accounts.sql`: tables and functions;
      2. `20261121000000_service_role_grants.sql`: grants on those tables;
      3. `20261122000000_account_deletion_gate.sql`: the gate, which replaces `request_account_deletion()`;
      4. `20261122010000_deletion_rate_limit.sql`: rate limits, which replace it again.

      Never apply the first two without the last two;
   5. the scheduler configured (`vars.ATLAS_SWEEP_URL`, `secrets.ATLAS_DELETION_SWEEP_SECRET`, `vars.ATLAS_DELETION_SWEEP_ENABLED`).
5. **Opening the deletion gate:** only after the staged verification in `PHASE_2_RELEASE.md` section 9, C.3:
   1. a full staging test with the gate open;
   2. non-destructive production checks with the gate off, including rejection of deletion requests;
   3. recorded evidence;
   4. the owner's explicit approval.

   The controlled production end-to-end test follows, and the gate is closed immediately if it fails (F5).
6. **Cloud sync:** after F12 and the owner's separate authorisation (`PHASE_2_RELEASE.md` section 9, D). Opening the deletion gate doesn't enable cloud sync.
7. **Turning the accounts UI on (ending H1):** a separate, owner-approved PR, after F3, F12 and F13. Then the live login, sign-up and reset checks, and the 7 manual inbox checks (E1).

## Merge readiness (historical)
All the PRs below are merged or closed. The later merges are recorded under "Merged PRs" above.

| PR | Ready? | Waiting on |
|---|---|---|
| #9 | Merged (squash), deployed | — |
| #11 | Merged (squash), deployed | — |
| #6 | Merged (squash), deployed | — |
| #8 | Merged (squash), deployed | — |
| #13 (replaces #12) | Merged (squash), deployed `2734e98` | — |
| #12 | Closed, superseded by #13 | — |
| #16 | Merged (squash) `357b061`, deployed, live-verified | — |
| #14 | Merged (squash) `21d0d11`, deployed, live-verified | — |
| #17 | Merged (squash) `5bc0cd8`, deployed, live-verified | — |
| #18 | Merged (squash) `367d430`, deployed, live-verified | — |
| #15 | Merged (squash) into #10's branch, `c76349d` | — |
| #10 | Merged (squash) into #7's branch, `fd71d32` | — |
| #7 | Merged (squash) `9019a1c` at the approved head `dc6e1f1` (CI run #97); deployed (Pages run #777, deployment `7988286758`); live-verified | — (F3 is still needed before the accounts UI is turned on) |

## Post-deploy verification (2026-11-21)
Read-only checks of the live site after #13 deployed, plus local gates and a staging run. No production database access; staging used synthetic accounts only.

| Check | Result |
|---|---|
| Deploy | "Deploy to GitHub Pages" succeeded for `2734e98`; the live site serves that build |
| Live crawl | 49 pages and 36 external links; 0 broken internal links. One Instagram link couldn't be checked from the audit machine (its TLS chain is intercepted locally), so it is unverified, not broken |
| Live browser | 23 pages: 0 console errors, 0 CSP violations, no horizontal overflow at 360, 390, 768 or 1280 px |
| Live journeys | 14/14: the mobile menu opens and closes with Escape and navigates; the dashboard and its 5 cards render with empty and seeded synthetic storage; all 6 dashboard routes; a chapter bookmark; the login dialog opens (not submitted) |
| Accessibility | 1 defect: on `/jee/`, the JEE Main / JEE Advanced picker had headings inside buttons and skipped from h1 to h3. Fixed in PR #14 (`phase-2-5-jee-picker-a11y`, not merged); the audit now covers `/jee/` and `/neet/`, and fails without the fix |
| Staging RLS probe | 25/25: anonymous reads denied on all 11 tables; A versus B read, update, insert-as and delete blocked; students can't switch sync on, upload study data or change `app_config`. The sync switches were `'false'` before, during and after; staging ended with 0 users and 0 rows |
| Not run | `npm run test:staging` (23 checks) switches `adult_sync_permitted` on in staging for its run, so it was not run, to keep sync off throughout. Its last result is 23/23 (`supabase/README.md`). **Replaced on 2026-11-22** by `npm run test:staging:release` (never enables sync): 63/63 |
| Live audit, 2026-11-22 | The same checks again: 14/14 journeys, 0 broken links, 0 overflow. **New defect M1:** React error #418 (×6) on `/dashboard/activity/` the day after the build; fix in #17. `/jee/` still pending #14 |
| Manual inbox checks | **NOT VERIFIED.** The 7 inbox checks in `supabase/README.md` (confirmation, reset, link reuse) have no recorded result (E1) |
| Dependencies | `npm audit`: 14 advisories (5 high, 9 moderate), all in build or dev tooling; production tree: 1 moderate (`baseline-browser-mapping`, build time only). No upgrades made |

Every merge deploys and needs the owner's explicit approval.
