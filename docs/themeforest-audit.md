# ThemeForest Pre-Submission Technical Audit — Textiles

**Audit date:** 10 December 2026
**Auditor role:** Senior Next.js Architect / TypeScript Engineer / UI-UX Reviewer / QA Engineer / Envato Reviewer (simulated)
**Repository:** https://github.com/rhshuvo44/textiles
**Live demo checked:** https://textiles.vercel.app
**Repository commit inspected:** `baef701` (`main`, clean working tree, 134 tracked files)
**Report status:** AUDIT ONLY — no application source was modified, renamed or deleted during the audit.

> **Post-audit toolchain update (22 December 2026):** After this audit, the
> repository was updated to Node.js 26.15.1 LTS, npm 12.2.3, Next.js 16.5.3,
> React 19.3.1, TypeScript 6.0.3, Tailwind CSS 4.3.5 and daisyUI 5.8.3. The
> legacy `.eslintrc.json`, `tailwind.config.ts` and `src/config/theme.ts` were
> replaced by `eslint.config.mjs` and the Tailwind v4 CSS-first token setup in
> `src/app/globals.css`; `next lint` was replaced by `npm run lint` (ESLint 9).
> Version-specific findings below describe the 10 December 2026 baseline
> (`baef701`) and are retained as a historical record. See the repository
> `README.md` for the current toolchain, commands and static deployment settings.

---

## Audit method and limits (read first)

This audit is based on:

- Full source inspection of every file under `src/`, `public/`, `docs/`, and all root configuration files.
- Direct HTTP checks of the live demo (route status codes, rendered `<title>`, meta tags, image and JS payload sizes).
- Visual inspection of representative image assets.
- Arithmetic contrast-ratio calculation for the actual hex values in the theme.
- Static analysis of CSS/JS bundles served by the live demo.

**Not performed, and therefore not claimed:**

- `npm run build` / `npm run dev` were **not executed**. `node_modules` is absent and installing dependencies was explicitly out of scope.
- No browser rendering, screenshot comparison, or viewport emulation. No Playwright/Puppeteer available.
- No Lighthouse run. **No Lighthouse scores are reported.**
- No axe-core run. Accessibility findings are source-code verified, with browser-dependent items labelled as risks.
- No form submission to the live EmailJS account, and no email delivery test.
- No screen-reader, keyboard-only, or cross-browser session.

Where a finding could not be executed, it is described as **"code-verified"** or **"high-confidence"**, not as a test result. Verified live-demo data may differ from the repository if Vercel is serving an older deploy.

---

## 1. Executive Summary

**Verdict: NOT READY for ThemeForest submission.** This is a visually promising template with a coherent textile/corporate art direction and a reasonable App Router foundation, but it currently has **7 P0 blockers, 14 P1 issues, 13 P2 issues and 10 P3 issues (44 findings)**. Submitting now would very likely result in rejection, and several issues create legal/licensing exposure for both author and buyer.

### What is genuinely good

- Clear, premium visual direction (Playfair + Rubik/Montserrat, deep hero imagery, consistent corporate tone).
- App Router is used correctly for the pages that exist; `generateStaticParams` is used for gallery detail routes.
- TypeScript `strict` is enabled and there is very little `any` usage.
- Per-page `metadata` exports exist for the seven implemented routes, and most content images have alt text.
- Reusable building blocks exist (`BannerSection`, `SectionHeader`, `ShowcaseSection`, `Modal`, form fields).
- The gallery preview modal and FAQ accordion are implemented and usable.
- JS payload is comparatively modest (~226 KB uncompressed across 22 chunks on the homepage); the main performance problem is images, not JavaScript.

### What blocks submission

1. **Build/deployment model conflict** — `output: "export"` is incompatible with the POST Route Handlers in `src/app/api/*`. The build path is internally contradictory.
2. **Broken lint toolchain** — ESLint configs reference packages that are not installed (`eslint-config-next`, `typescript-eslint`, `eslint-plugin-react`). `npm run lint` cannot run, and the Next build lint step is a high-confidence failure.
3. **SMTP credential exposure** — `next.config.ts` publishes `EMAIL_PASS` and related SMTP values to the browser through the `env` option.
4. **Misleading certification content** — the four "certifications" shown on the About page are photographs of unrelated historical documents (a 1945 Australian military discharge, a page of the US Constitution, and two early-20th-century Russian railway documents), verified visually.
5. **Incomplete page set** — at least 9 required pages are missing, and the Blog "routes" are two **0-byte, incorrectly named Pages Router files**.
6. **Non-functional forms out of the box** — the live bundle still contains the literal `process.env.NEXT_PUBLIC_EMAILJS_*` references (not inlined), so EmailJS throws; there is no `.env.example`; and the Toastify stylesheet is not loaded.
7. **Unlicensed/placeholder brand assets** — client logos are generic logo templates containing "SLOGAN HERE" / "TAGLINE GOES HERE"; team photos are stock portraits of real people; no license register exists.

### Overall readiness by area

| Area                         | Status         | Basis                                                                |
| ---------------------------- | -------------- | -------------------------------------------------------------------- |
| Build & tooling              | 🔴 Blocker     | Conflicting static export/API, missing lint dependencies             |
| Pages & content completeness | 🔴 Blocker     | 9+ pages missing, blog empty                                         |
| Legal / asset licensing      | 🔴 Blocker     | Mismatched certificates, placeholder logos, no license record        |
| Security                     | 🔴 Blocker     | SMTP secrets exposed via client env                                  |
| Performance                  | 🔴 High risk   | 16.2 MB of images on the homepage, originals up to 7990×5327         |
| SEO                          | 🟠 Partial     | Metadata API used, but no canonical/sitemap/robots; OG image 404s    |
| Accessibility                | 🟠 Partial     | Good labels in places, but contrast, modal, nav and motion issues    |
| Documentation                | 🔴 Blocker     | Inaccurate/contradictory docs; no env or license guide               |
| UI/UX                        | 🟠 Promising   | Strong direction; dead CTAs, dark-mode defects, inconsistent systems |
| Packaging                    | 🔴 Not started | No changelog, license, support policy, or submission ZIP structure   |

---

## 2. Project Overview

| Item                            | Finding                                                                                                                                                          |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Product name                    | "Textiles" / "Textiles & Apparel" / "Sarkar Textiles" (three different names in use)                                                                             |
| Framework                       | Next.js **15.0.3**, App Router, `src/` directory                                                                                                                 |
| Language                        | TypeScript **5.7.2**, `strict: true`                                                                                                                             |
| UI                              | React **18.3.1**, Tailwind CSS **3.4.17**, daisyUI **4.12.22**                                                                                                   |
| Build target                    | Static export (`output: "export"`, `trailingSlash: true`, images unoptimized)                                                                                    |
| Deployment                      | Vercel demo; README also describes Node/SSR hosting (contradictory)                                                                                              |
| Implemented routes              | `/`, `/about`, `/merchandising`, `/customers`, `/career`, `/gallery`, `/gallery/[slug]`, custom 404                                                              |
| Intended pages that are missing | Services, Service Details, Products, Product Details, Manufacturing Process, Sustainability, Quality Control, Certifications, Blog, Blog Details, Privacy Policy |
| Static assets                   | `src/assets` ≈ 67 MB, `public` ≈ 11 MB (≈ 78 MB total)                                                                                                           |
| Source size                     | 63 `.tsx` files, 31 of them client components                                                                                                                    |
| Tests / CI                      | None (no test runner, no GitHub Actions)                                                                                                                         |
| Package version                 | `0.1.0` while documentation claims `v1.0.0`                                                                                                                      |

---

## 3. Repository Structure

### 3.1 Actual structure (abridged)

```text
textiles/
├── .eslintrc.json            # legacy config
├── eslint.config.mts         # flat config (imports missing packages)
├── next.config.ts            # output:"export" + client-exposed env
├── package.json / lock
├── postcss.config.mjs
├── tailwind.config.ts
├── tsconfig.json
├── README.md                 # first ~160 lines are commented out
├── docs/index.html           # ~40-line stub, describes Pages Router
├── public/
│   ├── favicon.ico           # 168 KB
│   └── screenshots/          # 3 files, incl. 8.0 MB preview JPG
└── src/
    ├── app/
    │   ├── api/contact/route.ts        # POST Route Handler
    │   ├── api/quote/route.ts          # POST Route Handler
    │   ├── blog/index.tsx              # 0 bytes, NOT a route
    │   ├── blog/[slug].tsx             # 0 bytes, NOT a route
    │   ├── (7 real routes + 404)
    │   ├── fonts/Geist*.woff           # unused
    │   └── globals.css
    ├── assets/image/                    # 67 MB, incl. .zip and "ST&A Document"
    ├── components/
    │   ├── Modules/{about,career,contact,customers,gallery,home,merchandising}
    │   ├── UI/, form/, modal/
    ├── config/envConfig.ts             # empty stub
    ├── db/data.tsx                     # 763-line monolith
    ├── types/index.ts
    └── utils/{getValidImage,slugify}.ts
```

### 3.2 Missing or unexpected items

| Item                                          | Status                                                            | Impact                               |
| --------------------------------------------- | ----------------------------------------------------------------- | ------------------------------------ |
| `.env.example`                                | **Missing** (and `.gitignore` has `.env*`, which would ignore it) | Buyers cannot configure forms        |
| `LICENSE` / asset license register            | **Missing**                                                       | Envato licensing requirement         |
| `CHANGELOG.md`                                | **Missing**                                                       | Marketplace requirement              |
| `public/robots.txt`, `sitemap.xml`            | **Missing** (both live 404)                                       | SEO                                  |
| `public/og-image.png`, `apple-touch-icon.png` | **Missing** but referenced                                        | Broken social cards/icons            |
| `error.tsx`, `loading.tsx`                    | **Missing**                                                       | No graceful failure/loading states   |
| `.github/workflows`                           | **Missing**                                                       | No automated verification            |
| Tests                                         | **Missing**                                                       | No regression safety                 |
| `public/` brand assets                        | Only favicon + screenshots                                        | No logo file, no demo screenshot set |

### 3.3 Anomalies

- `src/app/blog/index.tsx` and `src/app/blog/[slug].tsx` are **0 bytes** and use the wrong file convention. In App Router, only `page.tsx` creates a route, so the blog is completely inaccessible (live `/blog/` returns **404**).
- `src/assets/image/product/PH-689062043095787.zip` (280 KB) is an unreferenced archive shipped inside source assets.
- `src/assets/image/ST&A Document/` contains space characters in the folder name and four scanned documents (see §15).
- `src/app/fonts/Geist*.woff` are unused (no `Geist` reference anywhere), adding ~134 KB to the package.
- `public/screenshots/textiles-preview.jpg` is **8.0 MB**, and `public/favicon.ico` is **168 KB**.
- Two competing ESLint configurations exist (`.eslintrc.json` and `eslint.config.mts`).
- Documentation describes `app/(sections)/`, `app/head.tsx`, `pages/`, and `data/` — none exist.

**Related findings:** P0-02, P0-05, P1-09, P1-13, P2-08, P2-10, P3-02.

---

## 4. Technology Stack

| Technology        | Declared                   | Installed (lock)    | Assessment                                                                                                                                                  |
| ----------------- | -------------------------- | ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Next.js           | `15.0.3` (pinned)          | 15.0.3              | Works with React 18 per peer range, but 15.0.3 is an early patch with known security fixes in later 15.x releases. Upgrade only after a compatibility test. |
| React / React DOM | `^18.2.0`                  | 18.3.1              | Valid for Next 15 peer range (`^18.2.0                                                                                                                      |     | 19 RC`). No action required. |
| TypeScript        | `^5`                       | 5.7.2               | Strict mode on. Good. `target: ES2017` is old for a 2026 template; ES2020+ recommended.                                                                     |
| Tailwind CSS      | `^3.4.1`                   | 3.4.17              | Appropriate for the codebase. A Tailwind 4 migration would be breaking and is not recommended now.                                                          |
| daisyUI           | `^4.12.14` (devDependency) | 4.12.22             | Used as a Tailwind plugin; devDependency placement is acceptable because it is build-time only. Theme token misuse exists (P2-01).                          |
| ESLint            | `^9.34.0`                  | 9.34.0              | **Broken configuration**: required shareable configs/plugins are not installed.                                                                             |
| PostCSS           | `^8`                       | present             | Minimal, correct.                                                                                                                                           |
| Node engine       | not declared               | local Node v26.13.0 | Next requires `^18.18                                                                                                                                       |     | ^19.8                        |     | >=20`; no `engines` field tells buyers what to use. |

**Positive:** no duplicate React versions, no `any` casts, strict TypeScript, `moduleResolution: "bundler"`, path alias `@/*`.

**Version-risk note:** do not upgrade Next.js blindly. A patched 15.x release should be validated against React 18, Tailwind 3 and the static-export configuration before adoption. Record the target version in the changelog.

---

## 5. Dependency Audit

### 5.1 Package usage matrix

| Package                                                     | Used?                     | Evidence / verdict                                                                                                                        |
| ----------------------------------------------------------- | ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `next`                                                      | Yes                       | Framework.                                                                                                                                |
| `react`, `react-dom`                                        | Yes                       | UI runtime.                                                                                                                               |
| `@emailjs/browser`                                          | **No**                    | 0 imports. Duplicate of the older SDK actually used. Remove.                                                                              |
| `emailjs-com`                                               | Yes (2 files)             | **Deprecated**; npm metadata in `package-lock.json`: "The SDK name changed to @emailjs/browser". Migrate or remove with the form rewrite. |
| `nodemailer`                                                | Only in unused API routes | 2 imports, both in `/api/*` which are not called by the UI and conflict with static export.                                               |
| `zod`                                                       | **No**                    | 0 imports. Form validation is hand-written react-hook-form rules. Remove or actually use.                                                 |
| `@hookform/resolvers`                                       | **No**                    | 0 imports. Remove or actually use with zod.                                                                                               |
| `dotenv`                                                    | **No**                    | 0 imports; Next loads `.env*` natively. Remove.                                                                                           |
| `react-star-ratings` + `@types/react-star-ratings`          | **No**                    | 0 imports. Remove both.                                                                                                                   |
| `react-hook-form`                                           | Yes (4 files)             | Keep.                                                                                                                                     |
| `react-toastify`                                            | Yes (3 files)             | Keep, but **CSS is not imported** (P0-06).                                                                                                |
| `swiper`                                                    | Yes (3 files)             | Keep; lazy-load it.                                                                                                                       |
| `aos` + `@types/aos`                                        | Yes (1 file)              | Initialized only on the homepage (P1-01).                                                                                                 |
| `react-icons`                                               | Yes (most components)     | Keep; import per-icon paths if bundle grows.                                                                                              |
| `tailwindcss`, `postcss`, `daisyui`, `typescript`, `eslint` | Build-time                | Keep.                                                                                                                                     |

