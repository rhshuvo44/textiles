# Deployment Guide

**Deployment model:** fully static export (`next.config.ts`: `output: "export"`,
`trailingSlash: true`, `images.unoptimized: true`). There is no Node.js runtime,
database, or server/API route in the deployed artifact.

**Remote deployment status:** Vercel dashboard settings, production deployment, domain
configuration, and the remote GitHub Actions run are **NOT VERIFIED** from this local
environment. No deployment was performed during Sprint 6.1.

---

## 1. Build artifact

```bash
npm ci
npm run lint
npm run typecheck
npm run build
npm test
```

`npm run build` runs:

1. `next build` — generates the static site in `out/`.
2. `node scripts/normalize-export-segments.mjs` — flattens nested `__next.*` RSC
   segment files if Next.js emits them on this platform, verifies the expected HTML
   route files, and exits non-zero on missing output, path issues, collisions, or
   overwrite attempts.

Deploy the entire contents of `out/` (not the repository root).

Expected toolchain (matching `package.json`, `.nvmrc`, `.node-version`, and CI):

- Node.js **26.15.1**
- npm **12.2.3** (CI installs it globally with `npm install --global npm@12.2.3`)

If you build on Windows, confirm the active shell resolves these exact versions before
building; see the reproducible Windows PATH note in [`INSTALLATION.md`](INSTALLATION.md).

---

## 2. Environment variables (build-time only)

The forms read six public variables via `src/config/env.ts`:

```bash
NEXT_PUBLIC_EMAILJS_CONTACT_FORM_SERVICE_ID
NEXT_PUBLIC_EMAILJS_CONTACT_FORM_TEMPLATE_ID
NEXT_PUBLIC_EMAILJS_CONTACT_FORM_PUBLIC_KEY
NEXT_PUBLIC_EMAILJS_REQUEST_A_QUOTE_SERVICE_ID
NEXT_PUBLIC_EMAILJS_REQUEST_A_QUOTE_TEMPLATE_ID
NEXT_PUBLIC_EMAILJS_REQUEST_A_QUOTE_PUBLIC_KEY
```

Because these are `NEXT_PUBLIC_*` values, Next.js inlines them into the client bundle
**at build time**. Set them in the hosting provider's build environment (or `.env.local`
for a local build) and rebuild/redeploy after any change. Never commit `.env.local` or
put SMTP/private secrets in `NEXT_PUBLIC_*` variables. Without the values, the rest of
the site works and form submissions show `Email service is not configured yet.`

Full EmailJS setup instructions, including domain restriction and manual delivery
verification, are in [`EMAILJS-SETUP.md`](EMAILJS-SETUP.md).

---

## 3. Static hosting configuration

| Setting          | Value                            |
| ---------------- | -------------------------------- |
| Install command  | `npm ci`                         |
| Build command    | `npm run build`                  |
| Output directory | `out`                            |
| Runtime          | none (static HTML/CSS/JS/assets) |
| Node.js          | 26.15.1 (26.x)                   |
| npm              | 12.2.3                           |

### Vercel (intended settings; dashboard NOT VERIFIED)

- Import the repository and use the **Next.js** framework preset.
- Install command `npm ci`, build command `npm run build`, output directory `out`.
- In Project Settings → General → Node.js Version, select the **26.x** release
  (26.15.1).
- Ensure the build uses npm `12.2.3`; install it globally in the build command or via
  the project's build configuration if the Node.js image bundles an older npm.
- Add the six `NEXT_PUBLIC_EMAILJS_*` variables in Project Settings → Environment
  Variables for the environments you build, then redeploy.
- Dashboard settings and an actual deployment were **not** inspected or verified in
  this repository/session. Confirm them manually in Vercel before launch.

The README also documents the same intended Vercel settings.

### Other static hosts

- **Netlify:** build command `npm run build`, publish directory `out`; set the six
  environment variables in Site configuration → Environment variables.
- **GitHub Pages / Cloudflare Pages / S3 + CDN / Nginx:** upload the contents of
  `out/`. Set environment variables at build time. Because the site uses
  `trailingSlash: true`, route directories contain `index.html`; configure the host to
  serve directory index files. Configure a custom 404 page using the exported
  `404.html` if the host supports it (host-specific setup is **NOT VERIFIED** here).
- No rewrite rules are required for normal directory-based navigation, but verify
  your host serves `/path/` from `/path/index.html` and that unknown URLs return the
  404 page.

---

## 4. CI (GitHub Actions)

`.github/workflows/ci.yml` runs on pushes to `main` and pull requests:

1. Checkout
2. `actions/setup-node@v4` with `node-version-file: .nvmrc` and npm cache
3. `npm install --global npm@12.2.3`
4. Print `node --version` and `npm --version`
5. `npm ci`
6. `npm run lint`
7. `npm run typecheck`
8. `npm run build`
9. `npm test`
10. Verify `out/index.html`, `out/about`, and `out/404.html` exist

**Remote status:** The workflow file is in the repository, but an actual GitHub
Actions run is **NOT VERIFIED** from this local session. Push/PR checks must be
confirmed in the GitHub Actions UI.

---

## 5. Post-deployment verification checklist (manual)

Mark each item only after inspecting the real deployed site:

- [ ] Homepage, product, service, gallery detail, blog detail, and 404 pages load.
- [ ] Navigation/footer links resolve with trailing slashes; no console errors.
- [ ] Dark/light theme toggle works and persists across reloads.
- [ ] Mobile menu opens/closes and locks/restores state correctly.
- [ ] Gallery modal opens, switches thumbnails, closes with Escape/close/backdrop.
- [ ] Contact and quote forms show validation errors for invalid input.
- [ ] With production EmailJS variables set, submit a test inquiry and confirm both
      the success toast and the received email (requires owner approval and
      credentials; currently **NOT VERIFIED**).
- [ ] Privacy policy is legally reviewed and the effective date is filled in
      (currently template only; **OWNER ACTION REQUIRED**).
- [ ] All assets are license-cleared (currently **UNVERIFIED**; see
      [`ASSET-LICENSE-REGISTER.md`](ASSET-LICENSE-REGISTER.md)).
- [ ] Canonical URL, sitemap, and robots output use the final production domain.
- [ ] Vercel/hosting environment variables and domain restrictions are set as
      intended.

## 6. Known limitations

- ESLint 9 (`9.39.5`) emits an npm deprecation warning; ESLint 10 and TypeScript 7
  are not adopted because upstream peer dependency ranges do not support them yet. Do
  not force-install.
- No server-side rendering/runtime, API routes, or server-side secrets are supported.
- Automated tests do not cover real EmailJS delivery, Safari/Firefox rendering, or
  visual/accessibility audits; see [`INSTALLATION.md`](INSTALLATION.md) for actual
  test coverage and gaps.
- Asset licenses, privacy/legal text, and final support/marketplace licensing are
  unresolved blockers tracked in the owner documents.
