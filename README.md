# Textiles — Next.js Static Template

A responsive textile & apparel website template built with the Next.js App Router,
TypeScript, Tailwind CSS and daisyUI.

> **Status:** pre-release (`0.1.0`). This repository is still being prepared for
> ThemeForest submission. See [`docs/themeforest-audit.md`](docs/themeforest-audit.md)
> for the current audit, open issues and roadmap.

---

## Tech stack

| Technology | Version |
|---|---|
| Next.js (App Router) | 15.0.3 |
| React / React DOM | 18.x |
| TypeScript | 5.x (strict) |
| Tailwind CSS | 3.4.x |
| daisyUI | 4.12.x |
| Swiper | 11.x |
| React Hook Form | 7.x |
| EmailJS (`@emailjs/browser`) | 4.x |

---

## Requirements

- **Node.js** `>= 18.18.0` (Node 20 LTS is recommended and used in CI)
- **npm** `>= 9.0.0`

---

## Installation

```bash
# 1. Install dependencies from the lockfile
npm ci

# 2. Create your local environment file
cp .env.example .env.local

# 3. Fill in the EmailJS values in .env.local (see below), then start development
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

| Script | Description |
|---|---|
| `npm run dev` | Start the development server (Turbopack) |
| `npm run build` | Create the production static export in `out/` |
| `npm start` | Serve the built `out/` directory locally with `serve` |
| `npm run lint` | Run ESLint (`next lint`) |
| `npm run typecheck` | Run `tsc --noEmit` |
| `npm run format` | Format the repository with Prettier |
| `npm run format:check` | Check formatting without writing changes |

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

- Build command: `npm run build`
- Output directory: `out`
- Runtime: none (HTML/CSS/JS assets only)

Deploy the contents of `out/` to any static host, for example:

- **Vercel** — import the repository, framework preset **Next.js**, build command
  `npm run build`, output directory `out`.
- **Netlify** — build command `npm run build`, publish directory `out`.
- **GitHub Pages / S3 / Cloudflare Pages / Nginx** — upload the contents of `out/`.

No Node.js server, database or server-side API is required.

> **Why there are no API routes:** Next.js static export cannot run request-time
> POST Route Handlers. The former `src/app/api/*` Node handlers were unused by the
> UI and incompatible with this deployment model, so they were removed. Forms are
> delivered client-side through EmailJS. See the audit report for the planned form
> architecture.

---

## Project structure

```text
textiles/
├── .github/workflows/ci.yml   # Install, lint, typecheck, build
├── .env.example               # Documented environment variables
├── docs/
│   ├── index.html
│   └── themeforest-audit.md   # Technical audit and roadmap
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
│   │   └── globals.css
│   ├── assets/                # Images imported by components
│   ├── components/
│   │   ├── Modules/           # Page-specific sections
│   │   ├── UI/                # Shared UI components
│   │   ├── form/              # Form field components
│   │   └── modal/
│   ├── db/data.tsx            # Demo content and navigation data
│   ├── types/
│   └── utils/
├── .eslintrc.json
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts
└── tsconfig.json
```

> Some pages described in the sales copy (Products, Services, Blog, Privacy Policy,
> Sustainability, Quality Control, Certifications, Manufacturing Process) are **not
> implemented yet**. They are tracked in the audit report and will be delivered in a
> later sprint. Do not advertise them as available until then.

---

## Customization (short version)

- **Brand name and contact details:** currently hard-coded in
  `src/components/UI/Navbar.tsx`, `src/components/UI/Footer.tsx`,
  `src/app/layout.tsx` and `src/db/data.tsx`. A central configuration file is
  planned (see audit §22).
- **Navigation and demo content:** `src/db/data.tsx`.
- **Colors and typography:** `tailwind.config.ts` and `src/app/layout.tsx`.
- **Images:** `src/assets/image/**` (imported by components) and `public/`.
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
```

`next build` also performs type checking and linting, and verifies that every
statically generated route can be exported.

---

## Changelog

### 0.1.0

- Initial pre-release.
- Sprint 1 (technical foundation): static-export deployment model documented,
  SMTP variables removed from `next.config.ts`, ESLint repaired, unused and
  deprecated dependencies removed, scripts fixed, `typecheck` added,
  `.env.example` added, CI workflow added, `loading.tsx`/`error.tsx` added.
- See `docs/themeforest-audit.md` for the remaining work.

---

## License and support

Licensing, support policy and asset attribution are still being finalised before
marketplace submission. Until then, this repository is **not** licensed for
redistribution. Contact the author for permission.

- Author: Ripon Hossain Shuvo
- Email: <rhshuvo44@gmail.com>
- Portfolio: <https://ripon.vercel.app>