### 5.2 Missing development dependencies

| Referenced by                                                         | Missing package       | Consequence                                      |
| --------------------------------------------------------------------- | --------------------- | ------------------------------------------------ |
| `.eslintrc.json` (`extends: next/core-web-vitals`, `next/typescript`) | `eslint-config-next`  | ESLint cannot load; `next build` lint step fails |
| `eslint.config.mts`                                                   | `typescript-eslint`   | Flat config import fails                         |
| `eslint.config.mts`                                                   | `eslint-plugin-react` | Flat config import fails                         |
| `package.json` `format` script                                        | `prettier`            | `npm run format` fails                           |
| No test script                                                        | Vitest/Playwright/RTL | No tests possible                                |

`@eslint/js` and `globals` are present transitively, but that does not make the flat config valid: `plugins: { js }` passes a config object where a plugin object is expected, and `extends: ["js/recommended"]` is not how `@eslint/js` is composed in a normal flat config.

### 5.3 Build scripts

```json
"dev": "next dev --turbopack",
"build": "next build",
"start": "next start",
"lint": "next lint",
"format": "prettier --write ."
```

Issues:

- `next start` is incompatible with `output: "export"` (there is no server output to start); the README tells buyers to run it.
- `next lint` is deprecated in newer Next versions and is unusable here because of missing configs.
- No `typecheck`, `test`, `test:e2e`, `clean`, or `verify` scripts.
- Turbopack is used for dev only; production build uses webpack. Acceptable, but document it.

**Related findings:** P0-02, P0-06, P1-13, P2-10.

---

## 6. Architecture Audit

### 6.1 Strengths

- App Router with route folders and per-page metadata is a sound base.
- Reusable primitives (`BannerSection`, `SectionHeader`, `ShowcaseSection`, `PolymorphicButton`) show intent toward a component system.
- Strict TypeScript and a centralized `types/index.ts` avoid scattering inline types.
- `generateStaticParams` correctly drives gallery detail export.
- No `any`, no unsafe HTML rendering of user input.

### 6.2 Structural problems

| Area             | Finding                                                                                                                                                                                                                                                                                 | Related      |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| Build model      | Static export and POST API routes cannot coexist. The front end never calls those APIs, so the API layer is dead code that only creates a build conflict.                                                                                                                               | P0-01        |
| Client boundary  | 31 of 63 components are `"use client"`; several (e.g. `SectionHeader`, `MissionVision`, `WhyWorkWithUs`) use no hooks or browser APIs. This pushes static markup into client bundles.                                                                                                   | P1-13        |
| Data layer       | `src/db/data.tsx` is a 763-line module mixing navigation, all content, all icons (JSX) and all image imports. `Navbar` and `Footer` (client components in the root layout) import `navLinks`/`socialLinks` from it, so the entire module graph is pulled into the shared client bundle. | P1-13        |
| Naming           | Inconsistent casing and folder semantics: `components/Modules` (capitalized), `components/UI` (capitalized), `components/form`, `components/modal`, `components/Modules/home/WhyChouseUs.tsx` (typo), `src/db` used as static content storage.                                          | P3-05        |
| Reusability      | Two heading systems (`SectionHeader` vs raw `text-4xl font-bold`) and two card systems (`ProductCategoriesCard` vs inline markup). `ServicesCard`, `CallUs`, `SectionTitle`, `Loading` are unused.                                                                                      | P2-04, P2-08 |
| Theming          | Tailwind static colors and daisyUI theme variables are mixed. `primary` is hard-coded to `#00A9E9`, so the daisyUI dark-theme primary never applies. No `dark:` variants exist anywhere.                                                                                                | P1-04, P2-01 |
| Configurability  | Company name, contact data, brand and SEO values are hard-coded in components, layout and JSON-LD. A buyer cannot rebrand from one place.                                                                                                                                               | P1-10        |
| Env handling     | `src/config/envConfig.ts` exports an empty object. EmailJS variables are referenced with non-null assertions and no validation; SMTP values are exposed through `next.config.ts`.                                                                                                       | P0-03, P0-06 |
| Error handling   | No `error.tsx`; gallery unknown slugs render a paragraph with a 200 status; form errors are only `console.error`; no error boundary.                                                                                                                                                    | P1-14        |
| SEO architecture | No central metadata helper, no canonical logic, no dynamic metadata for detail pages, no sitemap/robots generation.                                                                                                                                                                     | P1-06, P1-07 |
| Routing          | Navigation omits Products and Blog; `/merchandising` and `/customers` are non-obvious URLs for Services and Clients; no breadcrumbs because `SectionTitle` is unused.                                                                                                                   | P1-02, P2-13 |

### 6.3 Component organisation

`Modules` are page-specific but all named generically (`ProductCategory` exists twice with different implementations). This duplicates concepts and makes buyer customisation harder. A future structure should separate `layout/`, `sections/`, `ui/` and `content/` (see §22).

---

## 7. UI/UX Audit

### 7.1 Visual system

**Positives**

- Strong hero photography and a convincing corporate/textile tone.
- Playfair Display for display type, Rubik/Montserrat for UI create a premium contrast.
- Cards, badges and section headers are visually consistent enough for a first release.
- Homepage narrative order (hero → services → capability → proof → products → clients → contact) is commercially sensible.

**Problems**

| Area               | Finding                                                                                                                                                                                                                             | File(s)                                                                         | Related      |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ------------ |
| Brand identity     | Three names coexist: "Textiles" (navbar/footer), "Textiles & Apparel" (titles), "Sarkar Textiles" (`og:site_name`).                                                                                                                 | `Navbar.tsx`, `layout.tsx`                                                      | P1-10        |
| Logo               | No logo asset; the brand is a text span. `public` has no logo.                                                                                                                                                                      | `Navbar.tsx`, `public/`                                                         | P1-10        |
| Typography         | Body does not set a brand font; headings alternate between `SectionHeader` (`text-3xl font-playfair`) and raw `text-4xl sm:text-5xl font-bold` without Playfair. Three families plus default system font = four typographic voices. | `layout.tsx`, `SectionHeader.tsx`, section components                           | P2-03, P2-04 |
| Spacing            | Section paddings vary (`p-5 md:p-10`, `px-4 py-10 md:px-10`, `py-16`, `py-28`) without a spacing scale; some sections have `mb-6`, others `mb-12`.                                                                                  | multiple                                                                        | P2-04        |
| Buttons            | Two button systems: daisyUI `btn` and `PolymorphicButton`. The `outline` variant is white text on a transparent background — invisible on light sections. The gradient variant uses off-brand blue/purple.                          | `PolymorphicButton.tsx`, `ThemeToggle.tsx`, gallery detail                      | P2-04        |
| Cards              | Product and service cards look interactive (`cursor-pointer`, hover lift) but do nothing.                                                                                                                                           | `ProductCategoriesCard.tsx`, `ProductCategory.tsx`, `ServicesCard.tsx`          | P1-02        |
| Images             | Aspect ratios vary (h-64, h-72, fill); some use `object-contain`, others `object-cover`, producing uneven card rhythm.                                                                                                              | gallery/home/product                                                            | P2-04        |
| Dark mode          | Hard-coded `text-gray-*`, `bg-white` and `text-black` inputs break on dark surfaces; only the daisyUI base tokens flip.                                                                                                             | `InputField.tsx`, `SectionHeader.tsx`, `ServicesCard.tsx`, `FAQ.tsx`            | P1-04        |
| Footer             | Two stacked `<footer>` blocks; no legal/support links, no address block styling, and author credit "Designed By Ripon" is hard-coded. In light theme `bg-neutral` resolves to near-white.                                           | `Footer.tsx`, `tailwind.config.ts`                                              | P1-10, P2-11 |
| Navigation         | Only theme toggle on the right; no "Get a Quote" CTA, no Products, no Blog. Mobile menu has no explicit close affordance and no `aria-expanded`.                                                                                    | `Navbar.tsx`                                                                    | P1-08, P2-05 |
| Animation          | Autoplay sliders (2 s for partner logos), 30 s ken-burns on heroes, AOS on nearly every element, hover scaling on cards, plus floating blobs. No reduced-motion support.                                                            | `PartnerSlide.tsx`, `globals.css`, `CTA.tsx`                                    | P2-06        |
| Dead effects       | `bg-grid-pattern`, `animate-fadeIn`, `animate-fade-in`, `animate-slide-up`, `animate-[float...]` are not defined.                                                                                                                   | `CertificationsSection.tsx`, `Capabilities.tsx`, `BannerSection.tsx`, `CTA.tsx` | P2-02        |
| Loading            | `src/components/UI/Loading.tsx` is unused and points to `../public/favicon.ico`, which is not a valid browser URL. No route-level loading UI.                                                                                       | `Loading.tsx`                                                                   | P1-14, P2-08 |
| Empty/error states | None. Gallery has no "no items" state; 404 is a plain red heading with no navigation.                                                                                                                                               | `not-found.tsx`, gallery                                                        | P1-14, P3-01 |
| Content quality    | "Drop-sholder", "Long Pantare", "Keedlee", duplicate team roles (two CEOs), duplicate case studies, deadlines in May 2025.                                                                                                          | `src/db/data.tsx`                                                               | P1-11, P3-09 |

### 7.2 Hierarchy and usability

- Homepage renders **three `<h1>` elements** (one per Swiper slide), verified in the live HTML. That is both an SEO and screen-reader hierarchy defect.
- Hero CTAs "Contact Us" and "Our Services" are good, but "Our Services" points to `#services`, which does not exist anywhere on the page (verified in source and live HTML).
- The hero's `sm:flex-col md:flex-row` rule makes buttons stack vertically between 640–767 px, the opposite of typical mobile behavior, then row again on desktop.
- Contact hero CTA "Get in Touch" points to `#contact-form`; the form has no such id.
- About hero CTA "Explore Our Values" points to `#valuesCommitment`; `ValuesCommitment` renders a `<section>` with no id.
- Career "Apply Now" links to `href="#"` for all three jobs.
- Home product categories and services are not links, so the most commercially important cards are non-functional.
- Partner logos have alt text "Partner 1..9" even though `customer.name` is available.

---

## 8. Page-by-Page Audit

> Route existence was verified against the live demo and the source. "Exists" means the route resolves; it does not mean the page is complete.

| #   | Page                  | Route                         | Status      | Implementation / evidence                                  | UI     | Functional                                  | Responsive           | SEO                            | Key recommendation                                            |
| --- | --------------------- | ----------------------------- | ----------- | ---------------------------------------------------------- | ------ | ------------------------------------------- | -------------------- | ------------------------------ | ------------------------------------------------------------- |
| 1   | Home                  | `/`                           | Exists      | 7 sections; live 200                                       | Strong | Partial (dead CTAs, dead cards)             | Code-level OK, risks | 3 H1s, 16.2 MB images          | Fix anchors, card links, one H1                               |
| 2   | About Company         | `/about`                      | Exists      | 6 sections + partners + CTA                                | Strong | Partial (dead CTA)                          | OK                   | Basic                          | Replace certificate assets, fix team data                     |
| 3   | Services              | —                             | **Missing** | `/merchandising` is the closest analogue                   | —      | —                                           | —                    | —                              | Create `/services` index                                      |
| 4   | Service Details       | —                             | **Missing** | No service data model or dynamic route                     | —      | —                                           | —                    | —                              | Add typed services + `[slug]`                                 |
| 5   | Products              | —                             | **Missing** | Products only appear as home slider and gallery categories | —      | —                                           | —                    | —                              | Create `/products` index                                      |
| 6   | Product Details       | `/gallery/[slug]`             | **Partial** | Gallery category detail acts as product detail             | Fair   | Works                                       | OK                   | **Root metadata inherited**    | Create real product model/routes, add metadata                |
| 7   | Manufacturing Process | —                             | **Partial** | `MerchandisingProcess` section only                        | Fair   | Static                                      | Risk at 768–1024     | —                              | Create `/manufacturing-process` page                          |
| 8   | Sustainability        | —                             | **Partial** | Text inside values/capabilities                            | Fair   | Static                                      | OK                   | —                              | Create `/sustainability` page                                 |
| 9   | Quality Control       | —                             | **Partial** | Text inside values/merchandising copy                      | Fair   | Static                                      | OK                   | —                              | Create `/quality-control` page                                |
| 10  | Certifications        | —                             | **Partial** | Section on About only                                      | Fair   | Modal works                                 | OK                   | —                              | Create `/certifications` page with licensed demo certificates |
| 11  | Clients & Partners    | `/customers`                  | Exists      | Featured customers, slider, duplicate case studies         | Fair   | Static                                      | OK                   | Basic                          | Replace placeholder logos, dedupe cases                       |
| 12  | Gallery               | `/gallery`, `/gallery/[slug]` | Exists      | Category grid + modal preview                              | Good   | Works                                       | OK                   | Detail pages inherit root meta | Add metadata, empty state, keyboard polish                    |
| 13  | Blog                  | `/blog`                       | **Missing** | `src/app/blog/index.tsx` is 0 bytes; live 404              | —      | —                                           | —                    | —                              | Build real `/blog/page.tsx`                                   |
| 14  | Blog Details          | `/blog/[slug]`                | **Missing** | `src/app/blog/[slug].tsx` is 0 bytes; live 404             | —      | —                                           | —                    | —                              | Build `[slug]/page.tsx` with content source                   |
| 15  | Career                | `/career`                     | Exists      | Hero, benefits, jobs, hiring, culture                      | Good   | Partial (dead Apply links, stale deadlines) | OK                   | Basic                          | Wire applications or remove fake jobs                         |
| 16  | Contact               | `/contact`                    | Exists      | Hero, contacts, map, EmailJS form                          | Good   | **Partial/Blocked** (no env config)         | OK                   | Basic                          | Make form work, fix hero anchor                               |
| 17  | Privacy Policy        | —                             | **Missing** | No route                                                   | —      | —                                           | —                    | —                              | Add `/privacy-policy` (required with forms)                   |
| 18  | Custom 404            | `not-found.tsx`               | Exists      | Plain red heading, no links                                | Poor   | Static                                      | OK                   | No metadata                    | Add navigation, search, branding                              |

**Page count:** 7 complete routes, 2 partial implementations, 9 missing/placeholder routes.

---

## 9. Functionality Audit

