# Customization Guide

**Scope:** How to change the template's verified configuration points. Every path
below exists in the repository at the time of review (2026-12-24). Anything that
requires owner-provided facts (contact details, legal text, licenses, social URLs) is
listed as an owner action in [`CONTENT-OWNER-CHECKLIST.md`](CONTENT-OWNER-CHECKLIST.md).

---

## 1. Where things live

| What to change                                                                                                                      | File(s)                                                                     |
| ----------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| Brand name, legal name, title, description, URL, locale, OG image metadata, author, contact details, WhatsApp/map URL, social links | `src/config/site.ts`                                                        |
| Contact cards (address, phone, email, WhatsApp, hours labels/icons)                                                                 | `src/config/contact.ts`                                                     |
| Social links shown in footer/UI                                                                                                     | `src/config/social.ts`, `src/config/site.ts` (`social`)                     |
| Primary navigation and footer link groups                                                                                           | `src/config/navigation.ts`                                                  |
| Google Fonts loaders and CSS variables                                                                                              | `src/config/fonts.ts`                                                       |
| EmailJS environment variable mapping                                                                                                | `src/config/env.ts`, `.env.example`                                         |
| Colors, dark/light theme tokens, radii, brand text tokens                                                                           | `src/app/globals.css`                                                       |
| Structured page content (demo data)                                                                                                 | `src/content/*.ts`, `src/content/*.tsx`                                     |
| Page structure, static route copy, page-level sections                                                                              | `src/app/**/page.tsx`, `src/components/Modules/**`                          |
| Shared UI (navbar, theme toggle, footer, modals, form fields)                                                                       | `src/components/UI/**`, `src/components/modal/**`, `src/components/form/**` |
| Next.js static-export settings                                                                                                      | `next.config.ts`                                                            |
| TypeScript compiler options                                                                                                         | `tsconfig.json`                                                             |
| ESLint flat config                                                                                                                  | `eslint.config.mjs`                                                         |
| PostCSS / Tailwind / daisyUI plugin setup                                                                                           | `postcss.config.mjs`, `src/app/globals.css`                                 |

There is **no** `src/config/theme.ts` or `tailwind.config.ts` in the current project:
the theme is configured CSS-first in `src/app/globals.css`.

---

## 2. Brand, contact, and SEO metadata

Edit `src/config/site.ts`:

- `name`, `legalName`, `title`, `description`, `keywords`
- `url` — used for canonical URLs, sitemap, robots, and structured metadata. It is
  currently `https://textiles.vercel.app`; change it to the final production domain
  before launch and rebuild. `src/lib/seo.ts`, `src/app/sitemap.ts`, and
  `src/app/robots.ts` derive URLs from it.
- `ogImage` (`/og-image.jpg`), `ogImageWidth`, `ogImageHeight`, `ogImageAlt` — replace
  `public/og-image.jpg` with an image matching these dimensions (1200×630) and verify
  its license/provenance.
- `author`, `branding` — author metadata and logo text; `logoImage` is currently `null`.
- `contact` — address, phones, email, WhatsApp display/URL, hours, map embed URL.
  **Confirm each value with the owner** (see content owner checklist); the phone array
  currently contains the same number twice, and the map URL label differs from the
  configured address.
- `social` — currently only WhatsApp. Add only verified, owned profiles.

Images in `public/` (such as `favicon.ico` and `og-image.jpg`) are served from the root
and copied into `out/` unchanged.

---

## 3. Navigation and routes

`src/config/navigation.ts` drives the header links (`navLinks`) and footer groups
(`footerLinkGroups`). Paths intentionally use trailing slashes to match
`trailingSlash: true` in `next.config.ts`.

Current static routes under `src/app/`:

- `/`, `/about/`, `/services/`, `/products/`, `/blog/`, `/contact/`
- `/career/`, `/certifications/`, `/clients/`, `/customers/`, `/gallery/`,
  `/manufacturing-process/`, `/merchandising/`, `/privacy-policy/`,
  `/quality-control/`, `/sustainability/`
- Dynamic static-param routes: `/services/[slug]/`, `/products/[slug]/`,
  `/gallery/[slug]/`, `/blog/[slug]/` (generated with `dynamicParams = false`)

### Adding or removing a route

If you add or remove a page that changes the exported HTML files, update:

1. `EXPECTED_HTML_ROUTES` in `scripts/normalize-export-segments.mjs` (the build
   normalizer fails if an expected HTML file is missing).
2. `src/app/sitemap.ts` for the canonical URL list.
3. `tests/static-export.test.mjs` expectations if the route set changes.
4. Any navigation/footer links pointing to the route.

---

## 4. Colors, themes, and typography

### Theme tokens (`src/app/globals.css`)

The template uses Tailwind CSS v4 + daisyUI v5 via CSS plugins:

- daisyUI themes `light` (default) and `dark` define semantic colors
  (`--color-primary`, `--color-secondary`, `--color-accent`, base colors,
  status colors, radii, border, etc.).
