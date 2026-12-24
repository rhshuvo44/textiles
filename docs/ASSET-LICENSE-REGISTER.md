# Asset License Register

**Status:** Owner action required before commercial distribution or marketplace submission.
**Review date:** 2026-12-24
**Scope:** All image, archive, icon, font, and other visual assets shipped or referenced by this repository.

> **Important:** This register records what the repository does **and does not** prove.
> A file being present in the repository, publicly accessible, or generated from the
> live site is **not** evidence of a license, ownership, model release, or permission.
> Every image/visual asset below is currently marked **`UNVERIFIED`** because no
> source URL, license text, purchase record, or written permission was found in the
> repository for it.

---

## 1. Summary of findings

| Check                                                                      | Result                                                                                                                                                                |
| -------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Total visual/public files reviewed                                         | **49** (44 under `src/assets/image/`, 5 under `public/`)                                                                                                              |
| Referenced by application source                                           | **26** (24 imported assets in `src/`, plus `/favicon.ico` and `/og-image.jpg`)                                                                                        |
| Not referenced by application source                                       | **23** (see [`UNUSED-ASSET-REPORT.md`](UNUSED-ASSET-REPORT.md))                                                                                                       |
| Project-level `LICENSE` / `COPYING` / `NOTICE` file                        | **Not found** in the repository root or `docs/`                                                                                                                       |
| Asset source URLs, purchase records, model releases, or permission letters | **Not found** for any image asset                                                                                                                                     |
| Images with a recorded license                                             | **0 verified**                                                                                                                                                        |
| Fonts                                                                      | Rubik, Playfair Display, and Montserrat loaded via `next/font/google` (`src/config/fonts.ts`); font license notices are **not bundled or recorded** in the repository |
| Icons                                                                      | `react-icons` 5.7.0 (package `license` field: MIT); per-icon-set licenses and attribution requirements are **not documented** in the repository                       |

### Previously published claim corrected

`docs/index.html` previously stated "Images from Unsplash" without any source URLs,
author names, license records, or proof. That claim was **unverified**. It has been
replaced with a link to this register.

### Risk flags from `docs/themeforest-audit.md`

The repository's historical audit (§15) recorded visual inspection findings that
remain relevant to licensing and truthfulness:

- **Certification scans (`src/assets/image/ST&A Document/*.jpg`)**: the audit reports
  that these are unrelated historical documents (a U.S. constitutional document,
  a 1945 Australian Military Forces discharge certificate, and early-20th-century
  Russian railway documents), not textile certifications or fire licenses. They must
  not be presented as company certifications.
- **Client logos (`src/assets/image/client/1..9.jpg`)**: the audit reports generic logo
  templates containing placeholder text such as "SLOGAN HERE" / "TAGLINE GOES HERE",
  not licensed client brands.
- **Team portraits (`src/assets/image/team/1..4.jpg`)**: the audit reports stock-style
  portraits of real people, with no model release or license record.
- **Testimonial portrait (`src/assets/image/1.jpg`)**: the audit reports the same
  portrait was previously reused for multiple fictional testimonial identities.
- **Hero/banner and product photos**: multi-megapixel commercial-style photography with
  unknown provenance; no source/license trail is present.
- **Preview screenshots (`public/screenshots/*`)**: generated from the site, but they
  depict other unverified assets, so their own distribution rights remain unverified.

The audit's historical line references should be treated as historical findings; the
current code has already removed fabricated testimonials, team profiles, client logos,
and certification entries from visible content, but the source image files still
remain in the repository and are still covered by this register.

---

## 2. Image and public asset register

### 2.1 Assets referenced by the running application (26)

All entries below are marked **`UNVERIFIED`**: repository references prove only where
the file is used, not that it is licensed.