| Feature            | Expected                   | Actual                                                                                          | Status                  | Evidence                                                    |
| ------------------ | -------------------------- | ----------------------------------------------------------------------------------------------- | ----------------------- | ----------------------------------------------------------- |
| Desktop navigation | All main pages reachable   | 7 links work; Products/Blog absent                                                              | Partial                 | `src/db/data.tsx`, live 200s                                |
| Mobile navigation  | Accessible menu            | Pointer-only dropdown; no keyboard handler, no `aria-expanded`; stays mounted after navigation  | Partial                 | `Navbar.tsx:21-52`                                          |
| Dropdown menus     | Sub-menus                  | Only mobile hamburger; no desktop dropdowns                                                     | N/A                     | —                                                           |
| CTA buttons        | Resolve somewhere          | `#services`, `#contact-form`, `#valuesCommitment` dead                                          | **Broken**              | `Banner.tsx:48`, `ContactHero.tsx:14`, `AboutBanner.tsx:20` |
| Service links      | Navigate to service detail | Cards are non-interactive                                                                       | **Missing**             | `ShowcaseSection.tsx`, `ServicesCard.tsx`                   |
| Product links      | Navigate to product        | Home slider cards non-interactive; gallery cards work                                           | Partial                 | `ProductCategory.tsx:33-44`                                 |
| Gallery preview    | Open/enlarge image         | Modal works; no Escape/focus trap                                                               | Partial                 | `GalleryClient.tsx`, `Modal.tsx`                            |
| Contact form       | Send message               | EmailJS env unresolved in live bundle; toast CSS absent                                         | **Blocked**             | live JS shows `m.env.NEXT_PUBLIC_EMAILJS_*`                 |
| Form validation    | Client + server            | Client-only react-hook-form; weak email regex; no length/phone validation; no server validation | Partial                 | `ContactForm.tsx`, API routes                               |
| Quote form         | Send quote                 | Same EmailJS problem; no success state; no file upload despite type                             | **Blocked**             | `RequestAQuote.tsx`                                         |
| Email links        | `mailto:`                  | Generated correctly                                                                             | Works                   | `ContactList.tsx`                                           |
| Phone links        | `tel:`                     | Generated correctly, spaces stripped                                                            | Works                   | `ContactList.tsx`                                           |
| WhatsApp links     | Consistent number          | Footer uses `8801111111111`; forms use `8801878655537`; JSON-LD uses `+880187865537`            | **Broken/inconsistent** | `data.tsx:561`, `RequestAQuote.tsx:143`, `layout.tsx:85`    |
| Social links       | Real brand profiles        | Generic facebook.com / instagram.com / linkedin.com homepages                                   | Placeholder             | `data.tsx:544-565`                                          |
| Search             | Find products/blog         | Absent                                                                                          | Missing                 | —                                                           |
| Blog navigation    | Blog index                 | 404                                                                                             | **Broken**              | live check                                                  |
| Page transitions   | Feedback                   | None                                                                                            | Missing                 | —                                                           |
| Theme toggle       | Light/dark                 | Toggles `data-theme`; dark UI partially broken; no `aria-pressed`                               | Partial                 | `ThemeToggle.tsx`, `layout.tsx:99-108`                      |
| FAQ accordion      | Expand/collapse            | Works with `aria-expanded`/`aria-controls`                                                      | Works                   | `FAQ.tsx`                                                   |
| Sliders            | Autoplay/manual            | Work; no pause control, 2 s partner autoplay                                                    | Partial                 | `Banner.tsx`, `PartnerSlide.tsx`                            |
| Backend            | Server actions/API         | API routes exist but unused and incompatible with static export; no database                    | **N/A/Blocked**         | `src/app/api/*`                                             |
| 404                | Helpful recovery           | Static message only                                                                             | Partial                 | `not-found.tsx`                                             |

**Frontend demo vs server functionality:** the template has **no working server-side feature**. Contact/quote delivery depends entirely on a client-side third-party EmailJS account. The bundled `nodemailer` handlers are not called by any component and cannot be deployed alongside `output: "export"`.

---

## 10. Responsive Design Audit

> **Method limitation:** no browser automation or screenshot tooling was available, so this is a **code-level responsive risk assessment**, not a verified visual QA pass. No viewport result is claimed as "tested". The matrix below must be executed in Sprint 2.

| Viewport | Structural assessment (from classes)                                                                    | Risk                                                                                                                                                        |
| -------- | ------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 375 px   | Single-column grids; navbar shows logo + theme toggle; hero `min-h-[70vh]`; text `text-xl`              | Low–medium. Hero pagination numbers and long headings may crowd; mobile dropdown width 208 px is fine.                                                      |
| 390 px   | Same as 375                                                                                             | Low–medium                                                                                                                                                  |
| 768 px   | `md:` grids; merchandising process becomes horizontal; footer 3 columns; nav is still mobile until `lg` | **Medium–high**: 5-step process plus 4 × 20-unit connectors in a 768 px row is likely cramped; hero buttons are stacked at this range due to `sm:flex-col`. |
| 1366 px  | Desktop nav (`lg`), 4-column cards, 5-slide product carousel                                            | Low                                                                                                                                                         |
| 1440 px  | Same                                                                                                    | Low                                                                                                                                                         |
| 1920 px  | No max-width container on many sections (`p-5 md:p-10` only); hero image fills; text blocks span wide   | **Medium**: line lengths become excessive; cards stretch; spacing looks sparse.                                                                             |

Code-level issues affecting responsiveness:

- Hero uses `min-h-[70vh] sm:h-[80vh] md:min-h-screen` — competing height rules.
- Section wrappers vary between full-bleed and `max-w-screen-xl` (`Capabilities.tsx`), so alignment differs by section.
- **No shared container** (`max-w-7xl mx-auto px-4`) across pages.
- The modal image uses `h-[50vh]`/`h-[65vh]`, which can leave little room for text on short mobile landscape screens.
- `body { overflow-x: hidden }` in `globals.css` masks overflow rather than fixing it (and can hide real bugs from QA).
- Fixed navbar has no scroll-padding; in-page anchors (`#quote`, `#job-openings`, `#partners`) can land under the fixed header.
- Typography uses discrete breakpoints rather than fluid `clamp()`, causing large jumps between 640/768/1024 px.

**Acceptance for responsive work:** no horizontal scroll at 375/390/768/1366/1440/1920; hero text never clipped; every grid reflows without orphan cards; fixed-header anchors offset correctly; modal usable at 375×667 and landscape.

---

## 11. SEO Audit

### 11.1 Verified live-demo results (10 Dec 2026)

| Check                                                    | Result                                               |
| -------------------------------------------------------- | ---------------------------------------------------- |
| `/blog/`, `/products/`, `/services/`, `/privacy-policy/` | **404**                                              |
| `/sitemap.xml`, `/robots.txt`                            | **404**                                              |
| `/og-image.png`                                          | **404** (but referenced by OG/Twitter tags)          |
| Homepage canonical                                       | **None**                                             |
| Homepage robots meta                                     | **None** (indexable by default)                      |
| Homepage `<h1>` count                                    | **3**                                                |
| Gallery detail `<title>`                                 | `Textiles & Apparel` (root title, not product title) |
| Gallery detail meta description                          | Root description, not page-specific                  |
| Viewport meta                                            | **Duplicated twice**                                 |
| OG site name                                             | "Sarkar Textiles"                                    |

### 11.2 Findings

| Area             | Finding                                                                                                                                                                                            | File                               | Related |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------- | ------- |
| Metadata base    | No `metadataBase`; relative OG URLs require it. Live output happens to absolutise to the Vercel host, hard-coded.                                                                                  | `layout.tsx`                       | P1-06   |
| OG/Twitter image | `/og-image.png` and `/apple-touch-icon.png` are missing → broken previews and 404 icon.                                                                                                            | `layout.tsx:42,62`                 | P1-06   |
| Canonicals       | No canonical URL anywhere. With `trailingSlash: true`, canonical consistency matters.                                                                                                              | all pages                          | P1-06   |
| Titles           | Inconsistent suffixes and spacing: "About -Textiles", "Home - Textiles", "Customer -Textiles", "Merchandising - Textiles". No shared `title.template`.                                             | page metadata                      | P2-07   |
| Descriptions     | Only two unique descriptions across the whole site; most pages use "Ready made Garment Manufacturer (factory)".                                                                                    | 7 pages                            | P2-07   |
| Dynamic metadata | Gallery detail has no `generateMetadata`; all 5 product pages share root metadata (verified). Unknown slugs render text with 200 instead of `notFound()`.                                          | `gallery/[slug]/page.tsx`          | P1-06   |
| H1 hierarchy     | 3 H1s on home (one per slide); other pages correctly use 1.                                                                                                                                        | `Banner.tsx` + `BannerSection.tsx` | P1-03   |
| Sitemap/robots   | None.                                                                                                                                                                                              | project                            | P1-07   |
| Structured data  | One `Organization` JSON-LD with wrong phone (`+880187865537`), placeholder email `info@demo.com`, missing logo file, placeholder Facebook `yourpage`, and no `WebSite`/`BreadcrumbList`/`Product`. | `layout.tsx:72-93`                 | P1-06   |
| Image alt        | Present and mostly meaningful; partner logos use "Partner N"; decorative certificate/historical images get misleading alt.                                                                         | multiple                           | P2-09   |
| Internal linking | Nav omits Products/Blog; footer repeats the same 7 links; no related links or breadcrumbs.                                                                                                         | `Navbar`, `Footer`                 | P2-13   |
| URL structure    | `/merchandising` for Services and `/customers` for Clients are non-obvious and reduce keyword clarity.                                                                                             | routes                             | P2-13   |
| Indexability     | No `noindex` on demo, but also no canonical/sitemap. Demo is indexable as-is.                                                                                                                      | —                                  | P1-07   |
| 404              | No metadata, no navigation.                                                                                                                                                                        | `not-found.tsx`                    | P3-01   |

**Positive:** Metadata API is used; every implemented page exports `metadata`; `lang="en"`; alt attributes are not empty; semantic `<section>`/`<article>`/`<blockquote>` are used in places; OG/Twitter cards are configured in principle.

---

## 12. Performance Audit

### 12.1 Measured from the live demo (HTTP transfer, not Lighthouse)

| Metric                          | Measured                                 |
| ------------------------------- | ---------------------------------------- |
| Homepage referenced images      | **18**                                   |
| Total referenced image bytes    | **16.2 MB**                              |
| Three hero images               | 1.27 MB + 1.32 MB + 0.82 MB ≈ **3.4 MB** |
| Capabilities image              | **1.08 MB** (priority, below the hero)   |
| JS chunks                       | 22, **≈ 226 KB** uncompressed            |
| CSS                             | 2 files, **≈ 94 KB** uncompressed        |
| `loading="lazy"` images on home | 15                                       |
| `sizes` attributes on home      | 1                                        |
| `fetchpriority="high"`          | 0 (Next uses preload links instead)      |
| Homepage views                  | 200                                      |

### 12.2 Source-level image findings

- `next.config.ts` sets `images.unoptimized: true`, so `next/image` serves the original files with **no resizing, no WebP/AVIF conversion**.
- Originals include: `banner/contact.jpg` **7990×5327** (1.38 MB), `companyOverView.jpg` **6240×4160** (3.43 MB), `product395.jpg` **4374×6179** (7.32 MB), `team/1.jpg` **6220×6220** (2.91 MB).
- Cards request 200–400 px thumbnails but receive multi-megapixel originals.
- `BannerSection` marks **every** hero slide image `priority`; all three carousel images are treated as LCP candidates.
- `Capabilities.tsx` marks a below-the-fold image `priority`.
- `Culture.tsx` marks the first three team images `priority` (≈8 MB eager on `/career`).
- Only `CompanyOverview` provides a `sizes` attribute.

### 12.3 Fonts, JS and third parties

- Three Google families with **9 total weights** (Rubik 3, Montserrat 3, Playfair 3) plus unused Geist files.
- Swiper is loaded on the homepage twice (hero and products) and again in the footer-adjacent partner slider; not dynamically imported.
- AOS is initialized only on the homepage, but its CSS/JS chunk is route-scoped (see P1-01).
- Google Maps iframe is loaded on both Home and Contact; `loading="lazy"` is present but there is no click-to-load consent pattern.
- No analytics or other third-party scripts.

### 12.4 Core Web Vitals risk (qualitative, no scores)

| Metric | Risk       | Reason                                                                                          |
| ------ | ---------- | ----------------------------------------------------------------------------------------------- |
| LCP    | **High**   | 1.27–1.35 MB hero images at full resolution; multiple priority candidates; no responsive srcset |
| CLS    | Medium     | Image dimensions are mostly specified; Swiper/AOS can shift content; fonts use `next/font` swap |
| INP    | Low–medium | Modest JS (226 KB), but autoplay sliders + AOS observers + hover animations                     |
| TBT    | Low–medium | No heavy libraries beyond Swiper                                                                |

**Lighthouse was not run and no scores are claimed.** A Lighthouse CI budget should be introduced in Sprint 5 after image remediation.

---

## 13. Accessibility Audit

> No axe-core run. Items below are **source-verified** unless marked "risk".

### 13.1 Verified contrast failures (calculated from actual hex values)

| Foreground / background                | Ratio      | Requirement                  | Result    |
| -------------------------------------- | ---------- | ---------------------------- | --------- |
| `#00A9E9` primary text on `#FFFFFF`    | **2.67:1** | 4.5:1 (normal) / 3:1 (large) | **Fails** |
| White text on `#00A9E9` primary button | **2.67:1** | 4.5:1                        | **Fails** |
| `#10B981` accent on white              | **2.54:1** | 4.5:1                        | **Fails** |
| `#EC4899` secondary on white           | **3.53:1** | 4.5:1                        | **Fails** |
| White on `#EC4899` secondary           | **3.53:1** | 4.5:1                        | **Fails** |
| `#4B5563` gray-600 on dark `#111827`   | **2.35:1** | 4.5:1                        | **Fails** |
| `#374151` gray-700 on dark `#111827`   | **1.72:1** | 4.5:1                        | **Fails** |

