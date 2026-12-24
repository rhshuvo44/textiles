# Unused Asset Report

**Review date:** 2026-12-24
**Method:** Checked every file under `src/assets/image/` and `public/` against direct
source imports and string paths in application code under `src/` (excluding
`src/assets/` itself). Mentions in `docs/` or audit files were **not** counted as
application usage.

---

## 1. Results

| Metric                                              |                         Value |
| --------------------------------------------------- | ----------------------------: |
| Total files under `src/assets/image/` and `public/` |                            49 |
| Referenced by app source (`src/` excluding assets)  |                            26 |
| Not referenced by app source                        |                            23 |
| Total size of all asset files                       | 40,430,695 bytes (~38.56 MiB) |
| Total size of unreferenced files                    | 37,732,330 bytes (~35.98 MiB) |

- `public/` files are copied to `out/` even when no component references them.
  The three files under `public/screenshots/` therefore add about **10.8 MiB** to the
  static export.
- Unreferenced files under `src/assets/image/` are not imported by app code, so they are
  not expected in the client bundle; they remain in the source repository and still
  require license clearance before redistribution (see
  [`ASSET-LICENSE-REGISTER.md`](ASSET-LICENSE-REGISTER.md)).

---

## 2. Unreferenced files (23)

### 2.1 Unreferenced source images and archive (20)

| File                                                       | Size (bytes) | Notes                                                                                         | Recommendation                                                                                 |
| ---------------------------------------------------------- | -----------: | --------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `src/assets/image/1.jpg`                                   |    3,492,260 | Audit reports this portrait was previously reused for fictional testimonial names             | Remove or replace with licensed/released asset; do not use for testimonials without permission |
| `src/assets/image/caseStudy.jpg`                           |    1,934,097 | No app reference found                                                                        | Record license or remove                                                                       |
| `src/assets/image/client/1.jpg`                            |      245,391 | Audit reports generic logo template ("SLOGAN HERE")                                           | Do not present as client logo; remove or replace                                               |
| `src/assets/image/client/2.jpg`                            |      205,867 | Audit reports generic logo template                                                           | Remove or replace                                                                              |
| `src/assets/image/client/3.jpg`                            |      673,434 | No app reference found                                                                        | Record license or remove                                                                       |
| `src/assets/image/client/4.jpg`                            |      137,794 | No app reference found                                                                        | Record license or remove                                                                       |
| `src/assets/image/client/5.jpg`                            |      189,922 | No app reference found                                                                        | Record license or remove                                                                       |
| `src/assets/image/client/6.jpg`                            |      879,569 | No app reference found                                                                        | Record license or remove                                                                       |
| `src/assets/image/client/7.jpg`                            |      246,221 | No app reference found                                                                        | Record license or remove                                                                       |
| `src/assets/image/client/8.jpg`                            |      230,608 | No app reference found                                                                        | Record license or remove                                                                       |
| `src/assets/image/client/9.jpg`                            |      225,046 | No app reference found                                                                        | Record license or remove                                                                       |
| `src/assets/image/team/1.jpg`                              |    2,979,142 | Audit reports stock-style portrait                                                            | Record license/model release or remove                                                         |
| `src/assets/image/team/2.jpg`                              |    2,806,529 | Audit reports stock-style portrait                                                            | Record license/model release or remove                                                         |
| `src/assets/image/team/3.jpg`                              |    2,472,435 | Audit reports stock-style portrait                                                            | Record license/model release or remove                                                         |
| `src/assets/image/team/4.jpg`                              |      757,616 | Audit reports stock-style portrait                                                            | Record license/model release or remove                                                         |
| `src/assets/image/ST&A Document/Department of textile.jpg` |      708,074 | Audit reports unrelated 1945 Australian military discharge certificate, not a textile license | Never present as certification; remove unless legal status is proven and context is accurate   |
| `src/assets/image/ST&A Document/ERC.jpg`                   |    3,046,553 | Audit reports unrelated historical document (U.S. constitutional document)                    | Same as above                                                                                  |
| `src/assets/image/ST&A Document/Fire License.jpg`          |    1,525,557 | Audit reports unrelated early-20th-century Russian railway document                           | Same as above                                                                                  |
| `src/assets/image/ST&A Document/NCCI.jpg`                  |    3,401,348 | Audit reports unrelated early-20th-century Russian railway document                           | Same as above                                                                                  |
| `src/assets/image/product/PH-689062043095787.zip`          |      283,590 | Archive is not referenced by app; contents not inspected in this review                       | Inspect and document contents/license, or remove                                               |

### 2.2 Unreferenced public files (3)

| File                                      | Size (bytes) | Notes                                                                  | Recommendation                                                                   |
| ----------------------------------------- | -----------: | ---------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `public/screenshots/hero-light.png`       |    2,877,032 | Not referenced by app; two other screenshots appear only in audit docs | Confirm ownership and depicted-asset licenses; compress/convert or remove        |
| `public/screenshots/mobile-view.jpg`      |       44,955 | Not referenced by app                                                  | Confirm ownership/depicted assets; keep only if needed                           |
| `public/screenshots/textiles-preview.jpg` |    8,369,290 | Mentioned only in `docs/themeforest-audit.md`; copied to `out/`        | Very large preview file; compress or remove from marketplace package unless used |

---

## 3. Referenced assets (26, for cross-check)

- Public paths: `public/favicon.ico`, `public/og-image.jpg` (2).
- Banner images: `src/assets/image/banner/{banner,banner1,banner2,carrer,contact,investor-relations,merchandising,textile_main_image}.jpg` (8).
- Company images: `src/assets/image/companyOverView.jpg`, `src/assets/image/companyOverView1.jpg`, `src/assets/image/companyOverView2.jpg` (3).
- Capabilities image: `src/assets/image/Subscription_Monthly_M.jpg` (1).
- Product sample images (12):
  - `src/assets/image/product/cargo_pant/product394.jpg`
  - `src/assets/image/product/cargo_pant/product395.jpg`
  - `src/assets/image/product/cargo_pant/product397.jpg`
  - `src/assets/image/product/polo/1.jpg`
  - `src/assets/image/product/sweat_shirt/product212.jpg`
  - `src/assets/image/product/sweat_shirt/product291.jpg`
  - `src/assets/image/product/sweat_shirt/product298.jpg`
  - `src/assets/image/product/t_shart/1.jpg`
  - `src/assets/image/product/t_shart/2.jpg`
  - `src/assets/image/product/t_shart/3.jpg`
  - `src/assets/image/product/tank_top/product050.jpg`
  - `src/assets/image/product/tank_top/product051.jpg`

---

## 4. Recommended handling

This report is diagnostic only; no assets were deleted, moved, or renamed during
Sprint 6.1. Before marketplace submission or commercial deployment:

1. Complete [`ASSET-LICENSE-REGISTER.md`](ASSET-LICENSE-REGISTER.md) for every asset.
2. Remove misleading or unlicensed files (especially `ST&A Document/`, generic client
   logos, unverified team portraits, and the unknown `.zip`).
3. Compress or remove oversized preview screenshots so they are not shipped in the
   static export by accident.
4. If an unused asset is intentionally retained as a template sample, its license must
   still be verified and documented.
5. Re-run a source-reference scan after changes and update this report.
