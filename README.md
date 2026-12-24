# Textiles — Next.js Static Template

A responsive textile & apparel website template built with the Next.js App Router,
TypeScript, Tailwind CSS and daisyUI.

> **Status:** pre-release (`0.1.0`). This repository is still being prepared for
> ThemeForest submission. See [`docs/themeforest-audit.md`](docs/themeforest-audit.md)
> for the current audit, open issues and roadmap.

---

## Tech stack

| Technology                   | Version        |
| ---------------------------- | -------------- |
| Next.js (App Router)         | 16.5.3         |
| React / React DOM            | 19.3.1         |
| TypeScript                   | 6.0.3 (strict) |
| Tailwind CSS                 | 4.3.5          |
| daisyUI                      | 5.8.3          |
| Swiper                       | 14.5.0         |
| React Hook Form              | 7.94.0         |
| EmailJS (`@emailjs/browser`) | 5.0.3          |
| Node.js                      | 26.15.1 LTS    |
| npm                          | 12.2.3         |

---

## Requirements

- **Node.js** `26.15.1` (latest 26.x LTS; also recorded in `.nvmrc` and `.node-version`)
- **npm** `12.2.3` (declared in `packageManager`)

If your installed npm is older, upgrade it with the npm bundled with Node.js 26:

```bash
npm install -g npm@12.2.3
```

---

## Installation

```bash
# 0. Optional: if you use nvm, select the pinned Node.js version
nvm use

# 1. Make sure npm 12.2.3 is active
npm --version

# 2. Install dependencies from the lockfile
npm ci

# 3. Create your local environment file
cp .env.example .env.local

# 4. Fill in the EmailJS values in .env.local (see below), then start development
npm run dev
```

Open <http://localhost:3000>.

If you are developing the template itself and need to update dependencies, use
`npm install` instead of `npm ci`.

### Environment variables

All required variables are listed in [`.env.example`](.env.example). They are
client-side **EmailJS** keys, which is why they use the `NEXT_PUBLIC_` prefix:

```bash
NEXT_PUBLIC_EMAILJS_CONTACT_FORM_SERVICE_ID=
NEXT_PUBLIC_EMAILJS_CONTACT_FORM_TEMPLATE_ID=
NEXT_PUBLIC_EMAILJS_CONTACT_FORM_PUBLIC_KEY=

NEXT_PUBLIC_EMAILJS_REQUEST_A_QUOTE_SERVICE_ID=
NEXT_PUBLIC_EMAILJS_REQUEST_A_QUOTE_TEMPLATE_ID=
NEXT_PUBLIC_EMAILJS_REQUEST_A_QUOTE_PUBLIC_KEY=
```

Create an account at <https://dashboard.emailjs.com>, add an email service and two
templates, then copy the IDs and public key into `.env.local`. Without these values
the forms display an error toast; the rest of the site works normally.

> **Never** place SMTP passwords, API secrets or private keys in a `NEXT_PUBLIC_`
> variable. `NEXT_PUBLIC_*` values are embedded in the public JavaScript bundle.

---

## Scripts

| Script                 | Description                                                                                             |
| ---------------------- | ------------------------------------------------------------------------------------------------------- |
| `npm run dev`          | Start the development server (Next.js 16, Turbopack default)                                            |
| `npm run build`        | Create the production static export in `out/`                                                           |
| `npm start`            | Serve the built `out/` directory locally with `serve`                                                   |
| `npm run lint`         | Run ESLint 9 with the flat config in `eslint.config.mjs`                                                |
| `npm run typecheck`    | Run `next typegen && tsc --noEmit` (generates route types for clean checkouts before type-checking)     |
| `npm test`             | Run the regression tests with Node's built-in test runner (requires a prior `npm run build`; see below) |
| `npm run format`       | Format the repository with Prettier                                                                     |
| `npm run format:check` | Check formatting without writing changes                                                                |

---

## Build and preview

This project uses a **fully static export** (`output: "export"` in
`next.config.ts`). `next build` writes a self-contained site to `out/`.

```bash
npm run build   # generates out/
npm start       # serves out/ at http://localhost:3000
```

You can also preview the output with any static file server, for example:

```bash
npx serve out
```

### Deployment model

The only supported deployment model for this release is **static hosting**.

- Build environment: Node.js `26.15.1`, npm `12.2.3`
- Install command: `npm ci`
- Build command: `npm run build`
- Output directory: `out`
- Runtime: none (HTML/CSS/JS assets only)

Deploy the contents of `out/` to any static host, for example:

