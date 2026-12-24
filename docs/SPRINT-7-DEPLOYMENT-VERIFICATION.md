# Sprint 7 — Deployment Verification

**Date:** 2026-12-24
**Repository baseline:** `main` at `377da53518fab446039ee75110667f061514e91f`
**Toolchain verified:** Node.js `v26.15.1`, npm `12.2.3`
**Status:** **LOCAL BUILD/TESTS PASS; FORMAT CHECK FAIL; REMOTE DEPLOYMENT & PRODUCTION
CHECKS NOT VERIFIED.**

No commit, push, deployment, dependency install/upgrade, production configuration, or
real email was performed in Sprint 7.

---

## 1. Local verification results (actually executed)

Commands were run in the repository root on 2026-12-24 against the baseline before
adding these Sprint 7 documents:

| Check                 | Command                           | Exit code | Result   | Evidence                                                                                                             |
| --------------------- | --------------------------------- | --------: | -------- | -------------------------------------------------------------------------------------------------------------------- |
| Toolchain             | `node --version && npm --version` |         0 | PASS     | `v26.15.1`, `12.2.3`                                                                                                 |
| Lint                  | `npm run lint`                    |         0 | PASS     | No lint errors reported                                                                                              |
| Typecheck             | `npm run typecheck`               |         0 | PASS     | `next typegen` generated types; `tsc --noEmit` succeeded                                                             |
| Build / static export | `npm run build`                   |         0 | PASS     | Next.js 16.5.3 built 39 static pages; normalizer flattened 33 nested segment files; verified 34 expected HTML routes |
| Regression tests      | `npm test`                        |         0 | PASS     | 17 tests, 17 pass, 0 fail, 0 skipped (~16.1s)                                                                        |
| Formatting check      | `npm run format:check`            |         1 | **FAIL** | Prettier reported style issues in **77 files**                                                                       |

### 1.1 Notes from executed output

- `npm run build` output included a Node warning:
  `ExperimentalWarning: localStorage is not available because --localstorage-file was
not provided` while generating static pages; build still exited 0.
- Browser regression tests launched headless Chromium and passed all five UI tests
  (mobile navigation, theme persistence, gallery modal keyboard/focus behavior, contact
  and quote form validation without sending email).
- `npm run format:check` is not part of `.github/workflows/ci.yml`; the CI workflow runs
  lint, typecheck, build, test, and output-file existence checks. This failure is an
  open repository hygiene finding; no files were formatted during Sprint 7 because
  source changes were out of scope.

### 1.2 Test inventory actually run

| Test file                                  |  Tests | Result   |
| ------------------------------------------ | -----: | -------- |
| `tests/normalize-export-segments.test.mjs` |      7 | PASS     |
| `tests/static-export.test.mjs`             |      5 | PASS     |
| `tests/ui-regression.test.mjs`             |      5 | PASS     |
| **Total**                                  | **17** | **PASS** |

`npm test` requires a prior successful `npm run build` because export tests inspect
`out/`.

---

## 2. Static export artifact facts (verified)

| Item                                         | Observed value                                                                                                                 | Status                                        |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------- |
| Deployment model                             | `output: "export"`, `trailingSlash: true`, `images.unoptimized: true`; no server runtime or API routes                         | Verified in `next.config.ts` and export tests |
| Output directory                             | `out/` (gitignored)                                                                                                            | Verified                                      |
| Expected HTML routes                         | 34; normalizer verified all 34 exist                                                                                           | Verified                                      |
| Flattened nested RSC segment files           | 33 moved on this Windows build                                                                                                 | Verified                                      |
| Export files / total bytes                   | 247 files / 20,062,043 bytes                                                                                                   | Observed                                      |
| Root output assets                           | `404.html`, `favicon.ico`, `og-image.jpg`, `manifest.webmanifest`, `robots.txt`, `sitemap.xml` present                         | Verified by tests/listing                     |
| Backend API directory in export              | None found                                                                                                                     | Verified by test                              |
| Nested `__next.*` directories remaining      | None; flat segment files retained                                                                                              | Verified by test                              |
| Unreferenced screenshots copied to output    | `out/screenshots/` includes `hero-light.png` (2,877,032 B), `mobile-view.jpg` (44,955 B), `textiles-preview.jpg` (8,369,290 B) | Observed; see asset compliance                |
| Canonical URL / sitemap / robots host        | `https://textiles.vercel.app`                                                                                                  | Observed; production domain NOT CONFIRMED     |
| Tracked env files                            | Only `.env.example`; no `.env.local` or other `.env*` present top-level                                                        | Observed                                      |
| Tracked project `LICENSE`/`COPYING`/`NOTICE` | None                                                                                                                           | Observed                                      |

### 2.1 Build normalizer behavior verified via tests

