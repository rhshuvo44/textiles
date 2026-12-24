# Installation Guide

**Project:** Textiles — Next.js static export template
**Verified against:** Node.js 26.15.1, npm 12.2.3, Next.js 16.5.3 (see `package.json` and `package-lock.json`)

---

## 1. Requirements

| Requirement                  | Version / note                                                                                                                        |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Node.js                      | **26.15.1** (LTS), pinned in `.nvmrc` and `.node-version`; `engines.node` is `>=26.15.1 <27`                                          |
| npm                          | **12.2.3**, declared in `packageManager`; `engines.npm` is `>=12.2.3 <13`                                                             |
| Shell                        | Any shell that can run npm scripts; Windows users see the shell/PATH note below                                                       |
| Browser for regression tests | A locally installed Chromium-based browser (Chrome, Edge, Chromium) for `npm test`; no Playwright/Vitest/Jest dependency is installed |

Install dependencies from the lockfile with `npm ci` rather than `npm install` unless
you are intentionally updating dependencies.

---

## 2. Fresh installation

```bash
# Optional: activate the pinned Node version with nvm
nvm use

# Verify toolchain versions
node --version   # v26.15.1
npm --version    # 12.2.3

# If needed, install the pinned npm globally
npm install --global npm@12.2.3

# Install exact dependencies from package-lock.json
npm ci
```

### Environment file

Copy `.env.example` to `.env.local` and add EmailJS values (the app works without them
except for form delivery):

```bash
cp .env.example .env.local
```

- Windows `cmd`: `copy .env.example .env.local`
- PowerShell: `Copy-Item .env.example .env.local`

Exact variable names, behavior, and EmailJS setup steps are in
[`EMAILJS-SETUP.md`](EMAILJS-SETUP.md). Never commit `.env.local` or put SMTP/private
secrets in `NEXT_PUBLIC_*` variables.

### Start development

```bash
npm run dev
```

Open <http://localhost:3000>.

---

## 3. Windows shell/PATH note (reproducible observation)

During the 2026-12-24 verification on this Windows workspace, different shells resolved
different Node.js/npm versions from the same machine:

```text
Git Bash:
  node --version -> v26.15.1
  npm --version  -> 12.2.3

cmd:
  node --version -> v26.13.0
  npm --version  -> 11.20.0
```

`where node` listed both a user-level wrapper/shim directory and
`C:\Program Files\nodejs\node.exe`; the order/interpretation differs between shells.
This is an environment/PATH issue, not a repository version mismatch. Before running
`npm ci` or builds on Windows:

```bash
node --version
npm --version
where node
where npm
```

Ensure the shell you use resolves **v26.15.1** and **12.2.3** (matching the CI workflow
and `packageManager`). If not, activate the correct toolchain, adjust PATH order, or run
commands from the shell that resolves the pinned versions. Do not treat older
`npm ci` behavior from an unpinned shell as a project lockfile issue.

---

## 4. Scripts

| Command                | What it does                                                                                    |
| ---------------------- | ----------------------------------------------------------------------------------------------- |
| `npm run dev`          | Starts the Next.js development server                                                           |
| `npm run build`        | Runs `next build` (static export to `out/`) then `node scripts/normalize-export-segments.mjs`   |
| `npm start`            | Serves the built `out/` directory with `serve out`                                              |
| `npm run lint`         | Runs ESLint 9 with `eslint.config.mjs`                                                          |
| `npm run typecheck`    | Runs `next typegen && tsc --noEmit` (generates missing `.next/types` first for clean checkouts) |
| `npm test`             | Runs Node's built-in test runner on the three regression test files                             |
| `npm run format`       | Writes Prettier formatting                                                                      |
| `npm run format:check` | Checks Prettier formatting                                                                      |

---

## 5. Build and preview

The project is a fully static export (`output: "export"`, `trailingSlash: true`,
`images.unoptimized: true` in `next.config.ts`). There is no Node.js server runtime and
no API route layer.

```bash
npm run build
npm run build  # second time should be safe; normalizer reports 0 files moved
npm start      # serves out/ with the local serve package
```

### Static export normalizer

Next.js 16.5.3 on Windows can emit RSC segment files in nested `__next.*` directories
because of path-separator handling. `scripts/normalize-export-segments.mjs` flattens
those files to the dotted filenames clients request, then removes the empty nested
segment directories.

The hardened normalizer:

- Fails clearly with a non-zero exit if `out/` is missing or is not a directory.
- Validates that source/destination paths stay inside `out/`.
- Pre-validates all planned moves and refuses symbolic links.
- Refuses to overwrite any existing destination and reports collisions with both
  source files/paths before changing anything.
- Reports each successful normalization (`Normalized: <from> -> <to>`) and a summary
  count.