| Asset                                                 | Referenced from                                                                       | Repository evidence                               | License status | Owner action                                                              |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------- | -------------- | ------------------------------------------------------------------------- |
| `public/favicon.ico`                                  | `src/app/manifest.ts`, `src/lib/seo.ts`                                               | App string reference                              | **UNVERIFIED** | Record origin, author, license; confirm trademark rights in any logo/mark |
| `public/og-image.jpg`                                 | `src/config/site.ts` (`ogImage`)                                                      | Config string reference; also used by SEO helpers | **UNVERIFIED** | Record origin, author, license; confirm photo release                     |
| `src/assets/image/Subscription_Monthly_M.jpg`         | `src/components/Modules/home/Capabilities.tsx`                                        | Source import                                     | **UNVERIFIED** | Record origin, author, license; confirm photo release                     |
| `src/assets/image/banner/banner.jpg`                  | `src/components/Modules/gallery/GalleryHero.tsx`, `src/content/home.tsx`              | Source import                                     | **UNVERIFIED** | Record origin, author, license; confirm photo release                     |
| `src/assets/image/banner/banner1.jpg`                 | `src/content/home.tsx`                                                                | Source import                                     | **UNVERIFIED** | Record origin, author, license; confirm photo release                     |
| `src/assets/image/banner/banner2.jpg`                 | `src/content/home.tsx`                                                                | Source import                                     | **UNVERIFIED** | Record origin, author, license; confirm photo release                     |
| `src/assets/image/banner/carrer.jpg`                  | `src/components/Modules/career/CareerHero.tsx`                                        | Source import                                     | **UNVERIFIED** | Record origin, author, license; confirm photo release                     |
| `src/assets/image/banner/contact.jpg`                 | `src/components/Modules/contact/ContactHero.tsx`                                      | Source import                                     | **UNVERIFIED** | Record origin, author, license; confirm photo release                     |
| `src/assets/image/banner/investor-relations.jpg`      | `src/components/Modules/about/AboutBanner.tsx`                                        | Source import                                     | **UNVERIFIED** | Record origin, author, license; confirm photo release                     |
| `src/assets/image/banner/merchandising.jpg`           | `src/components/Modules/merchandising/MerchandisingBanner.tsx`, `src/content/blog.ts` | Source import                                     | **UNVERIFIED** | Record origin, author, license; confirm photo release                     |
| `src/assets/image/banner/textile_main_image.jpg`      | `src/components/Modules/customers/CustomerBanner.tsx`                                 | Source import                                     | **UNVERIFIED** | Record origin, author, license; confirm photo release                     |
| `src/assets/image/companyOverView.jpg`                | `src/content/about.tsx`, `src/content/blog.ts`                                        | Source import                                     | **UNVERIFIED** | Record origin, author, license; confirm photo release                     |
| `src/assets/image/companyOverView1.jpg`               | `src/content/about.tsx`                                                               | Source import                                     | **UNVERIFIED** | Record origin, author, license; confirm photo release                     |
| `src/assets/image/companyOverView2.jpg`               | `src/content/about.tsx`                                                               | Source import                                     | **UNVERIFIED** | Record origin, author, license; confirm photo release                     |
| `src/assets/image/product/cargo_pant/product394.jpg`  | `src/content/products.ts`                                                             | Source import                                     | **UNVERIFIED** | Record origin, author, license; confirm permission to show product        |
| `src/assets/image/product/cargo_pant/product395.jpg`  | `src/content/products.ts`                                                             | Source import                                     | **UNVERIFIED** | Record origin, author, license; confirm permission to show product        |
| `src/assets/image/product/cargo_pant/product397.jpg`  | `src/content/products.ts`                                                             | Source import                                     | **UNVERIFIED** | Record origin, author, license; confirm permission to show product        |
| `src/assets/image/product/polo/1.jpg`                 | `src/content/products.ts`                                                             | Source import                                     | **UNVERIFIED** | Record origin, author, license; confirm permission to show product        |
| `src/assets/image/product/sweat_shirt/product212.jpg` | `src/content/blog.ts`, `src/content/products.ts`                                      | Source import                                     | **UNVERIFIED** | Record origin, author, license; confirm permission to show product        |
| `src/assets/image/product/sweat_shirt/product291.jpg` | `src/content/products.ts`                                                             | Source import                                     | **UNVERIFIED** | Record origin, author, license; confirm permission to show product        |
| `src/assets/image/product/sweat_shirt/product298.jpg` | `src/content/products.ts`                                                             | Source import                                     | **UNVERIFIED** | Record origin, author, license; confirm permission to show product        |
| `src/assets/image/product/t_shart/1.jpg`              | `src/content/products.ts`                                                             | Source import                                     | **UNVERIFIED** | Record origin, author, license; confirm permission to show product        |
| `src/assets/image/product/t_shart/2.jpg`              | `src/content/products.ts`                                                             | Source import                                     | **UNVERIFIED** | Record origin, author, license; confirm permission to show product        |
| `src/assets/image/product/t_shart/3.jpg`              | `src/content/products.ts`                                                             | Source import                                     | **UNVERIFIED** | Record origin, author, license; confirm permission to show product        |
| `src/assets/image/product/tank_top/product050.jpg`    | `src/content/products.ts`                                                             | Source import                                     | **UNVERIFIED** | Record origin, author, license; confirm permission to show product        |
| `src/assets/image/product/tank_top/product051.jpg`    | `src/content/products.ts`                                                             | Source import                                     | **UNVERIFIED** | Record origin, author, license; confirm permission to show product        |