The test suite verifies the normalizer fails clearly when `out/` is missing or is not a
directory, flattens nested `__next.*` files with reporting, is idempotent on rerun,
refuses to overwrite existing flat files, detects in-run collisions before writing, and
fails before modifying anything when expected HTML routes are missing.

---

## 3. Environment and secrets review (static checks)

| Check                                                    | Result                                                                                                                                  | Status                   |
| -------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| Tracked env file is only `.env.example`                  | Confirmed                                                                                                                               | PASS                     |
| `.gitignore` ignores `.env*` except `.env.example`       | Confirmed                                                                                                                               | PASS                     |
| No SMTP env forwarding in `next.config.ts`               | Confirmed; config contains only `output`, `trailingSlash`, `images.unoptimized`, `reactStrictMode`                                      | PASS for current code    |
| Secrets in current tracked source / build output         | No hardcoded EmailJS values or SMTP credentials found; output contains EmailJS env variable name references as client config code       | PASS for observed checks |
| Historical SMTP credential exposure on prior deployments | Cannot be verified from repository; README notes earlier revisions forwarded SMTP variables and advises rotation if previously deployed | **UNVERIFIED**           |
| EmailJS production values configured in host             | No host access inspected                                                                                                                | **NOT VERIFIED**         |
| `.env.local` existence locally                           | Not present                                                                                                                             | Observed                 |

The build output was not exhaustively audited for every possible secret pattern; the
conclusion is limited to observed tracked files and generated output checks.

---

## 4. CI and hosting workflow review (file-level only)

`.github/workflows/ci.yml` exists and defines:

- Trigger: pushes to `main` and pull requests.
- Node.js via `node-version-file: .nvmrc` (26.15.1); installs npm `12.2.3` globally.
- Steps: `npm ci`, `npm run lint`, `npm run typecheck`, `npm run build`, `npm test`,
  then checks `out/index.html`, `out/about`, and `out/404.html`.

| Item                                                     | Status                                                                                       |
| -------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| Workflow file present and consistent with local commands | Verified by reading file                                                                     |
| Remote GitHub Actions run on current commits             | **NOT VERIFIED** — no remote run inspected                                                   |
| `npm run format:check` in CI                             | Not present; local format check fails (77 files)                                             |
| Clean-clone install/build walkthrough                    | **NOT PERFORMED** in Sprint 7 (would require `npm ci`/network install and fresh environment) |

---

## 5. Remote/production deployment checks (NOT PERFORMED)

The following require hosting/provider access, DNS/domain credentials, or an authorized
deployment and were **not** performed:

- [ ] Vercel project settings: framework preset, install `npm ci`, build `npm run build`,
      output `out`, Node.js 26.x (26.15.1), npm 12.2.3.
- [ ] Vercel/Netlify/other build environment contains all six `NEXT_PUBLIC_EMAILJS_*`
      values and no server secrets.
- [ ] Production deployment actually succeeds from the target branch/commit.
- [ ] Production domain configured and `siteConfig.url` updated to final domain before
      rebuilding.
- [ ] HTTPS, canonical URLs, sitemap, robots, and OG image use the production domain.
- [ ] Trailing-slash directory routing works on the host (`/path/` serves
      `/path/index.html`), and unknown URLs return the 404 page.
- [ ] Hosting headers/security headers (CSP, HSTS, frame options, etc.) configured and
      verified.
- [ ] Real browser smoke check of key routes, navigation, theme toggle, mobile menu,
      gallery modal, and console errors on production.
- [ ] Contact and quote forms send real test email on production (requires owner
      approval and EmailJS setup).
- [ ] Privacy policy is legally reviewed and effective date filled.
- [ ] All assets are license-cleared.
- [ ] Performance/accessibility audit on production (e.g., Lighthouse/axe) — not
      present in repository tests.

All items above are **NOT VERIFIED**.

---

## 6. Deployment gate and blockers

Local engineering baseline is healthy for lint, typecheck, build, and regression tests,
but deployment is **blocked** by:

1. **Formatting check failure** (77 files) — decide whether to fix before release; do
   not modify source in Sprint 7.
2. **Unverified production domain/configuration and remote deployment** — no hosting or
   CI evidence available.
3. **Unresolved compliance blockers** — asset licenses, privacy/legal review, owner
   contact facts, support/license policy.
4. **EmailJS real delivery unverified**.
5. **Unreferenced screenshots copied into `out/`** increasing package size and carrying
   unverified rights.
6. **Missing marketplace packaging and clean-clone verification** described in the
   historical roadmap (`docs/themeforest-audit.md`).

**Sprint 7 conclusion:** Local build verification **PASS** for lint/typecheck/build/test;
format check **FAIL**; remote deployment verification **NOT PERFORMED**. Deployment is
**NOT READY** for production or marketplace submission.