Primary is used as text (`ServicesCard` titles, inline highlights) and as button background with white text. In dark mode, `text-gray-600/700` appears on `base-100` (#111827) in `SectionHeader`, `ServicesCard`, `CaseStudies` and job cards.

### 13.2 Confirmed source issues

| Issue                                                                                                                                   | File                              | Related |
| --------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------- | ------- |
| Modal has no `role="dialog"`, no `aria-modal`, no labelled title, no focus trap, no Escape handler, no focus return, no scroll lock     | `modal/Modal.tsx`                 | P1-08   |
| Mobile menu trigger is a `<div role="button" tabIndex={0}>` with no key handler, no `aria-expanded`/`aria-controls`, no accessible name | `Navbar.tsx:22-36`                | P1-08   |
| `SelectField` has no `<label>` and no `id`; placeholder is the only cue                                                                 | `form/SelectField.tsx`            | P1-08   |
| Google Maps `<iframe>` has no `title`                                                                                                   | `home/OfficeContacts.tsx:41`      | P1-08   |
| No skip-to-content link                                                                                                                 | `layout.tsx`                      | P1-08   |
| FAQ button removes focus outline (`focus:outline-none`) without a visible replacement                                                   | `merchandising/FAQ.tsx:34`        | P2-06   |
| Gallery thumbnails/`role="button"` divs do not call `preventDefault()` on Space (page scrolls) and lack `aria-pressed`                  | `gallery/GalleryClient.tsx:74-88` | P2-06   |
| Partner logo alt text is "Partner 1..9"                                                                                                 | `UI/PartnerSlide.tsx:47`          | P2-09   |
| Theme toggle has no `aria-pressed`; emoji-only label is generic                                                                         | `UI/ThemeToggle.tsx:21-29`        | P2-06   |
| Nav links lack `aria-current="page"`                                                                                                    | `Navbar.tsx`                      | P2-05   |
| No `prefers-reduced-motion` handling for ken-burns, autoplay, AOS or hover transforms                                                   | `globals.css`, sliders            | P2-06   |
| SVG attributes use invalid hyphenated props (`stroke-linecap`, etc.) → React warnings                                                   | `Navbar.tsx:30-32`                | P2-05   |
| Inputs hard-code `text-black`, breaking dark-mode readability                                                                           | `form/InputField.tsx:39,48`       | P1-04   |

### 13.3 Potential risks requiring browser verification

- Swiper carousel is not using the `a11y` module; pagination bullets are generated HTML spans without labels. Keyboard/screen-reader behavior should be tested.
- Autoplay cannot be paused (WCAG 2.2.2 risk).
- AOS + reduced motion + hidden content after client navigation (P1-01) may create invisible or confusing content for assistive tech.
- Focus order in the fixed navbar and modal needs manual testing.

**Positive:** form fields have `htmlFor` labels (sr-only), `aria-invalid` and `role="alert"` errors; FAQ exposes `aria-expanded`/`aria-controls`; social links have accessible names; images generally have alt text.

---

## 14. Security Audit

| Area                     | Finding                                                                                                                                                                                                      | Severity | Related |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- | ------- |
| Secrets in client bundle | `next.config.ts` `env` exposes `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_SECURE`, `EMAIL_USER`, `EMAIL_PASS`, `EMAIL_RECEIVER` to the browser. Next's `env` option is specifically for browser-available variables. | **P0**   | P0-03   |
| Server-only secrets      | `EMAIL_PASS` is read in Route Handlers via `process.env`; the `env` block is unnecessary and dangerous.                                                                                                      | P0       | P0-03   |
| Hard-coded credentials   | None found. Phone/email values are demo data, not credentials.                                                                                                                                               | —        | —       |
| Form validation          | API routes accept arbitrary JSON with no schema, length limits or type checks.                                                                                                                               | P1       | P1-12   |
| Email HTML injection     | User values are interpolated directly into HTML email templates (`fullName`, `message`, etc.), enabling markup injection into the recipient's mail client.                                                   | P1       | P1-12   |
| Rate limiting / abuse    | No rate limiting, captcha, honeypot or origin checks; EmailJS public key is abusable by design.                                                                                                              | P1       | P1-12   |
| CSRF                     | Not applicable to the unused JSON handlers, but no origin checks either.                                                                                                                                     | P2       | P1-12   |
| Unsafe HTML              | `dangerouslySetInnerHTML` is used only for a static theme script and `JSON.stringify(jsonLd)` — no user input. Acceptable.                                                                                   | Pass     | —       |
| External URLs            | Google Maps embed, generic social links, WhatsApp. No `sandbox` on iframe; `referrerPolicy` set.                                                                                                             | P2       | P2-12   |
| Dependency security      | Next 15.0.3 predates multiple 15.x security patches. Static export reduces exposure but the shipped pack should be patched.                                                                                  | P1       | §5      |
| Privacy                  | Contact/quote forms collect name, email, phone, WhatsApp, LinkedIn and message, but there is no privacy policy page or consent notice.                                                                       | P1       | P0-05   |
| Headers                  | Static export; no CSP, HSTS, X-Content-Type-Options or Referrer-Policy defined in the repo (host-dependent).                                                                                                 | P2       | P2-12   |
| Client storage           | Theme in `localStorage` only. No sensitive data.                                                                                                                                                             | Pass     | —       |

**Immediate action:** remove the `env` block from `next.config.ts`, rename any client-visible EmailJS keys with `NEXT_PUBLIC_` only where genuinely public, keep SMTP credentials server-side only, and rotate any credentials that were ever present in deployed builds.

---

## 15. Asset and Licensing Audit

> Public accessibility is not a license. Nothing below is assumed licensed.

### 15.1 Verified asset findings

| Asset group                   | Files                                                                              | Verification                                                                                                                                                                                                                                                                                                                                                 | License status                                                                                  | Risk                                   |
| ----------------------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------- | -------------------------------------- |
| "Certifications"              | `src/assets/image/ST&A Document/*.jpg` (4)                                         | **Visually inspected.** `ERC.jpg` is a photograph of a page of the **US Constitution/Articles of Confederation**. `Department of textile.jpg` is an **Australian Military Forces Certificate of Discharge (1945)**. `Fire License.jpg` and `NCCI.jpg` are **early-20th-century Russian railway documents**. None is a textile certification or fire license. | Unknown archival scans; almost certainly not the author's.                                      | **P0** — misleading claims + copyright |
| Client logos                  | `src/assets/image/client/1..9.jpg`                                                 | Inspected `1.jpg` ("FRIENDS — SLOGAN HERE") and `2.jpg` ("HUB LOGO — TAGLINE GOES HERE"). These are generic logo templates, not client brands.                                                                                                                                                                                                               | Unknown; likely stock logo templates.                                                           | **P0/P1** — trademark/licensing        |
| Team portraits                | `src/assets/image/team/1..4.jpg`                                                   | Inspected `1.jpg`: professional stock-style portrait of a real person.                                                                                                                                                                                                                                                                                       | No model release or license record.                                                             | **P1**                                 |
| Testimonial/culture portraits | `src/assets/image/1.jpg`                                                           | Same person repeated for three different testimonial identities ("Fatima", "Rahul", "Anika").                                                                                                                                                                                                                                                                | Unknown; fabricated testimonials.                                                               | **P1**                                 |
| Product photos                | `src/assets/image/product/**` (13)                                                 | Not individually verified. Multi-megapixel commercial-looking product shots.                                                                                                                                                                                                                                                                                 | Unknown.                                                                                        | **P1**                                 |
| Hero/banner photos            | `src/assets/image/banner/*` (7)                                                    | Not individually verified.                                                                                                                                                                                                                                                                                                                                   | Unknown. `docs/index.html` claims "Images from Unsplash" but no source/license list exists.     | **P1**                                 |
| Preview screenshots           | `public/screenshots/*`                                                             | Generated from the demo; 8 MB JPG.                                                                                                                                                                                                                                                                                                                           | Author-owned if it depicts only licensed assets; currently depicts the unlicensed logos/photos. | **P1**                                 |
| Icons                         | `react-icons`                                                                      | Package dependencies; license varies by icon set (Font Awesome, Bootstrap Icons, etc.).                                                                                                                                                                                                                                                                      | Must be attributed/verified per set.                                                            | **P2**                                 |
| Fonts                         | Google Fonts (Rubik, Montserrat, Playfair Display); Geist files                    | Google Fonts are generally OFL/Apache, but keep the license notices.                                                                                                                                                                                                                                                                                         | Likely OK; record versions/licenses.                                                            | **P3**                                 |
| Demo company info             | "Sarkar Textiles", real-looking phone/email, "since 2023", job ads, certifications | Fictional/template content. Phone `+880 1878655537` and email `rhshuvo121@gmail.com` look real.                                                                                                                                                                                                                                                              | Misleading if published as a real company.                                                      | **P1**                                 |

### 15.2 Concrete licensing actions

1. **Remove all four files in `ST&A Document/` immediately.** Replace with clearly labelled demo certificates (fictional issuer, "SAMPLE" watermark) or remove the section until licensed assets exist. Never present a historical document as a certification.
2. Replace `client/*.jpg` with either (a) original fictional logos designed for the template, or (b) licensed logos with written permission. Never ship logo templates containing "SLOGAN HERE".
3. Replace team/culture portraits with licensed demo portraits (e.g., generated fictional people or properly licensed stock with model releases) and write fictional but plausible names/bios.
4. Create `docs/asset-licenses.md` or `LICENSES.md` listing every asset, source URL, license, author and proof of purchase/permission.
5. Use the same person only once; do not attach fabricated quotes to stock portraits.
6. Remove or explicitly mark as demo all real contact details.
7. Do not rely on the "Unsplash" sentence in `docs/index.html`; no Unsplash source URLs or license records are present.

---

## 16. Documentation Audit

### 16.1 README.md

| Issue                                   | Evidence                                                                             | Impact                            |
| --------------------------------------- | ------------------------------------------------------------------------------------ | --------------------------------- |
| First ~160 lines entirely commented out | `README.md:1-162`                                                                    | Buyers see a half-broken document |
| Wrong folder structure                  | Mentions `app/components/`, `app/(sections)/`, `app/head.tsx`, `/data/` — none exist | Buyers cannot customize           |
| Wrong config filenames                  | Says `next.config.mjs`, `postcss.config.js`; actual files are `.ts` and `.mjs`       | Confusion                         |
| Unlisted dependencies                   | Claims Framer Motion and Lucide React are used; neither is installed                 | Inaccurate                        |
| Deployment contradiction                | Says `npm run start` and Node/SSR hosting while `output: "export"`                   | Broken instructions               |
| Missing env setup                       | No `.env.example`, no EmailJS/SMTP variable names                                    | Forms cannot be configured        |
| Authentication of completeness          | Claims "SEO-friendly with `head.tsx`" and "custom 404"                               | Partly false                      |
| Version mismatch                        | Docs say `v1.0.0`; `package.json` says `0.1.0`; dates differ (2024 vs 2025)          | Release confusion                 |
| No licensing section for assets         | Only a generic resale restriction                                                    | Marketplace non-compliance        |

### 16.2 docs/index.html

A ~40-line HTML stub that:

- describes a **Pages Router** (`pages/index.tsx`, `404.tsx`) that does not exist;
- has no configuration, customization, component, form, SEO or deployment guidance;
- claims images are from Unsplash without evidence;
- has malformed markup (`</pre` split across lines);
- contradicts the real folder structure.

### 16.3 Missing documentation

- Installation prerequisites (Node version), clean-install verification.
- `.env.example` with all required variables and where to obtain keys.
- Customization guide for brand, logo, colors, fonts, navigation, homepage sections.
- Content editing guide (currently everything is hard-coded in `src/db/data.tsx`).
- Asset license register.
- Changelog and versioning policy.
- Support policy.
- Troubleshooting for static export and forms.
- Browser compatibility statement.

**Related findings:** P1-09, P2-10, P2-11.

---

## 17. ThemeForest Compliance Assessment

> Requirement type is classified as **Official** (published Envato/ThemeForest requirements or review criteria; verify current wording at submission time) or **Recommended** (this audit's engineering/commercial recommendation). Approval is never guaranteed.

| Requirement                                                           | Type                               | Status                 | Evidence                                                                |
| --------------------------------------------------------------------- | ---------------------------------- | ---------------------- | ----------------------------------------------------------------------- |
| Complete, functional item with no broken links or placeholder actions | Official                           | **Fail**               | Dead anchors, `href="#"`, empty blog, 404 pages                         |
| All pages/features shown in preview are included                      | Official                           | **Fail**               | Products/Services/Blog/Privacy missing                                  |
| Licensed assets and permissions for images, logos, fonts, icons       | Official                           | **Fail**               | Historical documents, "SLOGAN HERE" logos, stock portraits, no register |
| Documentation included and accurate                                   | Official                           | **Fail**               | README partly commented out; docs stub describes Pages Router           |
| Item support policy                                                   | Official                           | **Fail**               | No support policy file; README section only                             |
| Changelog                                                             | Official                           | **Fail**               | No CHANGELOG; version mismatch                                          |
| Responsive design and browser compatibility                           | Official                           | **Unverified/Partial** | Code-level risks; no browser matrix                                     |
| Code quality and maintainability                                      | Official                           | **Fail**               | Broken lint, dead code, static/client mix                               |
| Preview images and item description                                   | Official                           | **Partial**            | Screenshots exist but 8 MB and depict unlicensed assets                 |
| No PHP/remote dependency for core features                            | Official                           | **Fail**               | Forms require EmailJS credentials; no working default                   |
| Original, non-infringing content                                      | Official                           | **Fail**               | Certificates/logos/portraits                                            |
| Config-driven buyer customization                                     | Recommended                        | **Fail**               | Hard-coded brand across files                                           |
| Accessibility (WCAG 2.1 AA intent)                                    | Recommended                        | **Fail**               | Contrast, modal, nav, motion                                            |
| Core Web Vitals discipline                                            | Recommended                        | **High risk**          | 16.2 MB homepage images                                                 |
| Automated tests / CI                                                  | Recommended                        | **Fail**               | None                                                                    |
| Security headers / secret hygiene                                     | Recommended                        | **Fail**               | SMTP secret exposure                                                    |
| Clean ZIP with `template/`, `documentation/`, `license/`              | Recommended (packaging convention) | **Fail**               | No packaging, no license folder                                         |

**Assessment:** the item is **not submission-ready**. The highest-risk rejection causes are the non-functional forms, missing pages, inaccurate documentation, and unlicensed/misleading assets — not the visual design.

---

## 18. Critical Issues (P0)

### P0-01 — Static export conflicts with POST Route Handlers

- **Severity:** P0 — Critical blocker
- **Files:** `next.config.ts:4`, `src/app/api/contact/route.ts`, `src/app/api/quote/route.ts`
- **Current problem:** The project sets `output: "export"` while shipping two POST Route Handlers. Next.js static export does not support runtime POST Route Handlers. Neither handler is called by any component, so they add risk without value.
- **Why it matters:** `npm run build`/deploy will fail or the API routes will silently not exist; buyers get an inconsistent product.
- **Recommended solution:** Choose one model. For a marketplace template, keep static export and delete `src/app/api/**` + `nodemailer`, using a documented client-side form adapter (EmailJS/Formspree/Web3Forms). Alternatively, remove `output: "export"`, target Node hosting, document it, and wire the forms to the handlers with validation.
- **Acceptance criteria:** A clean clone builds successfully; no Route Handlers exist in the static-export build; `dist/out` contains all pages; README deployment instructions match the chosen model.

### P0-02 — ESLint toolchain cannot run; build lint step fails

- **Severity:** P0 — Critical blocker
- **Files:** `package.json`, `package-lock.json`, `.eslintrc.json`, `eslint.config.mts`
- **Current problem:** `.eslintrc.json` extends `next/core-web-vitals`/`next/typescript`, but `eslint-config-next` is not installed. `eslint.config.mts` imports `typescript-eslint` and `eslint-plugin-react`, also not installed, and uses an invalid `plugins: { js }` / `extends` composition. Two configs coexist.
- **Why it matters:** `npm run lint` fails, and Next's build-time lint phase is a high-confidence failure. A marketplace item must lint cleanly.
- **Recommended solution:** Install `eslint-config-next` and the flat-config packages, or simplify to one official Next flat config; delete the duplicate config; add `lint`/`typecheck` scripts and CI.
- **Acceptance criteria:** `npm ci`, `npm run lint` and `npm run typecheck` pass with zero errors from a clean clone; one ESLint config exists; `next build` completes its lint phase.

### P0-03 — SMTP credentials are exposed to the browser

- **Severity:** P0 — Critical security
- **Files:** `next.config.ts:10-17`
- **Current problem:** The `env` block forwards `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_SECURE`, `EMAIL_USER`, `EMAIL_PASS` and `EMAIL_RECEIVER` to the client. Next's `env` config is for browser-available values.
- **Why it matters:** If SMTP credentials are set in hosting, `EMAIL_PASS` can be extracted from the public JS bundle. This is a credential leak and a serious liability in a sold template.
- **Recommended solution:** Delete the `env` block entirely. Read `EMAIL_*` only in server code (or remove it with the API routes). Add a documented `.env.example` for public EmailJS keys only. Rotate any credential that has ever been deployed.
- **Acceptance criteria:** Built client JS contains no SMTP/secret values; a grep for `EMAIL_PASS` in `.next/static` or `out/` returns nothing; `.env.example` lists only intended public keys.

### P0-04 — "Certifications" are unrelated historical documents

- **Severity:** P0 — Legal/claims blocker
- **Files:** `src/db/data.tsx:395-412`, `src/assets/image/ST&A Document/*.jpg`
- **Current problem:** Visually verified: `ERC.jpg` is a US Constitution page; `Department of textile.jpg` is a 1945 Australian military discharge; `Fire License.jpg` and `NCCI.jpg` are Russian railway documents. The About page presents them as company certifications.
- **Why it matters:** It is misleading to buyers and end users, and the scans are very likely third-party copyrighted material. This alone can trigger rejection and legal complaints.
- **Recommended solution:** Remove the four images and the section content immediately. Replace with clearly marked sample certificates or omit the section until licensed assets and truthful demo copy exist.
- **Acceptance criteria:** No `ST&A Document` files shipped; no claim of certification uses a non-certificate image; each demo certificate is labelled "Sample" and has a license record.

### P0-05 — Required pages missing; blog routes are empty and misnamed

- **Severity:** P0 — Completeness blocker
- **Files:** `src/app/blog/index.tsx`, `src/app/blog/[slug].tsx`, `src/db/data.tsx`, routes
- **Current problem:** Both blog files are **0 bytes** and are not App Router routes (`index.tsx`/`[slug].tsx` instead of `page.tsx`). Live `/blog/` returns 404. Services, Service Details, Products, Product Details, Manufacturing Process, Sustainability, Quality Control, Certifications and Privacy Policy have no routes.
- **Why it matters:** ThemeForest site templates are expected to be complete; previewed sections must be reachable. A 404 blog and missing products/services make the item incomplete.
- **Recommended solution:** Build real routes: `/blog/page.tsx`, `/blog/[slug]/page.tsx` with `generateStaticParams`, `/products`, `/products/[slug]`, `/services`, `/services/[slug]`, `/manufacturing-process`, `/sustainability`, `/quality-control`, `/certifications`, `/privacy-policy`. Add them to navigation/footer and sitemap.
- **Acceptance criteria:** All 18 required pages return 200; every nav/footer link resolves; no 0-byte route files; sitemap lists every route.

### P0-06 — Contact and quote forms do not work out of the box

- **Severity:** P0 — Functional blocker
- **Files:** `src/components/Modules/contact/ContactForm.tsx`, `src/components/Modules/merchandising/RequestAQuote.tsx`, `src/app/layout.tsx`, project root
- **Current problem:** The live JS bundle contains literal `process.env.NEXT_PUBLIC_EMAILJS_*` references, i.e. the values were undefined at build time, so `emailjs.sendForm` throws "user ID is required". There is no `.env.example`, no documentation of the six EmailJS variables, and `react-toastify` CSS is never imported (verified absent from the live CSS), so success/error messages are unstyled/invisible. `isSubmitting` also never becomes useful because the EmailJS promise rejects immediately.
- **Why it matters:** The primary conversion path is broken, and buyers cannot discover how to fix it. Forms are a core template feature.
- **Recommended solution:** Add `.env.example` with `NEXT_PUBLIC_EMAILJS_*` keys; validate env at runtime; import `react-toastify/dist/ReactToastify.css`; add an inline success/error panel in addition to toasts; document account setup; provide a demo fallback message when keys are absent. Validate all fields and add a honeypot.
- **Acceptance criteria:** With documented keys, both forms deliver a test email; without keys, the UI shows a clear setup notice rather than an unhandled failure; toasts are styled; `.env.example` is committed (`!.env.example` in `.gitignore`).

### P0-07 — Unlicensed/placeholder brand assets and no license register

- **Severity:** P0 — Legal blocker
- **Files:** `src/assets/image/client/*.jpg`, `src/assets/image/team/*.jpg`, `src/assets/image/1.jpg`, `public/screenshots/*`
- **Current problem:** Client logos are generic logo templates with "SLOGAN HERE"/"TAGLINE GOES HERE"; team photos are stock portraits of real people reused for different identities; no license, source or model-release records exist.
- **Why it matters:** Envato requires permission for every asset. Selling a template containing unlicensed logos, portraits or archival scans creates direct liability for the author and the buyer.
- **Recommended solution:** Replace with original or properly licensed demo assets; create `LICENSES.md`/`docs/asset-licenses.md` with source, license, proof and permitted use; remove real brand/company references.
- **Acceptance criteria:** Every shipped asset appears in the license register with verifiable permission; no "SLOGAN HERE" images remain; no stock portrait is presented as a named employee or testimonial without a release.

---

## 19. High Priority Issues (P1)

### P1-01 — AOS is initialized only on the homepage

- **Severity:** P1
- **Files:** `src/app/page.tsx:17`, `src/components/UI/AOSComponent.tsx`, all components using `data-aos`
- **Current problem:** `AOS.init()` runs only when `<AOSComponent />` mounts on `/`. Every other page uses `data-aos` attributes but never initializes AOS. Once the AOS CSS is loaded by visiting the homepage, subsequent client-side navigation to pages with `[data-aos]` elements can leave them at `opacity: 0` because AOS is not observing newly mounted nodes.
- **Why it matters:** Content can appear invisible after navigation, a severe UX defect. It also bloats markup with dead attributes.
- **Recommended solution:** Move AOS initialization to a layout-level client provider that calls `AOS.refreshHard()` on `pathname` change, or replace AOS with CSS/IntersectionObserver utilities. Respect `prefers-reduced-motion`.
- **Acceptance criteria:** Navigate home → about → career → gallery via client links; every section is visible without resize/refresh; reduced-motion users see no entrance animations.

### P1-02 — Dead anchors, dead buttons and non-clickable cards

- **Severity:** P1
- **Files:** `src/components/Modules/home/Banner.tsx:48`, `src/components/Modules/contact/ContactHero.tsx:14`, `src/components/Modules/about/AboutBanner.tsx:20`, `src/components/Modules/career/JobOpenings.tsx:37`, `src/components/Modules/home/ProductCategory.tsx`, `src/components/UI/ProductCategoriesCard.tsx`
- **Current problem:** `#services`, `#contact-form` and `#valuesCommitment` targets do not exist (verified in source and live HTML); "Apply Now" is `href="#"`; product/service cards look clickable but have no link or handler.
- **Why it matters:** Broken CTAs are explicitly a marketplace quality failure and frustrate buyers evaluating the demo.
- **Recommended solution:** Add matching section ids or point CTAs to real routes; create service/product detail routes; wrap cards in `Link`; remove hover/cursor affordances from non-interactive elements; add automated link checking.
- **Acceptance criteria:** A link crawler reports zero dead internal links/anchors; every element with `cursor-pointer` performs an action; Job "Apply Now" opens a documented application flow.

### P1-03 — Homepage contains three `<h1>` elements

- **Severity:** P1
- **Files:** `src/components/Modules/home/Banner.tsx:31-56`, `src/components/UI/BannerSection.tsx:42-49`
- **Current problem:** `BannerSection` always renders `<h1>`, and the Swiper renders all three slides, so the live homepage has 3 H1s (verified).
- **Why it matters:** Search engines and screen readers expect one primary heading per page; multiple H1s dilute structure.
- **Recommended solution:** Add an `as`/`headingLevel` prop; use `<h1>` only for the active slide (or a visually hidden page H1) and `<h2>`/`<p>` for the others; alternatively render a single static H1 above the carousel.
- **Acceptance criteria:** Live homepage HTML contains exactly one `<h1>`; heading order descends without skipped levels.

### P1-04 — Dark mode is broken and text contrast fails WCAG AA

- **Severity:** P1
- **Files:** `tailwind.config.ts`, `src/app/globals.css`, `src/components/UI/ThemeToggle.tsx`, `src/components/form/InputField.tsx`, `SectionHeader.tsx`, `ServicesCard.tsx`, `CaseStudies.tsx`, `FAQ.tsx`
- **Current problem:** No `dark:` variants exist. Hard-coded `text-gray-600/700`, `bg-white`, `text-black` and static brand hex values do not respond to `data-theme="dark"`; `darkMode: "class"` is unused. Calculated contrast: primary/white 2.67:1, accent/white 2.54:1, secondary/white 3.53:1, gray-700 on dark 1.72:1. Inputs become black text on a dark field.
- **Why it matters:** Accessibility is a review criterion, and dark mode is a marketed feature. Contrast failures are objective and user-visible.
- **Recommended solution:** Move all colors to CSS variables consumed by both Tailwind and daisyUI; define dark values; never hard-code palette in components; darken primary to at least 4.5:1 for text/white-button combinations or use dark foregrounds; remove `text-black` from inputs; add automated contrast checks.
- **Acceptance criteria:** All body/button text meets 4.5:1 (large text 3:1) in both themes; form fields readable in both; no hard-coded gray/black/white in components; visual regression snapshots for light/dark.

### P1-05 — Images are unoptimized multi-megapixel originals

- **Severity:** P1
- **Files:** `next.config.ts:6-8`, `src/assets/image/**`, `BannerSection.tsx`, `Capabilities.tsx`, `Culture.tsx`
- **Current problem:** `images.unoptimized: true` serves originals (up to 7990×5327) to 200–400 px cards; the homepage transfers **16.2 MB** of images (measured). Multiple images are marked `priority`; only one has `sizes`.
- **Why it matters:** LCP and mobile data usage will be poor, and buyers on shared hosting will see slow pages.
- **Recommended solution:** Generate responsive WebP/AVIF derivatives (or use a host that supports Next image optimization), cap hero widths (≤1920), create 400/800/1200 px variants, add `sizes`, prioritize only the first hero image, remove `priority` from below-the-fold images, and lazy-load sliders.
- **Acceptance criteria:** Homepage image payload < 2.5 MB on first load (target, own budget); no source image exceeds 2560 px on the long edge; exactly one prioritized LCP image; `sizes` on all responsive images; visual quality acceptable at 2× DPR.

### P1-06 — SEO baseline is incomplete and OG assets 404

- **Severity:** P1
- **Files:** `src/app/layout.tsx:26-64`, `src/app/gallery/[slug]/page.tsx`, all page metadata
- **Current problem:** No `metadataBase`; `/og-image.png` and `/apple-touch-icon.png` do not exist (live 404); no canonical URLs; gallery detail pages inherit the root title/description (verified); JSON-LD has wrong phone, `info@demo.com`, missing logo, placeholder Facebook; duplicate viewport meta.
- **Why it matters:** Social sharing shows broken images, product pages have duplicate titles, and structured data contains inaccurate claims.
- **Recommended solution:** Add `metadataBase`; ship a 1200×630 OG image; add `alternates.canonical` via a metadata helper; add `generateMetadata` for all dynamic routes; correct JSON-LD and move it to a config-driven `JsonLd` component; remove the manual viewport meta and use `export const viewport`.
- **Acceptance criteria:** Every route has a unique title/description/canonical; OG image returns 200 and renders; Rich Results Test passes for Organization/WebSite/Breadcrumb; one viewport meta per page.

### P1-07 — No sitemap or robots.txt

- **Severity:** P1
- **Files:** project root / `public/`
- **Current problem:** `/sitemap.xml` and `/robots.txt` both return 404 (verified).
- **Why it matters:** Fundamental SEO hygiene for a commercial template; also part of a professional handover.
- **Recommended solution:** Add `src/app/sitemap.ts` and `src/app/robots.ts` (or static files) driven by the route/content registry; include all static and dynamic routes; set the production host from config.
- **Acceptance criteria:** Both URLs return 200 in the export; sitemap contains every indexable route once; robots references the sitemap and allows indexing (except optional staging).

### P1-08 — Modal, mobile navigation and form labelling are inaccessible

- **Severity:** P1
- **Files:** `src/components/modal/Modal.tsx`, `src/components/UI/Navbar.tsx`, `src/components/form/SelectField.tsx`, `src/components/Modules/home/OfficeContacts.tsx`, `src/app/layout.tsx`
- **Current problem:** Modal lacks dialog semantics, focus trap, Escape, focus return and scroll lock. Mobile menu trigger is a div with no keyboard handler or `aria-expanded`, and the menu stays open after navigation. Select has no label. Google Maps iframe has no title. No skip link.
- **Why it matters:** Keyboard and screen-reader users cannot reliably operate core navigation or image preview; this is a standard marketplace review failure.
- **Recommended solution:** Use a headless dialog primitive or implement focus trapping/Escape/`aria-modal`/`aria-labelledby`; replace the div trigger with a `<button aria-expanded aria-controls>`; close the menu on route change; add visible labels; add `title` to the iframe; add a skip link.
- **Acceptance criteria:** Modal is fully keyboard operable and focus returns to the trigger; menu opens/closes with Enter/Space/Escape and reports state; every select has a label; axe reports no critical/serious issues on these components.

### P1-09 — Documentation is inaccurate and internally contradictory

- **Severity:** P1
- **Files:** `README.md`, `docs/index.html`
- **Current problem:** README's first 162 lines are commented out; it documents non-existent folders/files, claims Framer Motion/Lucide, recommends `npm start` with static export, omits env setup, and conflicts with `docs/index.html`, which describes a Pages Router.
- **Why it matters:** Accurate documentation is an official marketplace requirement and the main buyer support channel.
- **Recommended solution:** Rewrite a single documentation set matching the real structure and build model; include install, env, customization, content, deployment, troubleshooting, changelog, support and licenses. Replace `docs/index.html` or generate docs from Markdown.
- **Acceptance criteria:** A new user can clone → install → configure → build → deploy using only the docs; every path/command in the docs exists; no commented-out documentation blocks.

### P1-10 — Brand and contact configuration is hard-coded and inconsistent

- **Severity:** P1
- **Files:** `src/app/layout.tsx`, `src/components/UI/Navbar.tsx`, `Footer.tsx`, `src/db/data.tsx`, `globals.css`
- **Current problem:** Names "Textiles", "Textiles & Apparel" and "Sarkar Textiles" coexist; phone numbers differ (`+880187865537`, `+880 1878655537`); emails differ (`info@demo.com`, `rhshuvo121@gmail.com`); WhatsApp numbers differ (`8801111111111` vs `8801878655537`); social links point to platform homepages; author credit is hard-coded.
- **Why it matters:** A buyer cannot rebrand reliably; inconsistent NAP data harms local SEO and trust.
- **Recommended solution:** Create typed `site.config.ts` for identity, contact, social and SEO; consume it everywhere; set one demo identity; document the change points.
- **Acceptance criteria:** Changing one config file updates brand, contact, footer, JSON-LD and metadata; a repository-wide grep finds no hard-coded brand/contact values outside config/content.

### P1-11 — Demo content is stale, duplicated or contradictory

- **Severity:** P1
- **Files:** `src/db/data.tsx`
- **Current problem:** Job deadlines are May 2025; team has two CEOs and duplicate roles; bios mention "Aminul"/"Farzana" who are not in the list; the same product and case study appear twice; the same portrait is used for three testimonial names; contact phone is duplicated.
- **Why it matters:** Buyers judge quality from demo content; contradictions look unfinished and unprofessional.
- **Recommended solution:** Replace with a coherent fictional demo dataset (one identity per person, plausible dates, unique products/case studies, current deadlines or "Open until filled"). Add a content QA checklist.
- **Acceptance criteria:** No duplicate entities; no past-dated openings; names/bios/photos align; no duplicate phone entries; demo data is clearly labelled.

### P1-12 — Form/API handling lacks validation, rate limiting and safe email rendering

- **Severity:** P1
- **Files:** `src/app/api/contact/route.ts`, `src/app/api/quote/route.ts`, `ContactForm.tsx`, `RequestAQuote.tsx`
- **Current problem:** API handlers accept unvalidated JSON; user values are interpolated into HTML emails; no rate limit/honeypot/captcha; client email regex `/^\S+@\S+$/` is weak; errors only `console.error`; API routes are unused.
- **Why it matters:** Spam/abuse, email markup injection, and silent failures. A template should demonstrate safe form practice.
- **Recommended solution:** If keeping the server: add zod schema validation, sanitization/escaping, rate limiting, honeypot/captcha, origin checks and typed responses. If staying static: move validation to shared zod schemas and document the EmailJS anti-spam settings.
- **Acceptance criteria:** Invalid payloads return 400 with field errors; email content is escaped; repeated submissions are throttled; forms show inline success/error states; no unhandled promise rejections.

### P1-13 — Dependency and client-bundle hygiene

- **Severity:** P1
- **Files:** `package.json`, `src/db/data.tsx`, `src/components/UI/Navbar.tsx`, `Footer.tsx`, 31 `"use client"` files
- **Current problem:** `emailjs-com` is deprecated and `@emailjs/browser` duplicates it; `zod`, `@hookform/resolvers`, `dotenv`, `react-star-ratings` are unused; `nodemailer` exists only for dead routes. A 763-line `data.tsx` with JSX icons and all image imports is pulled into client components via `navLinks`.
- **Why it matters:** Unnecessary install weight, deprecation warnings, larger client graphs and harder maintenance.
- **Recommended solution:** Remove unused/duplicate packages; migrate to one EmailJS SDK if used; split content into server-safe modules (`content/navigation.ts`, `content/site.ts`) and icon components; remove `"use client"` from presentational components.
- **Acceptance criteria:** `npm ls` shows no extraneous/deprecated direct dependencies; client graph does not include product/team image modules for the navbar; `"use client"` only on components with interactivity.

### P1-14 — No loading/error states, no tests and no CI

- **Severity:** P1
- **Files:** project-wide
- **Current problem:** No `loading.tsx`, `error.tsx`, global error boundary, tests or GitHub Actions. Unknown gallery slugs render a paragraph, not `notFound()`. No automated link, a11y or asset checks.
- **Why it matters:** Regressions are invisible; the item cannot be verified before each sale/update; buyers expect stability.
- **Recommended solution:** Add route-level loading/error/not-found handling; call `notFound()` for unknown slugs; add Vitest + Testing Library, Playwright smoke tests, axe checks, link checking and a CI workflow running lint/typecheck/build/tests.
- **Acceptance criteria:** CI is green on a clean clone; 404/500 paths render branded pages; unknown slugs return a real 404; smoke tests cover all 18 pages at 3 viewports.

---

## 20. Medium Priority Issues (P2)

### P2-01 — Tailwind/daisyUI theme configuration is inconsistent

- **Severity:** P2
- **Files:** `tailwind.config.ts:41-105`, `src/app/globals.css`
- **Current problem:** `darkMode: "class"` is unused (theme is set via `data-theme`); static `colors.primary/secondary/accent` override daisyUI tokens, so dark-theme values never apply; `lightBg`, `lightText`, `darkBg`, `darkText` are not valid daisyUI theme keys; content includes non-existent `./src/pages`.
- **Why it matters:** Theming is the core buyer customization surface and currently behaves unpredictably.
- **Recommended solution:** Define one token layer (CSS variables), expose semantic utilities, remove duplicate static/daisyUI definitions, fix invalid keys, remove `./src/pages`.
- **Acceptance criteria:** Changing a token updates both themes consistently; no invalid theme keys; build emits no unknown-content warnings; dark theme brand colors match config.

### P2-02 — Dead CSS and undefined animation utilities

- **Severity:** P2
- **Files:** `src/app/globals.css`, `CertificationsSection.tsx:20`, `Capabilities.tsx:39-57`, `BannerSection.tsx:43`, `CTA.tsx:13-14`
- **Current problem:** `@keyframes kenBurns` is declared twice; `bg-grid-pattern`, `animate-fadeIn`, `animate-fade-in`, `animate-slide-up` and `animate-[float...]` are not defined; preloader CSS is unused.
- **Why it matters:** Dead CSS confuses customization and signals unfinished code; intended effects silently do nothing.
- **Recommended solution:** Remove duplicates/unused rules; define needed keyframes in config/CSS; or remove the classes.
- **Acceptance criteria:** No duplicate keyframes; every animation/utility class used in JSX exists; unused preloader styles removed.

### P2-03 — Font loading is heavy and inconsistent

- **Severity:** P2
- **Files:** `src/app/layout.tsx:4-23`, `src/app/fonts/*`, `globals.css`
- **Current problem:** Three Google families with 9 weights; unused Geist files; body does not set `font-rubik`/`font-montserrat`, so default UI text uses the system font.
- **Why it matters:** Extra font bytes and a typographic mismatch between designed sections and default text.
- **Recommended solution:** Choose two families maximum, reduce weights, set the body font explicitly, remove Geist files.
- **Acceptance criteria:** Font payload ≤ 2 families/6 weights; body uses the brand font; no unused font files.

### P2-04 — Visual inconsistency and interaction-affordance debt

- **Severity:** P2
- **Files:** `PolymorphicButton.tsx`, `SectionHeader.tsx`, section components
- **Current problem:** Two button systems; outline variant invisible on light backgrounds; off-brand gradient; cards with hover lift but no action; inconsistent heading typography and section spacing; image aspect ratios vary.
- **Why it matters:** Reduces perceived polish and makes buyer customization harder.
- **Recommended solution:** Build a small design-token/component layer: Button variants (with correct contrast), Card with optional link, Section wrapper with spacing scale, and one heading component.
- **Acceptance criteria:** All CTAs use one Button API; no invisible variant on any background; headings/padding follow tokens; cards without links have no pointer/hover affordance.

### P2-05 — Navbar markup and state handling

- **Severity:** P2
- **Files:** `src/components/UI/Navbar.tsx`
- **Current problem:** SVG props are hyphenated (`stroke-linecap`, `stroke-linejoin`, `stroke-width`) causing React warnings; mobile trigger is a div; no `aria-current`; no `aria-expanded`; menu does not close on route change; no active-state announcement.
- **Why it matters:** Console errors in a sold template look unprofessional; navigation is harder for assistive tech.
- **Recommended solution:** Use camelCase SVG props; convert the trigger to a button; add state and close-on-navigate; add `aria-current="page"`.
- **Acceptance criteria:** No React attribute warnings; menu state announced; active link marked; menu closes after navigation and Escape.

### P2-06 — Remaining accessibility details

- **Severity:** P2
- **Files:** `FAQ.tsx`, `GalleryClient.tsx`, `ThemeToggle.tsx`, `globals.css`
- **Current problem:** `focus:outline-none` without replacement; Space key scrolls on gallery thumbnails; no `aria-pressed` on theme toggle; no reduced-motion media query; autoplay sliders cannot be paused.
- **Why it matters:** WCAG 2.1 AA review criteria.
- **Recommended solution:** Add visible focus rings, `preventDefault` for Space, toggle state, reduced-motion CSS and pause controls.
- **Acceptance criteria:** Keyboard-only pass; `prefers-reduced-motion` disables transforms/autoplay; focus always visible.

### P2-07 — Page metadata quality

- **Severity:** P2
- **Files:** all `page.tsx` metadata blocks
- **Current problem:** Inconsistent title suffixes; two unique descriptions reused across 7 pages; no per-page OG/Twitter; `viewport` exported inside `metadata` (deprecated in Next 15); duplicate viewport meta in output.
- **Why it matters:** Weak SERP/social presentation and console warnings.
- **Recommended solution:** Central `buildMetadata()` helper with `title.template`, unique descriptions, canonical, OG/Twitter; move `viewport` to `export const viewport`.
- **Acceptance criteria:** Unique metadata per page; one viewport meta; no Next metadata warnings.

### P2-08 — Dead components, unused assets and package bloat

- **Severity:** P2
- **Files:** `components/UI/Loading.tsx`, `ServicesCard.tsx`, `Modules/contact/CallUs.tsx`, `UI/SectionTitle.tsx`, `utils/slugify.ts`, `src/assets/image/product/*.zip`, `src/assets/image/banner/investor-relations.jpg`, `src/app/fonts/*`, `public/screenshots/*`, `public/favicon.ico`
- **Current problem:** Unused components/utils/assets; 280 KB ZIP; 8 MB preview screenshot; 168 KB favicon; unused fonts.
- **Why it matters:** Larger download, confusing source tree, potential license exposure from unused files.
- **Recommended solution:** Remove or adopt each item; optimize favicon and preview images; exclude screenshots from the shipped template folder if they are distribution-only.
- **Acceptance criteria:** No unreferenced source files; favicon < 20 KB; preview image < 1 MB; no archives inside `src/assets`.

### P2-09 — Alt text quality and demo labelling

- **Severity:** P2
- **Files:** `PartnerSlide.tsx:47`, `CompanyOverview.tsx:46`, `BannerSection.tsx:26`
- **Current problem:** Partner logos use "Partner 1"; generic "Textile manufacturing process step N"; banner alt mirrors the heading rather than describing the image.
- **Why it matters:** Alt text should convey purpose, especially for logos and informative imagery.
- **Recommended solution:** Use `customer.name + " logo"`, describe the process step, keep decorative images `alt=""`.
- **Acceptance criteria:** Alt text is meaningful and non-duplicative; decorative images are empty-alt.

### P2-10 — Package metadata and repository hygiene

- **Severity:** P2
- **Files:** `package.json`, `.gitignore`
- **Current problem:** Version `0.1.0` vs docs `v1.0.0`; no `engines`/`packageManager`; no `typecheck` script; `.env*` also ignores `.env.example`; Prettier script without dependency; git history has messages like "FACT:login button".
- **Why it matters:** Reproducibility and buyer trust.
- **Recommended solution:** Align versions, add `engines`, add `!.env.example`, install/configure Prettier or remove the script, use conventional commit messages going forward.
- **Acceptance criteria:** `package.json` metadata matches docs; `npm ci` works on declared Node; `.env.example` is tracked; `npm run format` works.

### P2-11 — Missing legal/support files and hard-coded author credit

- **Severity:** P2
- **Files:** root, `Footer.tsx`, `globals.css:1-10`
- **Current problem:** No `LICENSE`, `CHANGELOG.md`, support policy or asset license file; footer says "Designed By Ripon"; CSS header asserts a ThemeForest license without a license text.
- **Why it matters:** Envato requires clear support/licensing terms; author credit should be configurable or removed for buyers.
- **Recommended solution:** Add license, changelog, support policy and asset register; make the credit optional via config.
- **Acceptance criteria:** All four files exist and are accurate; credit can be disabled without code edits.

### P2-12 — No security headers or privacy handling

- **Severity:** P2
- **Files:** project/host config, `ContactForm.tsx`, `RequestAQuote.tsx`
- **Current problem:** No CSP/HSTS/X-Content-Type-Options/Referrer-Policy; Google Maps third-party embed; forms collect personal data without a privacy notice or policy page.
- **Why it matters:** Professional handover and privacy compliance; templates should model good practice.
- **Recommended solution:** Document host headers (or provide `vercel.json`/Netlify config), add a privacy page and form consent text, consider a click-to-load map.
- **Acceptance criteria:** Security headers verified on the demo; privacy page exists; forms link to it and state data usage.

### P2-13 — Information architecture and URL naming

- **Severity:** P2
- **Files:** `src/db/data.tsx:190-198`, routes
- **Current problem:** Navigation omits Products/Blog; `/merchandising` doubles as Services; `/customers` doubles as Clients & Partners; footer repeats the same links; no breadcrumbs; `SectionTitle` (with breadcrumbs) is unused.
- **Why it matters:** Buyers expect conventional, keyword-clear URLs and complete navigation.
- **Recommended solution:** Adopt `/services`, `/products`, `/clients`, `/blog`, etc.; add products/blog to nav; add breadcrumb JSON-LD and UI; make footer link groups richer.
- **Acceptance criteria:** All primary pages are reachable from both header and footer; URLs are self-descriptive; breadcrumbs appear on detail pages.

---

## 21. Low Priority Issues (P3)

### P3-01 — Minimal 404 page

- **Severity:** P3
- **Files:** `src/app/not-found.tsx`
- **Problem:** Plain red heading, no navigation, no branding, no metadata.
- **Why it matters:** Poor recovery UX and unbranded dead end.
- **Solution:** Use the shared layout, heading, message, search/links home and to products/services, and metadata with `robots: noindex`.
- **Acceptance:** 404 renders branded page with working links; returns 404 status.

### P3-02 — Icon and manifest assets

- **Severity:** P3
- **Files:** `public/favicon.ico`, `src/app/favicon.ico`, `layout.tsx`
- **Problem:** Duplicate favicons; no manifest, apple touch icon or theme-color.
- **Why it matters:** Inconsistent install/PWA presentation.
- **Solution:** Keep one favicon source, generate sizes, add `manifest.ts` and `apple-icon`.
- **Acceptance:** All icon URLs return 200; one favicon source; manifest valid.

### P3-03 — Theme hydration and flash

- **Severity:** P3
- **Files:** `src/app/layout.tsx:96-108`, `ThemeToggle.tsx`
- **Problem:** Server HTML has no `data-theme`; an inline script mutates it before hydration, with no `suppressHydrationWarning`; toggle initial state is always "light" until effect runs.
- **Why it matters:** Potential hydration warning and light flash for dark-mode users.
- **Solution:** Use `next-themes` or `suppressHydrationWarning` on `<html>`, and initialise the toggle from the same source.
- **Acceptance:** No hydration warnings; no theme flash on reload.

### P3-04 — Empty env/config stubs

- **Severity:** P3
- **Files:** `src/config/envConfig.ts`
- **Problem:** Exports `{}` and is unused; implies a configuration layer that does not exist.
- **Why it matters:** Misleading architecture.
- **Solution:** Remove or replace with a validated env module.
- **Acceptance:** No empty config modules; env access centralised.

### P3-05 — Type and naming debt

- **Severity:** P3
- **Files:** `src/types/index.ts`, `tsconfig.json`, `WhyChouseUs.tsx`
- **Problem:** `Job` declared twice; unused types (`TGetTouch`, `Testimonial`, `Banner`, `Milestone`, etc.); `types: ["node","next"]`; `target: ES2017`; component filename typo `WhyChouseUs`; folder casing inconsistent.
- **Why it matters:** Maintenance friction and confusing imports.
- **Solution:** Deduplicate types, remove unused ones, target ES2020+, rename files/folders consistently.
- **Acceptance:** No duplicate interfaces; unused types removed; naming lint passes.

### P3-06 — Export/trailing-slash and deployment documentation mismatch

- **Severity:** P3
- **Files:** `next.config.ts`, `README.md`
- **Problem:** `trailingSlash: true` but links omit slashes; README describes SSR/`next start` for an export build.
- **Why it matters:** Confusing deployment guidance; possible canonical duplication.
- **Solution:** Align links/canonicals with trailing slash and document the static output directory.
- **Acceptance:** One documented deployment path; canonical URLs match generated URLs.

### P3-07 — No search

- **Severity:** P3
- **Files:** project
- **Problem:** No way to search products/blog.
- **Why it matters:** Expected in a premium corporate template, though not always required.
- **Solution:** Add a configurable client-side search over the content registry (or document it as out of scope).
- **Acceptance:** Search returns matching products/posts or the feature is explicitly absent from the sales copy.

### P3-08 — Modal/gallery implementation polish

- **Severity:** P3
- **Files:** `Modal.tsx`, `GalleryClient.tsx`
- **Problem:** Nested `role="button"` divs, `aria-current` misuse for thumbnails, no zoom, background scroll not locked.
- **Why it matters:** Minor UX/ARIA quality.
- **Solution:** Use actual buttons, `aria-pressed`, scroll lock and optional zoom/next-prev controls.
- **Acceptance:** All thumbnails are buttons; modal scroll locked; keyboard navigation complete.

### P3-09 — Copywriting and content polish

- **Severity:** P3
- **Files:** `src/db/data.tsx`, various
- **Problem:** Typos and inconsistencies ("Drop-sholder", "Long Pantare", "conteof", inconsistent capitalization, duplicate headings like "Product Categories").
- **Why it matters:** Demo copy signals attention to detail.
- **Solution:** Full proofread; add a content style guide; use one heading per concept.
- **Acceptance:** No spelling errors; consistent terminology.

### P3-10 — Release/versioning and CI absence

- **Severity:** P3
- **Files:** repository
- **Problem:** No tags, changelog, release process or CI; version mismatch.
- **Why it matters:** Marketplace updates need a traceable changelog.
- **Solution:** Adopt semver, tags, `CHANGELOG.md` and a GitHub Actions workflow.
- **Acceptance:** `v1.0.0` tag matches package/docs; changelog entries per release; CI runs on PRs.

---

## 22. Recommended Architecture

> **Design only — not implemented during this audit.**

### 22.1 Goals

1. A buyer changes **one site config + content files** to rebrand.
2. Every page is composed from reusable, typed sections.
3. Header/footer/homepage have selectable variants without forking components.
4. SEO, forms, theme and navigation are configuration-driven.
5. Static export remains the default (simple, cheap hosting), with an optional server mode documented.

### 22.2 Proposed structure

```text
src/
├── app/
│   ├── (site)/
│   │   ├── layout.tsx                 # Header/Footer variants + site shell
│   │   ├── page.tsx                   # Homepage section registry
│   │   ├── about/page.tsx
│   │   ├── services/page.tsx
│   │   ├── services/[slug]/page.tsx
│   │   ├── products/page.tsx
│   │   ├── products/[slug]/page.tsx
│   │   ├── manufacturing/page.tsx
│   │   ├── sustainability/page.tsx
│   │   ├── quality/page.tsx
│   │   ├── certifications/page.tsx
│   │   ├── clients/page.tsx
│   │   ├── gallery/page.tsx
│   │   ├── gallery/[slug]/page.tsx
│   │   ├── blog/page.tsx
│   │   ├── blog/[slug]/page.tsx
│   │   ├── careers/page.tsx
│   │   ├── contact/page.tsx
│   │   └── legal/privacy/page.tsx
│   ├── not-found.tsx
│   ├── error.tsx
│   ├── global-error.tsx
│   ├── loading.tsx
│   ├── sitemap.ts
│   ├── robots.ts
│   ├── manifest.ts
│   └── layout.tsx                     # html/body, fonts, metadataBase
├── components/
│   ├── layout/
│   │   ├── Header.tsx                 # variant: "classic" | "centered" | "minimal"
│   │   ├── HeaderNav.tsx
│   │   ├── MobileNav.tsx
│   │   ├── Footer.tsx                 # variant: "corporate" | "compact" | "newsletter"
│   │   └── Container.tsx
│   ├── sections/
│   │   ├── hero/                      # HeroImage, HeroSplit, HeroMinimal
│   │   ├── services/
│   │   ├── products/
│   │   ├── process/
│   │   ├── stats/
│   │   ├── testimonials/
│   │   ├── clients/
│   │   ├── gallery/
│   │   ├── blog/
│   │   └── cta/
│   ├── ui/                            # Button, Card, Badge, Accordion, Modal,
│   │                                  # Field, Select, Breadcrumbs, Pagination, EmptyState
│   └── seo/JsonLd.tsx
├── config/
│   ├── site.ts                        # identity, contact, social, features
│   ├── theme.ts                       # color/font tokens
│   ├── navigation.ts                  # header/footer groups
│   ├── home.ts                        # ordered section registry
│   └── env.ts                         # validated public env
├── content/
│   ├── services.ts
│   ├── products.ts
│   ├── blog.ts
│   ├── team.ts
│   ├── clients.ts
│   ├── certifications.ts
│   ├── pages/                         # about.ts, sustainability.ts, ...
│   └── types.ts
├── lib/
│   ├── seo.ts                         # buildMetadata(), canonical(), OG helpers
│   ├── slug.ts
│   ├── forms.ts                       # adapter: emailjs | formspree | api
│   └── format.ts
└── styles/
    ├── globals.css
    └── tokens.css                     # CSS variables for light/dark
```

### 22.3 Configuration model (illustrative)

```ts
// src/config/site.ts  (proposed — not implemented)
export const site = {
  name: "Atelier Textiles",
  legalName: "Atelier Textiles Demo Ltd.",
  tagline: "Knit garments, made responsibly.",
  logo: {
    src: "/brand/logo.svg",
    width: 160,
    height: 40,
    alt: "Atelier Textiles",
  },
  contact: {
    phone: "+1 555 0100",
    whatsapp: "+15550100",
    email: "hello@example.com",
    address: "Demo address, City",
    hours: "Mon–Fri, 9:00–18:00",
  },
  social: [
    { label: "LinkedIn", href: "https://example.com", icon: "linkedin" },
  ],
  seo: {
    url: "https://example.com",
    titleTemplate: "%s | Atelier Textiles",
    defaultDescription: "Demo textile manufacturing template.",
    ogImage: "/og/og-default.jpg",
    twitter: "@example",
    locale: "en_US",
  },
  features: { blog: true, careers: true, search: false, darkMode: true },
} as const;
```

```ts
// src/config/home.ts
export const homeSections = [
  { type: "hero.image", props: { variant: "centered", slides: 3 } },
  { type: "services.grid", props: { columns: 4 } },
  { type: "about.split" },
  { type: "stats.row" },
  { type: "products.carousel" },
  { type: "clients.logos" },
  { type: "contact.split" },
] as const;
```

### 22.4 Buyer customization surface

| Buyer need              | Where to change                         | Must not require               |
| ----------------------- | --------------------------------------- | ------------------------------ |
| Company name / logo     | `config/site.ts` + `public/brand/*`     | Component edits                |
| Colors / typography     | `config/theme.ts` + `styles/tokens.css` | Tailwind class edits           |
| Contact / social        | `config/site.ts`                        | Editing footer/form components |
| Navigation              | `config/navigation.ts`                  | Editing Header/Footer          |
| Homepage sections/order | `config/home.ts`                        | Editing `page.tsx`             |
| Page copy/images        | `content/**`                            | Editing JSX                    |
| Products/services/blog  | `content/*.ts`                          | Editing components             |
| SEO defaults            | `config/site.ts` `seo`                  | Editing layout                 |
| Header/footer style     | Variant prop in `(site)/layout.tsx`     | Copying components             |
| Forms                   | `lib/forms.ts` + `.env.example`         | Rewriting form components      |

### 22.5 Variants and theming

- **Header:** classic (logo left, nav center), centered, minimal; mobile drawer is one shared accessible implementation.
- **Footer:** corporate 4-column, compact 2-row, newsletter variant.
- **Homepage:** section registry, each section lazy-loadable and independently previewable.
- **Theme:** semantic CSS variables (`--color-brand`, `--color-surface`, `--color-on-brand`, etc.) mapped to Tailwind and daisyUI; all components use semantic classes, never raw hex. A `data-theme` switch updates both themes with verified contrast.
- **SEO:** every route exports metadata from `buildMetadata({ path, title, description, image })`; content records supply slug/title/description; sitemap generated from the same registry.
- **Forms:** `lib/forms.ts` exposes `submitContact()` / `submitQuote()` with a provider adapter and shared zod schema; no secret is ever client-side.
- **Static vs server:** default static export; optional `server/` doc section for Node hosting + route handlers. One build model, clearly documented.

---

## 23. Development Roadmap

> Sequence is based on actual blockers. Sprint 1 must precede all UI work because the build model and toolchain are unproven.

### Sprint 1 — Technical foundation

**Objectives:** Make the project build, lint and typecheck reproducibly; remove security exposure; establish one deployment model.

**Tasks**

1. Choose static export (recommended) and delete `src/app/api/**` + `nodemailer`, or remove `output: "export"` and wire the APIs. Do not leave both.
2. Remove the `env` block from `next.config.ts`; rotate exposed credentials.
3. Install/fix ESLint (`eslint-config-next`, flat-config packages), delete the duplicate config, add `typecheck` script.
4. Remove unused deps and the deprecated `emailjs-com` duplicate; migrate to `@emailjs/browser` or remove EmailJS with the form rewrite.
5. Add `.env.example` (with `!.env.example` in `.gitignore`), `engines`, `packageManager`, align version to `0.1.0`/next release.
6. Add GitHub Actions: `npm ci`, lint, typecheck, build.
7. Add `error.tsx`, `loading.tsx`, `not-found` improvements.

**Files likely to change:** `package.json`, `package-lock.json`, `next.config.ts`, `.eslintrc.json`, `eslint.config.mts`, `.gitignore`, `src/app/api/**`, `src/app/error.tsx`, `src/app/loading.tsx`, `.github/workflows/ci.yml`, `.env.example`.

**Dependencies:** None. **Acceptance:** clean clone → `npm ci` → `npm run lint` → `npm run typecheck` → `npm run build` all pass; no secrets in client output; README deploy path matches the build; CI green.

### Sprint 2 — UI/UX, responsive and accessibility foundation

**Objectives:** Fix user-visible defects before adding pages.

**Tasks**

1. Fix AOS initialization globally (layout provider + refresh on route change) or replace it.
2. Fix dead anchors/CTAs; make products/services cards real links.
3. Enforce one H1 per page.
4. Rework theme tokens and dark mode; fix contrast; remove hard-coded grays/blacks; fix form fields.
5. Make Modal and mobile nav accessible (focus trap, Escape, labels, state); add skip link; add iframe title.
6. Standardize Button/Card/SectionHeading/Container; fix outline contrast and spacing.
7. Test 375/390/768/1366/1440/1920; fix overflow, hero heights, process row, modal heights, anchor offsets.
8. Add reduced-motion support and slider pause controls.

**Files:** `src/app/layout.tsx`, `globals.css`, `tailwind.config.ts`, `Navbar.tsx`, `Footer.tsx`, `Modal.tsx`, `PolymorphicButton.tsx`, `SectionHeader.tsx`, `BannerSection.tsx`, `Banner.tsx`, `InputField.tsx`, `SelectField.tsx`, `GalleryClient.tsx`, `CTA.tsx`, `Capabilities.tsx`.

**Dependencies:** Sprint 1. **Acceptance:** viewport matrix shows no horizontal scroll/clipping; AA contrast in light/dark; keyboard pass for nav/modal/forms; no dead CTAs; one H1 per route.

### Sprint 3 — Reusable, configuration-driven architecture

**Objectives:** Make the template rebrandable from config/content.

**Tasks**

1. Split `src/db/data.tsx` into typed `content/*` modules + `config/site.ts`, `navigation.ts`, `theme.ts`, `home.ts`.
2. Implement `Container`, `Section`, `Button`, `Card`, `Breadcrumbs`, `EmptyState`.
3. Add header/footer variants and a homepage section registry.
4. Add `lib/seo.ts` metadata helper and `JsonLd` component.
5. Centralize env validation in `config/env.ts`.
6. Remove `"use client"` from presentational components.

**Files:** `src/db/data.tsx` → `src/content/**`, `src/config/**`; `components/layout/**`, `components/ui/**`, `components/sections/**`; all page files.

**Dependencies:** Sprints 1–2. **Acceptance:** rebranding 8 values (name, logo, 3 colors, 2 fonts, contact) requires only config/assets; no brand/contact literals outside config/content; typecheck passes.

### Sprint 4 — Missing pages and functionality

**Objectives:** Complete the 18-page product and working interactions.

**Tasks**

1. Build `/services`, `/services/[slug]`, `/products`, `/products/[slug]`, `/manufacturing`, `/sustainability`, `/quality`, `/certifications`, `/clients`, `/blog`, `/blog/[slug]`, `/legal/privacy`.
2. Convert empty `blog/*.tsx` into real `page.tsx` routes with content and `generateStaticParams`.
3. Add Products and Blog to navigation/footer; add breadcrumbs; add 404 recovery.
4. Make forms work with the chosen provider; add zod schema, inline states, toast CSS, honeypot.
5. Wire career application flow or replace fake jobs with a documented `mailto`/form.
6. Add gallery empty state and unknown-slug `notFound()`.

**Files:** new route folders; `src/content/**`; `Navbar.tsx`, `Footer.tsx`, `ContactForm.tsx`, `RequestAQuote.tsx`, `lib/forms.ts`, `blog/*`, `gallery/[slug]/page.tsx`.

**Dependencies:** Sprint 3 (content/config). **Acceptance:** all 18 pages 200; every link/anchor resolves; forms deliver with keys and show clear setup state without keys; blog index/detail work; unknown slugs 404.

### Sprint 5 — SEO, accessibility and performance

**Objectives:** Meet professional quality bars.

**Tasks**

1. Add `metadataBase`, OG image, canonical helper, per-page metadata, dynamic metadata, sitemap/robots/manifest.
2. Correct JSON-LD and social links; one viewport meta.
3. Optimize images: resize/re-encode, responsive variants, `sizes`, one priority LCP, lazy sliders; remove unused assets.
4. Reduce fonts/weights; remove unused Geist; add body font.
5. Run axe/manual keyboard/screen-reader checks; fix modal/nav/forms/motion/contrast.
6. Add Lighthouse CI budgets (own thresholds) and image-size checks.
7. Dynamic-import Swiper/AOS where sensible.

**Files:** `layout.tsx`, `app/sitemap.ts`, `app/robots.ts`, `app/manifest.ts`, `components/seo/*`, `next.config.ts`, `src/assets/**`, `BannerSection.tsx`, `globals.css`.

**Dependencies:** Sprint 4. **Acceptance:** unique metadata per route; OG/sitemap/robots 200; no critical axe issues; LCP image < 300 KB; homepage image payload < 2.5 MB; reduced motion respected.

### Sprint 6 — Documentation and licensing

**Objectives:** Make the item legally and practically sellable.

**Tasks**

1. Replace certification/client/team/testimonial assets with licensed or original demo assets; label samples.
2. Create `LICENSES.md` + `docs/asset-licenses.md`; record fonts/icons.
3. Rewrite README and documentation around the real structure; add `.env.example`, customization, forms, deployment, troubleshooting.
4. Add `CHANGELOG.md`, support policy, license, versioning.
5. Remove real phone/email/company claims; use one neutral demo identity.

**Files:** `README.md`, `docs/**`, `LICENSES.md`, `CHANGELOG.md`, `src/assets/**`, `src/content/**`, `public/brand/**`.

**Dependencies:** Asset replacements can start after Sprint 4; final docs after Sprints 1–5 stabilize. **Acceptance:** every asset licensed and listed; docs verified by a clean-install walkthrough; no misleading claims; support/license/changelog present.

### Sprint 7 — Testing and marketplace packaging

**Objectives:** Prove quality and package for submission.

**Tasks**

1. Add Vitest/RTL unit tests, Playwright smoke/e2e at 3 viewports, axe checks, link crawler, asset-size checks.
2. Run cross-browser matrix (Chromium/Firefox/WebKit).
3. Produce preview images/screenshots at required dimensions; optimize them.
4. Build the submission ZIP: `template/`, `documentation/`, `license/`, no `node_modules`/`.next`/screenshots bloat.
5. Complete the submission checklist and changelog; tag release.
6. Final manual review of all 18 pages, forms and 404.

**Files:** test configs/tests, `.github/workflows`, `public/preview/*`, packaging scripts, docs.

**Dependencies:** Sprints 1–6. **Acceptance:** CI green; e2e/axe/link checks pass; ZIP installs and builds from scratch; checklist complete; no P0/P1 open.

---

## 24. Testing Strategy

### 24.1 Test pyramid

| Level         | Tooling (recommended)                                  | Coverage                                                                             |
| ------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| Static        | ESLint, `tsc --noEmit`, Prettier                       | All source                                                                           |
| Unit          | Vitest                                                 | `lib/seo`, `lib/forms`, slugify, content validators                                  |
| Component     | Vitest + React Testing Library                         | Button, Card, Modal, Navbar, form fields, FAQ                                        |
| E2E           | Playwright                                             | All 18 routes, navigation, forms (mocked provider), gallery modal, theme toggle, 404 |
| Accessibility | axe-core (Playwright), manual keyboard + screen reader | Every page, light/dark                                                               |
| Visual        | Playwright screenshots                                 | Home, About, Products, Contact at 6 widths                                           |
| Performance   | Lighthouse CI (own budgets)                            | Home/product/blog/contact mobile + desktop                                           |
| Link/asset    | Custom crawler                                         | Internal links, anchors, missing assets, oversized files                             |
| Build         | GitHub Actions                                         | Clean install, lint, typecheck, build, export output                                 |

### 24.2 Viewport matrix (required)

375, 390, 768, 1024, 1366, 1440, 1920 px; portrait and landscape for mobile; 200% zoom; reduced-motion and dark-mode variants.

### 24.3 Manual QA script (minimum)

1. Navigate every header/footer link; confirm 200 and correct active state.
2. Keyboard-only: menu open/close, Escape, tab order, modal open/close, gallery thumbnails, form submit, focus return.
3. Submit contact and quote forms with valid/invalid data; verify inline errors, success, failure and spam protection.
4. Open every gallery item; test thumbnails, Escape, background scroll.
5. Toggle theme on every page; check contrast, inputs, cards and footer.
6. Resize through the viewport matrix; check overflow, hero clipping, modal height and anchor offsets.
7. Disable JavaScript/block third-party requests; confirm the page still communicates content and form limitations.
8. Check 404/500/loading states.
9. Run a link crawler; zero dead links.
10. Run axe on every route; zero critical/serious.

### 24.4 Suggested CI gates (own recommendations, not Envato rules)

- Build succeeds with zero TypeScript/ESLint errors.
- No `P0`/`P1` findings open.
- No broken internal links.
- No client bundle string matching `EMAIL_PASS`.
- Homepage image payload < 2.5 MB; LCP image < 300 KB.
- Axe: 0 critical; documented exceptions for any serious.
- Lighthouse CI budgets defined by the author (do not publish fake scores).

---

## 25. Final Submission Checklist

### Build & tooling

- [ ] Clean clone installs with declared Node/npm versions.
- [ ] `npm run lint`, `npm run typecheck`, `npm run build` pass.
- [ ] One build model documented (static export or server), no conflicting API routes.
- [ ] No unused/deprecated direct dependencies.
- [ ] CI workflow green.
- [ ] `package.json` version matches docs/changelog.

### Pages & functionality

- [ ] All 18 required pages exist and return 200.
- [ ] Blog index + detail routes work (no 0-byte/wrong-name files).
- [ ] Products/Services indexes and details work.
- [ ] Every nav/footer/anchor link resolves.
- [ ] No `href="#"` or dead buttons.
- [ ] Forms work with documented keys; clear setup state without keys.
- [ ] Gallery preview, FAQ, theme toggle, sliders work.
- [ ] 404 and error states are branded with recovery links.

### Content

- [ ] One consistent demo identity (name, phone, email, WhatsApp, social).
- [ ] No past-dated jobs, duplicate people/products or contradictory bios.
- [ ] Demo content labelled as demo; no real-company claims.
- [ ] Copy proofread; no typos.

### Assets & licensing

- [ ] Certificates are genuine demo/sample certificates, clearly labelled.
- [ ] Client logos are original/licensed; no "SLOGAN HERE".
- [ ] Team/testimonial portraits licensed with releases; one identity per person.
- [ ] Every image/font/icon recorded in `LICENSES.md` with source and permission.
- [ ] No unlicensed archives or unused scans in source.
- [ ] Preview screenshots depict only licensed assets.

### SEO

- [ ] `metadataBase`, unique title/description/canonical per page.
- [ ] OG image returns 200; Twitter cards valid.
- [ ] One H1 per page; logical heading order.
- [ ] `sitemap.xml` and `robots.txt` return 200.
- [ ] Structured data accurate (Organization/WebSite/Breadcrumb; Product where relevant).
- [ ] Alt text meaningful; decorative images empty-alt.
- [ ] No duplicate viewport meta.

### Performance

- [ ] Source images resized/compressed; responsive variants + `sizes`.
- [ ] One prioritized LCP image; below-fold lazy.
- [ ] Fonts reduced; unused font files removed.
- [ ] Swiper/AOS dynamically imported where sensible.
- [ ] Defined image/JS budgets pass in CI.

### Accessibility

- [ ] WCAG AA contrast in light and dark.
- [ ] Keyboard-only navigation passes.
- [ ] Modal focus trap/Escape/focus return.
- [ ] Mobile menu accessible and closes on navigation.
- [ ] All form controls labelled; errors announced.
- [ ] `prefers-reduced-motion` respected; sliders pausable.
- [ ] Skip link; iframe titles; no focus-outline removal.
- [ ] axe: no critical issues.

### Security & privacy

- [ ] No secrets in client bundles (grep `out/`/`.next/static`).
- [ ] SMTP credentials server-only or removed.
- [ ] Form validation, rate limiting/honeypot, escaped email HTML.
- [ ] Privacy policy page and consent notice.
- [ ] Security headers documented/configured.

### Documentation & packaging

- [ ] README rewritten; no commented-out sections.
- [ ] `docs/` accurate; install → configure → build → deploy verified.
- [ ] `.env.example` committed and documented.
- [ ] `LICENSE`, `CHANGELOG.md`, support policy present.
- [ ] ZIP contains `template/`, `documentation/`, `license/`; excludes `node_modules`, `.next`, `out`.
- [ ] Preview images/screenshots ready at current Envato submission sizes.
- [ ] Final manual QA of all pages, forms and viewports completed.

---

## Appendix A — Verification Log

### A.1 Commands / checks performed

| Check               | Method                              | Result                                                                                                                   |
| ------------------- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Source inventory    | `find src public docs -type f`      | 134 tracked files; 63 TSX                                                                                                |
| Empty files         | `find ... -size 0`                  | `blog/index.tsx`, `blog/[slug].tsx` (0 bytes)                                                                            |
| Dependency presence | `package-lock.json` inspection      | `eslint-config-next`, `typescript-eslint`, `eslint-plugin-react`, `prettier` absent                                      |
| Unused imports      | Repository grep                     | `@emailjs/browser`, `@hookform/resolvers`, `dotenv`, `react-star-ratings`, `zod` = 0 uses                                |
| Deprecated package  | lockfile metadata                   | `emailjs-com` deprecated in favour of `@emailjs/browser`                                                                 |
| Image dimensions    | JPEG SOF parsing                    | Largest 7990×5327; multiple 6000 px+ files                                                                               |
| Asset weight        | `du`/file sizes                     | `src/assets` 67 MB; `public` 11 MB                                                                                       |
| Public assets       | `ls public`                         | favicon + 3 screenshots only; no OG/apple/robots/sitemap                                                                 |
| Live routes         | HTTP GET                            | 7 routes 200; `/blog`, `/products`, `/services`, `/privacy-policy`, `/sitemap.xml`, `/robots.txt`, `/og-image.png` = 404 |
| Live metadata       | HTML parse                          | No canonical; 3 H1s on home; gallery detail uses root title/description; duplicate viewport meta                         |
| Live images         | HEAD `content-length`               | 18 images, 16.2 MB total on homepage                                                                                     |
| Live JS             | chunk sum                           | 22 chunks, ≈226 KB uncompressed                                                                                          |
| Live CSS            | stylesheet search                   | No `Toastify` classes; AOS CSS absent on Contact                                                                         |
| Live form config    | chunk search                        | `process.env.NEXT_PUBLIC_EMAILJS_*` left unresolved                                                                      |
| Contrast            | WCAG relative-luminance calculation | primary/white 2.67:1; accent/white 2.54:1; secondary/white 3.53:1; gray-700/dark 1.72:1                                  |
| Visual assets       | Image inspection                    | Certificates are unrelated historical documents; client logos contain "SLOGAN HERE"/"TAGLINE GOES HERE"                  |

### A.2 Not run (and why)

| Check                                    | Reason                                                            |
| ---------------------------------------- | ----------------------------------------------------------------- |
| `npm ci`, `npm run build`, `npm run dev` | `node_modules` absent; dependency installation prohibited by task |
| Lighthouse / Core Web Vitals scores      | No browser tooling; prohibited to install                         |
| axe-core                                 | Not installed; no browser runtime                                 |
| Viewport screenshots / cross-browser     | No browser automation                                             |
| Form submission / email delivery         | No credentials; cannot test third-party account                   |
| Screen reader                            | No assistive-technology session                                   |

### A.3 Interpretation notes

- Build-related findings are based on source/dependency evidence and documented Next.js behaviour; they must be confirmed by a clean install/build in Sprint 1.
- Live-demo findings describe the deployed site on 10 Dec 2026. If it differs from `main`, re-run the checks after deploying the audited commit.
- Severity reflects marketplace/commercial impact, not personal preference.

---

**End of report.**