- Verifies all expected HTML route files exist after export (34 files listed in
  `EXPECTED_HTML_ROUTES` in the script). If routes are intentionally added/removed,
  update that list.
- Is idempotent: a repeated run with no nested `__next.*` directories moves 0 files and
  still verifies the expected routes.

To run the normalizer directly:

```bash
node scripts/normalize-export-segments.mjs
```

---

## 6. Verification and regression tests

Recommended local check sequence (same as CI plus tests):

```bash
npm ci
npm run lint
npm run typecheck
npm run build
npm test
```

`npm test` requires a successful build because static-export tests inspect `out/`.
It uses only Node.js built-in test APIs (`node:test`, `node:assert`, `node:http`) and
the system Chromium-based browser for UI tests — no new test dependencies were added.

### Test files

| File                                       | Tests | What is covered                                                                                                                                                                                                                                                                                                                                                                                |
| ------------------------------------------ | ----: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `tests/normalize-export-segments.test.mjs` |     7 | Missing/non-directory `out/`; flattening and move reporting; repeat-run idempotence; refusal to overwrite existing destination; in-run collision detection before writes; missing expected route failure before writes                                                                                                                                                                         |
| `tests/static-export.test.mjs`             |     5 | All 34 expected HTML routes exist; root assets/metadata files exist (`404.html`, `sitemap.xml`, `robots.txt`, `manifest.webmanifest`, `favicon.ico`, `og-image.jpg`); web manifest JSON has required fields; no nested `__next.*` directories remain and flat segment files exist; no backend `api/` directory                                                                                 |
| `tests/ui-regression.test.mjs`             |     5 | Mobile navigation opens, closes on Escape, closes after navigation, active link state; theme toggle/persistence across reload and navigation; gallery modal opens, thumbnail switches image, Escape closes, body scroll restored, focus restored, close button works; contact form required/email validation without success toast; quote form required/email validation without success toast |

Browser tests use a tiny Chrome DevTools Protocol client over Node's built-in
WebSocket and `fetch`, served from `out/` by an in-process HTTP server. External Google
Fonts/Maps/EmailJS requests are blocked during these tests so no real email is sent.
Set `CHROME_PATH` (or `BROWSER_PATH`) if your browser is in a non-standard location, or
set `CI_BROWSER_TESTS_DISABLED=1` to skip browser tests. If no browser executable is
found, the browser tests are skipped rather than failed.

### Actual coverage and known gaps

- **No line/branch/statement coverage percentage is measured.** No coverage tool is
  installed and no `coverage` script exists. Coverage above is behavioral only.
- Browser UI tests run in headless Chromium (Chrome/Edge on Windows; common Linux
  Chrome/Chromium paths are also searched). Firefox and Safari/WebKit were not tested.
- No real EmailJS email delivery or dashboard configuration was verified (external,
  requires owner approval/credentials).
- No successful configured-form submission path is covered in automated tests.
- No automated accessibility audit (e.g., axe), visual regression, performance/Lighthouse
  test, or cross-tab theme-storage test exists.
- Tests assert selected routes/metadata, not every page's content or visual layout.
- CI workflow executes `npm test`, but a remote GitHub Actions run was **NOT VERIFIED**
  from this local environment.

---

## 7. Troubleshooting

- **`npm ci` fails on lockfile mismatch** — ensure you are in the repository root with
  the pinned npm version; do not delete `package-lock.json`.
- **`npm run typecheck` errors about `.next/types`** — `next typegen` is part of the
  script and should generate them; run `npm run typecheck` rather than bare `tsc`.
- **`Static export directory not found` when running the normalizer** — run
  `npm run build` first; the script refuses to silently succeed without `out/`.
- **`Collision detected` during build normalization** — inspect the reported source and
  destination paths; an existing flat file conflicts with a nested segment file. The
  script does not overwrite. Clean the generated `out/` directory and rebuild; if the
  collision persists, investigate duplicate output filenames before deploying.
- **`missing expected HTML route file`** — a route failed to export or routes changed.
  Confirm the route exists under `src/app/**/page.tsx`; if the change was intentional,
  update `EXPECTED_HTML_ROUTES` in `scripts/normalize-export-segments.mjs`.
- **Forms show "Email service is not configured yet."** — fill all three EmailJS
  variables for that form and restart/rebuild; see [`EMAILJS-SETUP.md`](EMAILJS-SETUP.md).
- **Browser tests skipped** — no Chrome/Edge/Chromium found in known locations; set
  `CHROME_PATH` to the browser executable and re-run `npm test`.
- **ESLint 9 deprecation warning** — tracked limitation; upgrade to ESLint 10 is blocked
  by current Next.js peer dependency ranges. Do not force-install.