- An `@theme` block defines brand accent shades used by components:
  `--color-primary-strong: #006b96`, `--color-primary-dark: #00577a`,
  `--color-secondary-strong: #be185d`, `--color-accent-strong: #047857`.
- `--brand-text`, `--brand-text-secondary`, `--brand-text-accent`, and `--brand-ring`
  are separate light/dark accessible text/focus colors.

To re-brand:

1. Change the theme token values in the two `@plugin "daisyui/theme"` blocks.
2. Update the `@theme` brand shades and the `:root` / `[data-theme="dark"]` brand text
   tokens.
3. Check contrast (WCAG AA) for any text/focus colors you change; the existing
   comments in `globals.css` explain why darker text shades are used in light mode.
4. Replace the theme's images with licensed assets (see
   [`ASSET-LICENSE-REGISTER.md`](ASSET-LICENSE-REGISTER.md)).

Theme switching is implemented in `src/components/UI/ThemeToggle.tsx` and stored in
`localStorage` under the key `theme`; `src/app/layout.tsx` applies the saved theme
before hydration via an inline script. Do not change the storage key casually —
existing visitors' saved preferences depend on it.

### Fonts (`src/config/fonts.ts`)

Three Google Fonts are loaded with `next/font/google`:

- `Rubik` → CSS variable `--font-rubik-next`
- `Playfair_Display` → `--font-playfair-next`
- `Montserrat` → `--font-montserrat-next`

`src/app/globals.css` maps these to Tailwind utilities in `@theme inline`
(`--font-rubik`, `--font-playfair`, `--font-montserrat`). To change a font, update the
loader and weights in `src/config/fonts.ts` (or the `@theme inline` mapping) and
confirm that the font license is acceptable for your distribution. Font license
notices are not bundled in the repository (see asset register).

---

## 5. Content and forms

- Structured demo content lives under `src/content/`: `home.tsx`, `about.tsx`,
  `services.ts`, `products.ts`, `gallery`, `blog.ts`, `contact.ts`,
  `merchandising.tsx`, `customers.ts`, `careers.ts`, plus the `index.ts` barrel.
- Some arrays are intentionally empty (for example `milestones`, `teamMembers`,
  `certifications` in `about.tsx`, and entries in `customers.ts`/`careers.ts`) because
  earlier placeholder/fabricated content was removed. Only add verified business
  information and licensed assets.
- Contact and quote forms live in
  `src/components/Modules/contact/ContactForm.tsx` and
  `src/components/Modules/merchandising/RequestAQuote.tsx`. They validate with React
  Hook Form and send through EmailJS only when all three environment variables for
  that form are present. See [`EMAILJS-SETUP.md`](EMAILJS-SETUP.md) for field names,
  variables, and error messages.
- Subject options for the contact form come from `src/content/contact.ts`; quote
  options (styles, fabrics, yarns) come from `src/content/merchandising.tsx`.
  `SelectField` (`src/components/form/SelectField.tsx`) enforces required selection.

---

## 6. Images and assets

- Images imported by components live under `src/assets/image/` and are processed by
  Next.js with `images.unoptimized: true` (required for static export).
- Files under `public/` are copied verbatim to `out/` (including `public/screenshots/`
  even though they are not referenced by the app).
- Every image must be license-cleared before distribution. Start with
  [`ASSET-LICENSE-REGISTER.md`](ASSET-LICENSE-REGISTER.md) and
  [`UNUSED-ASSET-REPORT.md`](UNUSED-ASSET-REPORT.md).
- Do not present the files under `src/assets/image/ST&A Document/` as company
  certifications; the audit found them to be unrelated historical documents.

---

## 7. Legal pages

`src/app/privacy-policy/page.tsx` is an editable template with explicit "Owner
confirmation required" notes and an effective-date placeholder
(`[Owner to confirm effective date]`). Complete the checklist in
[`PRIVACY-POLICY-OWNER-REVIEW.md`](PRIVACY-POLICY-OWNER-REVIEW.md) and obtain legal
review before publishing or removing the template notice.

---

## 8. Configuration changes that affect the build

- Changing routes or metadata: update the static-export route list/tests as described
  above and run `npm run build` + `npm test`.
- Changing `next.config.ts`: keep `output: "export"` and `images.unoptimized: true`
  unless you intentionally change the deployment model; there are no API routes.
- Changing `tsconfig.json`: keep `strict: true`, `noEmit: true`, and `skipLibCheck:
true` (currently retained to avoid checking dependency declaration files; do not
  change it without verifying `npm run typecheck` and `npm run build`). Run
  `npm run typecheck` (which runs `next typegen && tsc --noEmit`) after changes.
- Linting uses ESLint 9 with `eslint.config.mjs`. ESLint 10 is not adopted because
  current Next.js peer ranges for `eslint-config-next@16.5.3`'s plugins do not yet
  support it; do not use `--force` or legacy peer flags.

---

## 9. After customizing

```bash
npm run lint
npm run typecheck
npm run build
npm test
```

Review `README.md`, [`INSTALLATION.md`](INSTALLATION.md), and the owner checklist
before any deployment or marketplace packaging.