- **Vercel** — import the repository and use framework preset **Next.js**,
  install command `npm ci`, build command `npm run build`, output directory `out`.
  In Project Settings → General → Node.js Version, select the latest **26.x**
  release (26.15.1) and make sure the build uses npm `12.2.3` (upgrade with
  `npm install -g npm@12.2.3` if the Node.js image bundles an older npm).
- **Netlify** — build command `npm run build`, publish directory `out`.
- **GitHub Pages / S3 / Cloudflare Pages / Nginx** — upload the contents of `out/`.

The GitHub Actions workflow reads `.nvmrc` (Node.js `26.15.1`) and installs npm
`12.2.3` explicitly so CI matches local and Vercel builds. Deployment settings on
hosted platforms are not stored in this repository and must be checked in each
provider's dashboard. No Node.js server, database or server-side API is required.
`npm run build` also runs `scripts/normalize-export-segments.mjs`, which flattens
nested `__next.*` export segments, refuses to overwrite existing files, and verifies
the expected HTML routes. Remote CI and hosting dashboards are not verified from the
repository; see [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) for the full guide.

> **Why there are no API routes:** Next.js static export cannot run request-time
> POST Route Handlers. The former `src/app/api/*` Node handlers were unused by the
> UI and incompatible with this deployment model, so they were removed. Forms are
> delivered client-side through EmailJS. See the audit report for the planned form
> architecture.

---

## Project structure

```text
textiles/
├── .github/workflows/ci.yml   # Install, lint, typecheck, build, regression tests
├── .node-version              # Node.js 26.15.1 (asdf/mise)
├── .nvmrc                     # Node.js 26.15.1 (nvm)
├── .env.example               # Documented environment variables
├── docs/
│   ├── ASSET-LICENSE-REGISTER.md      # Asset provenance/license register (owner action)
│   ├── CONTENT-OWNER-CHECKLIST.md     # Verified facts vs owner-confirmed business/legal info
│   ├── CUSTOMIZATION.md               # Configuration, theme, route and content guide
│   ├── DEPLOYMENT.md                  # Static hosting and CI deployment guide
│   ├── EMAILJS-SETUP.md               # Form env vars, EmailJS setup and manual checks
│   ├── INSTALLATION.md                # Setup, scripts, tests and troubleshooting
│   ├── PRIVACY-POLICY-OWNER-REVIEW.md # Privacy template owner/legal review checklist
│   ├── SUPPORT.md                     # Support policy status and owner decisions
│   ├── UNUSED-ASSET-REPORT.md         # Unreferenced asset inventory
│   ├── index.html                     # Short HTML documentation overview
│   └── themeforest-audit.md           # Historical technical audit and roadmap
├── scripts/
│   └── normalize-export-segments.mjs  # Flattens nested static-export segments and verifies routes
├── tests/
│   ├── normalize-export-segments.test.mjs
│   ├── static-export.test.mjs
│   └── ui-regression.test.mjs
├── public/                    # Static files copied as-is
├── src/
│   ├── app/                   # App Router routes
│   │   ├── about/
│   │   ├── career/
│   │   ├── contact/
│   │   ├── customers/
│   │   ├── gallery/
│   │   │   └── [slug]/
│   │   ├── merchandising/
│   │   ├── error.tsx          # Route error boundary
│   │   ├── loading.tsx        # Route loading state
│   │   ├── not-found.tsx      # 404 page
│   │   ├── layout.tsx         # Root layout, fonts, metadata
│   │   ├── page.tsx           # Homepage
│   │   └── globals.css        # Tailwind CSS v4 + daisyUI v5 theme tokens
│   ├── assets/                # Images imported by components
│   ├── components/
│   │   ├── Modules/           # Page-specific sections
│   │   ├── UI/                # Shared UI components
│   │   ├── form/              # Form field components
│   │   └── modal/
│   ├── config/                # Site, contact, social, navigation, font and env config
│   ├── content/               # Structured demo content
│   ├── types/
│   └── utils/
├── eslint.config.mjs          # ESLint 9 flat config
├── next.config.ts
├── package.json
├── postcss.config.mjs
└── tsconfig.json
```

---

## Customization (short version)

- **Brand name, contact details and social links:** `src/config/site.ts`,
  `src/config/contact.ts`, `src/config/social.ts` and `src/config/navigation.ts`.
  Confirm contact/legal values with [`docs/CONTENT-OWNER-CHECKLIST.md`](docs/CONTENT-OWNER-CHECKLIST.md).