### 2.2 Assets present but not referenced by app source (23)

| Asset                                                      | Size (bytes) | Repository evidence                                               | License status | Owner action                                                                                                       |
| ---------------------------------------------------------- | -----------: | ----------------------------------------------------------------- | -------------- | ------------------------------------------------------------------------------------------------------------------ |
| `src/assets/image/1.jpg`                                   |    3,492,260 | Not imported by app; audit reports reuse as testimonial portraits | **UNVERIFIED** | Remove before release or replace with licensed, released photo; record source                                      |
| `src/assets/image/caseStudy.jpg`                           |    1,934,097 | Not imported by app                                               | **UNVERIFIED** | Record source/license or remove                                                                                    |
| `src/assets/image/client/1.jpg`                            |      245,391 | Not imported; audit reports generic logo template                 | **UNVERIFIED** | Do not use as a client logo without permission; replace or remove                                                  |
| `src/assets/image/client/2.jpg`                            |      205,867 | Not imported; audit reports generic logo template                 | **UNVERIFIED** | Replace or remove                                                                                                  |
| `src/assets/image/client/3.jpg`                            |      673,434 | Not imported                                                      | **UNVERIFIED** | Record source/license or remove                                                                                    |
| `src/assets/image/client/4.jpg`                            |      137,794 | Not imported                                                      | **UNVERIFIED** | Record source/license or remove                                                                                    |
| `src/assets/image/client/5.jpg`                            |      189,922 | Not imported                                                      | **UNVERIFIED** | Record source/license or remove                                                                                    |
| `src/assets/image/client/6.jpg`                            |      879,569 | Not imported                                                      | **UNVERIFIED** | Record source/license or remove                                                                                    |
| `src/assets/image/client/7.jpg`                            |      246,221 | Not imported                                                      | **UNVERIFIED** | Record source/license or remove                                                                                    |
| `src/assets/image/client/8.jpg`                            |      230,608 | Not imported                                                      | **UNVERIFIED** | Record source/license or remove                                                                                    |
| `src/assets/image/client/9.jpg`                            |      225,046 | Not imported                                                      | **UNVERIFIED** | Record source/license or remove                                                                                    |
| `src/assets/image/team/1.jpg`                              |    2,979,142 | Not imported; audit reports stock-style portrait                  | **UNVERIFIED** | Record license/model release or remove                                                                             |
| `src/assets/image/team/2.jpg`                              |    2,806,529 | Not imported; audit reports stock-style portrait                  | **UNVERIFIED** | Record license/model release or remove                                                                             |
| `src/assets/image/team/3.jpg`                              |    2,472,435 | Not imported; audit reports stock-style portrait                  | **UNVERIFIED** | Record license/model release or remove                                                                             |
| `src/assets/image/team/4.jpg`                              |      757,616 | Not imported; audit reports stock-style portrait                  | **UNVERIFIED** | Record license/model release or remove                                                                             |
| `src/assets/image/ST&A Document/Department of textile.jpg` |      708,074 | Not imported; audit reports unrelated historical document         | **UNVERIFIED** | Never present as a company certification; remove unless public-domain status is proven and use is clearly labelled |
| `src/assets/image/ST&A Document/ERC.jpg`                   |    3,046,553 | Not imported; audit reports unrelated historical document         | **UNVERIFIED** | Same as above                                                                                                      |
| `src/assets/image/ST&A Document/Fire License.jpg`          |    1,525,557 | Not imported; audit reports unrelated historical document         | **UNVERIFIED** | Same as above                                                                                                      |
| `src/assets/image/ST&A Document/NCCI.jpg`                  |    3,401,348 | Not imported; audit reports unrelated historical document         | **UNVERIFIED** | Same as above                                                                                                      |
| `src/assets/image/product/PH-689062043095787.zip`          |      283,590 | Not imported; unknown archive contents                            | **UNVERIFIED** | Inspect archive, document contents/license, or remove; do not ship unverified archives                             |
| `public/screenshots/hero-light.png`                        |    2,877,032 | Not referenced by app; copied by `public/`                        | **UNVERIFIED** | Confirm screenshot source/ownership and that every depicted asset is licensed                                      |
| `public/screenshots/mobile-view.jpg`                       |       44,955 | Not referenced by app; copied by `public/`                        | **UNVERIFIED** | Same as above; compress/replace before packaging if retained                                                       |
| `public/screenshots/textiles-preview.jpg`                  |    8,369,290 | Mentioned in audit docs only; copied by `public/`                 | **UNVERIFIED** | Same as above; very large file, reduce or remove for marketplace packaging                                         |

