# Ajay Sahu Physics — Website

Next.js (App Router) rebuild of [ajaysahuphysics.com](https://ajaysahuphysics.com), built as a static export and deployed to GitHub Pages via GitHub Actions.

## Pages

Home, About, Contact, Blog, Notes, Formula Sheet, DPP, PYQ, Video Lectures, Class 11, Class 12, JEE, NEET.

## Stack

- Next.js 16 (App Router, static export)
- TypeScript
- Tailwind CSS v4
- Self-hosted fonts via `@fontsource` (Source Serif 4, Source Sans 3)

## Local development

```bash
npm install
npm run dev
```

## Production build (static export)

```bash
npm run build
```

Outputs static HTML/CSS/JS to `/out`, ready for any static host.

## Tests and checks

```bash
npm test                         # unit, integration and database/RLS tests (Vitest; PGlite for Postgres)
npm run build                    # static export + CSP injection, then:
node scripts/verify-build.mjs    # URLs, sitemap, robots, titles, canonicals, links, OG images
npm run test:build-output        # post-build checks (withheld content, CSP)
npm run test:e2e                 # headless-Chrome E2E, accessibility audit, phone overflow, keyboard
# Optional: real two-session tests on a DISPOSABLE local PostgreSQL (superuser); skipped otherwise.
# Each suite needs its OWN fresh cluster (the test auth shim creates cluster-wide roles).
ATLAS_TEST_PG_URL=postgres://postgres@127.0.0.1:<port>/postgres npx vitest run src/lib/__tests__/db-withdraw-concurrency.test.ts   # migrations 1-9
ATLAS_TEST_PG_URL=postgres://postgres@127.0.0.1:<other-port>/postgres npx vitest run src/lib/__tests__/db-seed-concurrency.test.ts # migrations 1-10
```

Staging only (never production; see `supabase/README.md`). `supabase/staging/guard.mjs` refuses every project except staging:

```bash
npm run staging:check                # validates .env.staging.local offline (no values printed)
npm run test:staging:release         # the safe release check; never enables sync
npm run test:staging:deletion-gate   # deletion gate and rate limits; opens only the deletion gate, for its run
npm run test:staging:browser         # real UI journey against staging (needs `npm run dev`)
```

**Don't run `npm run test:staging`** (owner decision, 2026-11-22). It switches staging's `adult_sync_permitted` on for its run, and cloud sync must never be enabled. It's kept for reference only.

## Student accounts (Phase 2)

Accounts are optional and study progress stays in the browser. Cloud copies of study data are built but switched **off** (`CLOUD_SYNC_ENABLED = false`) until their release gates pass and the owner authorises activation. `ACCOUNTS_UI_ENABLED = false` hides login. Withdrawing cloud-copy consent deletes the account's cloud copy and leaves the browser's progress in place (decision J; migrations `20261126100000` and `20261127000000`). Migration `20261130120000` makes the database decide which device creates a new cloud copy (`seed_cloud_copy()`) and routes every cloud write through `push_cloud_rows()`; students lose direct INSERT and UPDATE on the six cloud tables. **The current app doesn't call those two functions yet (Stage 4D, not started), so migration 10 must not be applied anywhere until Stage 4D is ready.** Migrations 8, 9 and 10 aren't applied to any database; they're tested in PGlite, against disposable local PostgreSQL 17 and in CI, not on Supabase staging or production. Formal legal review is scheduled after launch (owner decision I); no legal approval is claimed. Live status: [`docs/PHASE_2_TRACKER.md`](docs/PHASE_2_TRACKER.md). Architecture, database, environment variables, security, export and deletion, the production runbook and rollback are in [`docs/PHASE_2_RELEASE.md`](docs/PHASE_2_RELEASE.md). Database and staging setup: [`supabase/README.md`](supabase/README.md).

## Continuous integration

`.github/workflows/ci.yml` runs on every pull request and on pushes to any branch except `main`: type-check, lint, unit tests, production build, `scripts/verify-build.mjs`, the build-output checks (`test:build-output`) and the headless-Chrome E2E and keyboard checks (`test:e2e`). It has read-only permissions, uses no secrets and never deploys. The job is named `ci`, and `main` requires it to pass before merging. It doesn't require the branch to be up to date with `main`, so update a branch before merging it.

`.github/workflows/e2e-browsers.yml` runs the same E2E and keyboard checks in Firefox and WebKit on every pull request (`e2e-firefox`, `e2e-webkit`; not required).

`.github/workflows/db-concurrency.yml` runs the real two-session PostgreSQL tests in one job (`db-concurrency`; not required), each suite against its own disposable PostgreSQL 17 service container that exists only for that job: `db-withdraw-concurrency.test.ts` (migrations 1–9, port 5432) and `db-seed-concurrency.test.ts` (migrations 1–10, port 5433). `ATLAS_REQUIRE_PG=1` makes a missing database fail instead of skip; the second suite runs even if the first fails, and either failure fails the job. Read-only permissions, no secrets; the tests refuse any database that isn't on `localhost` or `127.0.0.1`. In `ci` these two suites are skipped (no database).

`.github/workflows/deletion-sweep.yml` is the hourly account-deletion sweep. It's inert until the repository variable `ATLAS_DELETION_SWEEP_ENABLED` is `true` (not set).

## Deployment

Pushing to `main` (in practice, merging a pull request) triggers `.github/workflows/deploy.yml`, which builds the site and deploys `/out` to GitHub Pages. Its jobs run only on `main`, so a feature branch can never be published by mistake.

## Brand

- Navy `#0b1f45`, Gold `#c9a84c`, White
- Display font: Source Serif 4. Body font: Source Sans 3.
- Tagline: "Build clarity. Master Physics."