- **Documentation index:** installation ([`docs/INSTALLATION.md`](docs/INSTALLATION.md)),
  customization ([`docs/CUSTOMIZATION.md`](docs/CUSTOMIZATION.md)), deployment
  ([`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md)), EmailJS setup
  ([`docs/EMAILJS-SETUP.md`](docs/EMAILJS-SETUP.md)), support status
  ([`docs/SUPPORT.md`](docs/SUPPORT.md)), privacy review
  ([`docs/PRIVACY-POLICY-OWNER-REVIEW.md`](docs/PRIVACY-POLICY-OWNER-REVIEW.md)),
  content owner checklist ([`docs/CONTENT-OWNER-CHECKLIST.md`](docs/CONTENT-OWNER-CHECKLIST.md)),
  asset register ([`docs/ASSET-LICENSE-REGISTER.md`](docs/ASSET-LICENSE-REGISTER.md)) and
  unused assets ([`docs/UNUSED-ASSET-REPORT.md`](docs/UNUSED-ASSET-REPORT.md)).
- **Navigation and demo content:** `src/config/navigation.ts` and `src/content/**`.
- **Colors and themes:** daisyUI light/dark theme tokens and `@theme` brand
  tokens in `src/app/globals.css` (Tailwind CSS v4 CSS-first configuration).
- **Typography:** font loader variables in `src/config/fonts.ts` and the
  corresponding `@theme inline` font tokens in `src/app/globals.css`.
- **Images:** `src/assets/**` (imported by components) and `public/`.
- **Page copy:** the relevant files under `src/app/**` and `src/components/Modules/**`.

---

## Security notes

- No plaintext credentials are committed to this repository.
- Earlier revisions forwarded `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_SECURE`,
  `EMAIL_USER`, `EMAIL_PASS` and `EMAIL_RECEIVER` to the browser through the
  `env` option in `next.config.ts`. That block has been removed.
- **If you deployed a build from an earlier revision with real SMTP credentials,
  rotate those credentials now.** Assume they were included in the public
  JavaScript bundle. Then remove the SMTP values from the hosting provider.
- EmailJS public keys are intentionally public, but you should still restrict them
  by domain in the EmailJS dashboard and enable its spam protection.
- Report security issues privately to the maintainer rather than opening a public
  issue.

---

## Quality checks

The same checks run in CI on pushes to `main` and on pull requests:

```bash
npm ci
npm run lint
npm run typecheck
npm run build
npm test
```

`next build` performs type checking and verifies that every statically generated
route can be exported. Linting runs separately through `npm run lint` (ESLint 9
flat config) and is part of the same CI job. `npm test` runs the Node.js built-in
test runner on the normalizer, static-export, and headless-browser UI regression
tests; it requires a prior `npm run build` because the export tests inspect `out/`.
See [`docs/INSTALLATION.md`](docs/INSTALLATION.md) for test coverage, browser
requirements, and known gaps (no measured coverage percentage, no real EmailJS
delivery, Chrome/Edge only).

---

## Changelog

### 0.1.0

- Initial pre-release.
- Toolchain updated to Node.js 26.15.1 LTS, npm 12.2.3, Next.js 16.5.3,
  React 19.3.1, TypeScript 6.0.3, Tailwind CSS 4.3.5 and daisyUI 5.8.3.
- Sprint 1 (technical foundation): static-export deployment model documented,
  SMTP variables removed from `next.config.ts`, ESLint repaired, unused and
  deprecated dependencies removed, scripts fixed, `typecheck` added,
  `.env.example` added, CI workflow added, `loading.tsx`/`error.tsx` added.
- See `docs/themeforest-audit.md` for the remaining work.
- Sprint 6.1 (documentation and pre-commit stabilization): added the nine
  documentation files under `docs/`, hardened `scripts/normalize-export-segments.mjs`,
  added Node.js built-in regression tests (`npm test`), updated CI to run them, and
  changed `typecheck` to run `next typegen && tsc --noEmit` for clean checkouts.

---

## License and support

Licensing, support policy and asset attribution are still being finalised before
marketplace submission. Until then, this repository is **not** licensed for
redistribution. Contact the author for permission. Support policy status and the
owner decisions still required are documented in [`docs/SUPPORT.md`](docs/SUPPORT.md);
asset licensing status is in
[`docs/ASSET-LICENSE-REGISTER.md`](docs/ASSET-LICENSE-REGISTER.md).

- Author: Ripon Hossain Shuvo
- Email: <rhshuvo44@gmail.com>
- Portfolio: <https://ripon.vercel.app>