> Note: `public/` files are copied to `out/` by the static export even when no component
> references them. Unreferenced `src/assets/image` files are not emitted unless imported,
> but they remain in the source distribution and require license clearance.

---

## 3. Fonts, icons, and third-party components

| Item                                  | Repository evidence                                                                                                                                        | Status                                                                                          | Required action                                                                                                                        |
| ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Rubik (`next/font/google`)            | `src/config/fonts.ts`                                                                                                                                      | **UNVERIFIED** in repo (no license file bundled)                                                | Keep the upstream font license notice; confirm OFL/Apache terms for the version used                                                   |
| Playfair Display (`next/font/google`) | `src/config/fonts.ts`                                                                                                                                      | **UNVERIFIED** in repo                                                                          | Same as above                                                                                                                          |
| Montserrat (`next/font/google`)       | `src/config/fonts.ts`                                                                                                                                      | **UNVERIFIED** in repo                                                                          | Same as above                                                                                                                          |
| `react-icons` icons                   | `react-icons` 5.7.0 in `package.json`; package metadata reports MIT                                                                                        | Package code license recorded in `node_modules`; **individual icon-set attribution UNVERIFIED** | Identify which icon sets are used (e.g. Font Awesome, Bootstrap Icons, Material, etc.) and include their required attribution/licenses |
| Direct npm dependencies               | See `package.json`; installed package metadata checked during review (e.g. Next.js MIT, React MIT, TypeScript Apache-2.0, `@emailjs/browser` BSD-3-Clause) | Package metadata only; project-level third-party notices **not bundled**                        | Generate/retain a third-party notices file for distribution if required                                                                |

### Direct dependency license metadata observed from installed packages

| Package               | Version | `license` field observed |
| --------------------- | ------- | ------------------------ |
| `next`                | 16.5.3  | MIT                      |
| `react` / `react-dom` | 19.3.1  | MIT                      |
| `react-hook-form`     | 7.94.0  | MIT                      |
| `@emailjs/browser`    | 5.0.3   | BSD-3-Clause             |
| `aos`                 | 2.3.4   | MIT                      |
| `swiper`              | 14.5.0  | MIT                      |
| `react-toastify`      | 11.2.0  | MIT                      |
| `react-icons`         | 5.7.0   | MIT                      |
| `tailwindcss`         | 4.3.5   | MIT                      |
| `daisyui`             | 5.8.3   | MIT                      |
| `eslint`              | 9.39.5  | MIT                      |
| `typescript`          | 6.0.3   | Apache-2.0               |
| `prettier`            | 3.10.3  | MIT                      |
| `serve`               | 14.2.8  | MIT                      |

These metadata fields are not a substitute for retaining full license texts and
attribution notices.

---

## 4. Owner completion checklist

Before this template is sold, distributed, or deployed as a commercial site:

- [ ] Provide the source URL, author/photographer, license name/version, and proof of
      purchase or written permission for **every** image that remains in the repository.
- [ ] Add model/property releases where identifiable people, logos, or private property
      appear.
- [ ] Replace or remove all `UNVERIFIED` assets, especially the `ST&A Document/` scans,
      generic client logos, stock team portraits, and unverified product/banner photos.
- [ ] Confirm which assets are actually authorized for use in a ThemeForest/marketplace
      template versus only for one end client's website.
- [ ] Confirm the font licenses and icon-set attribution requirements; add notices to
      the distributed package if required.
- [ ] Add a project-level `LICENSE` / third-party notices file if compatible with the
      intended commercial license (owner/business decision; not created here).
- [ ] Decide the final marketplace license terms and support policy before submission.
- [ ] Re-run the asset reference check after any asset replacement; update this register
      and [`UNUSED-ASSET-REPORT.md`](UNUSED-ASSET-REPORT.md).

**No license or ownership claim in this document should be treated as legal advice.**
