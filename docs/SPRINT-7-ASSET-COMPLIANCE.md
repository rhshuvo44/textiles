# Sprint 7 — Asset Compliance Audit

**Date:** 2026-12-24
**Repository baseline:** `main` at `377da53518fab446039ee75110667f061514e91f`
**Toolchain:** Node.js `v26.15.1`, npm `12.2.3`
**Status:** **BLOCKED — 0 of 49 visual/public assets have verified license or ownership evidence.**

> This is an engineering compliance audit, not legal advice. A file existing in the
> repository or being referenced by source code proves only where it is used; it does
> **not** prove a license, ownership, model release, or permission to redistribute.
> No assets were deleted, moved, renamed, or relicensed in Sprint 7.

---

## 1. Scope and method

Read-only checks were performed against the current working tree:

1. Enumerated all files under `src/assets/image/` and `public/` with `find`.
2. Scanned application source (`src/`, excluding `src/assets/`) for direct imports and
   string paths to each asset.
3. Checked tracked files for any project-level `LICENSE`, `COPYING`, or `NOTICE`.
4. Inspected installed direct dependency metadata (`package.json` `license` fields) for
   third-party components.
5. Listed and integrity-tested `src/assets/image/product/PH-689062043095787.zip`.
6. Cross-checked findings against the existing
   [`ASSET-LICENSE-REGISTER.md`](ASSET-LICENSE-REGISTER.md) and
   [`UNUSED-ASSET-REPORT.md`](UNUSED-ASSET-REPORT.md).

No network requests were made and no dependency was installed or upgraded.

---

## 2. Summary of verified repository evidence

| Check                                                             | Result                                         |      Status |
| ----------------------------------------------------------------- | ---------------------------------------------- | ----------: |
| Total visual/public files under `src/assets/image/` and `public/` | 49 (44 source images/archive + 5 public files) |    Observed |
| Total bytes of all 49 files                                       | 40,430,695                                     |    Observed |
| Referenced by application source                                  | 26                                             |    Observed |
| Not referenced by application source                              | 23                                             |    Observed |
| Bytes of unreferenced files                                       | 37,732,330                                     |    Observed |
| Project-level `LICENSE`, `COPYING`, or `NOTICE` file              | Not found                                      |         Gap |
| Recorded source URL / author / purchase proof for any image       | None found                                     |         Gap |
| Verified image licenses or model/property releases                | 0                                              | **BLOCKED** |
| Font license notices bundled in repository                        | None found                                     |         Gap |
| Individual `react-icons` icon-set attribution documented          | None found                                     |         Gap |

The 49 files have not changed since the prior audit: the total count, referenced
count, unreferenced count, and exact byte totals recomputed to the same values.

---

## 3. Asset groups and compliance status

All entries in every group are **UNVERIFIED**. See
[`ASSET-LICENSE-REGISTER.md`](ASSET-LICENSE-REGISTER.md) for the per-file register.

### 3.1 Referenced assets (26 files)

| Group                   |  Count | Examples / files                                                                                                                                 | License status | Owner action                                                                                           |
| ----------------------- | -----: | ------------------------------------------------------------------------------------------------------------------------------------------------ | -------------- | ------------------------------------------------------------------------------------------------------ |
| Public root files       |      2 | `public/favicon.ico`, `public/og-image.jpg`                                                                                                      | UNVERIFIED     | Record origin/author/license; confirm trademark rights for favicon/mark and photo release for OG image |
| Banner images           |      8 | `banner.jpg`, `banner1.jpg`, `banner2.jpg`, `carrer.jpg`, `contact.jpg`, `investor-relations.jpg`, `merchandising.jpg`, `textile_main_image.jpg` | UNVERIFIED     | Document source/license or replace                                                                     |
| Company overview images |      3 | `companyOverView.jpg`, `companyOverView1.jpg`, `companyOverView2.jpg`                                                                            | UNVERIFIED     | Prove ownership/license; confirm they depict the actual business if presented as such                  |
| Capabilities image      |      1 | `Subscription_Monthly_M.jpg`                                                                                                                     | UNVERIFIED     | Document source/license or replace                                                                     |
| Product sample images   |     12 | cargo pant (3), polo (1), sweat shirt (3), t-shirt/tank top (5)                                                                                  | UNVERIFIED     | Document product-photo rights; confirm permission to depict products                                   |
| **Total**               | **26** |                                                                                                                                                  | **0 verified** |                                                                                                        |

### 3.2 Unreferenced assets (23 files)

| Group                                     |  Count |          Bytes | Key finding                                                                                                                                                                      | Owner action                                                                                                      |
| ----------------------------------------- | -----: | -------------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `ST&A Document/` scans                    |      4 |      8,681,532 | Historical audit reports these are unrelated historical documents (e.g., military discharge, constitutional, railway documents), **not** company certifications or fire licenses | Remove from source distribution unless public-domain status is proven and never present as company certifications |
| Generic client logos (`client/1..9.jpg`)  |      9 |      2,879,306 | Historical audit reports placeholder logo templates ("SLOGAN HERE"), not licensed client brands                                                                                  | Remove or replace with written client permission; never display as client logos                                   |
| Team portraits (`team/1..4.jpg`)          |      4 |      9,015,722 | Historical audit reports stock-style portraits of real people with no releases on file                                                                                           | Remove unless license and model releases are documented                                                           |
| Testimonial portrait (`1.jpg`)            |      1 |      3,492,260 | Unreferenced; historical audit reports reuse for fabricated testimonial identities                                                                                               | Remove from source distribution                                                                                   |
| `caseStudy.jpg`                           |      1 |      1,934,097 | Unreferenced                                                                                                                                                                     | Document license or remove                                                                                        |
| `product/PH-689062043095787.zip`          |      1 |        283,590 | Unreferenced archive (see §4)                                                                                                                                                    | Document contents/provenance/license or remove                                                                    |
| `public/screenshots/hero-light.png`       |      1 |      2,877,032 | Unreferenced, copied into `out/` by `public/`                                                                                                                                    | Confirm screenshot ownership and licenses of every depicted asset; optimize or remove                             |
| `public/screenshots/mobile-view.jpg`      |      1 |         44,955 | Unreferenced, copied into `out/`                                                                                                                                                 | Same as above                                                                                                     |
| `public/screenshots/textiles-preview.jpg` |      1 |      8,369,290 | Unreferenced, copied into `out/`; 8.37 MB                                                                                                                                        | Same as above; compress or remove before packaging                                                                |
| **Total**                                 | **23** | **37,732,330** |                                                                                                                                                                                  |                                                                                                                   |

`public/` files are copied verbatim into `out/` even when no component references
them. The build output therefore currently includes the three screenshot files
(11,291,277 bytes combined) and the unverified `favicon.ico` / `og-image.jpg`.

### 3.3 ZIP archive inspection

`src/assets/image/product/PH-689062043095787.zip` was listed and tested read-only:

- Contains 7 `JPEG` files, dated 2025-08-04:
  `companyOverView.jpg`, `1 (30).jpg`, `companyOverView1.jpg`,
  `companyOverView2.jpg`, `Subscription_Monthly_M.jpg`, `textile_main_image.jpg`,
  `weDoIt.jpg`.
- Uncompressed total: 578,160 bytes; archive size: 283,590 bytes.
- Integrity test: `No errors detected in compressed data`.
- **Provenance or license evidence:** none found. Several names resemble images already
  in `src/assets/image/`.

**Decision:** keep out of the distribution package unless the owner supplies provenance
and license evidence, or remove it.

---

## 4. Fonts, icons, and third-party components

| Item                | Repository/install evidence                                                                                                                                   | Status                                                     | Required action                                                                                                        |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Rubik               | Loaded via `next/font/google` in `src/config/fonts.ts`                                                                                                        | UNVERIFIED in repo                                         | Bundle or reference the upstream license notice in the distributed package and confirm terms for the font version used |
| Playfair Display    | `next/font/google` in `src/config/fonts.ts`                                                                                                                   | UNVERIFIED in repo                                         | Same as above                                                                                                          |
| Montserrat          | `next/font/google` in `src/config/fonts.ts`                                                                                                                   | UNVERIFIED in repo                                         | Same as above                                                                                                          |
| `react-icons`       | `package.json` `^5.7.0`, installed `5.7.0`, package metadata `MIT`                                                                                            | Package metadata only; individual icon sets not documented | Identify each icon set used and retain required attribution/license notices                                            |
| Direct npm packages | Installed `package.json` `license` fields were read during this review (e.g., Next.js MIT, React MIT, `@emailjs/browser` BSD-3-Clause, TypeScript Apache-2.0) | Metadata only                                              | Produce and ship a third-party notices file listing full license texts and attributions                                |

No project-level third-party notices file exists. A package's `license` metadata field
is useful evidence of its declared license, but it is not a substitute for shipping
the required license text and notices with a commercial distribution.

---

## 5. Compliance gaps and required owner actions

| Priority | Gap                                                                                         | Required owner action                                                                                                           | Status |
| -------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | ------ |
| P0       | No recorded license/ownership evidence for any of the 49 files                              | Provide source URL, author/photographer, license name/version, and purchase or written-permission proof for every file retained | OPEN   |
| P0       | Misleading/unrelated `ST&A Document/` scans in the source tree                              | Remove or prove public-domain status; never represent as company certifications                                                 | OPEN   |
| P0       | Generic placeholder client logos and unlicensed team/portrait photos present in source tree | Remove or replace with documented licensed and released assets                                                                  | OPEN   |
| P0       | Unverified archive ZIP still in source tree                                                 | Inspect provenance; remove or document license; do not ship in marketplace bundle                                               | OPEN   |
| P1       | Unreferenced public screenshots copied into `out/` (11.3 MB)                                | Confirm depiction rights and owned/licensed status; optimize or remove before packaging                                         | OPEN   |
| P1       | No project `LICENSE`, third-party notices, or font/icon attributions                        | Owner/business decision on final license terms; create notices file compatible with the distribution                            | OPEN   |
| P1       | Final marketplace resale/redistribution rights not decided                                  | Decide whether assets/template may be redistributed under the ThemeForest license and record terms                              | OPEN   |
| P2       | Unreferenced images still in source tree                                                    | Once licenses are cleared or files removed, rerun the source-reference and byte-count checks and update both asset reports      | OPEN   |

---

## 6. Verification evidence (commands actually run)

```bash
# Enumerate files and bytes
find src/assets/image public -type f -printf '%s\n' | awk '{n++; s+=$1} END {print "files=" n, "bytes=" s}'
# -> files=49 bytes=40430695

# Check for tracked project license/notice files
git ls-files | grep -Ei '(^|/)(licen[cs]e|copying|notice)(\.|$)' || echo 'none'
# -> none

# Archive listing and integrity test
unzip -l 'src/assets/image/product/PH-689062043095787.zip'
unzip -t 'src/assets/image/product/PH-689062043095787.zip' | tail -3
# -> 7 files, 578160 bytes uncompressed; "No errors detected in compressed data"

# Inspect installed direct dependency license metadata
node -e '...read node_modules/<pkg>/package.json license...'
# -> @emailjs/browser BSD-3-Clause; next/react/etc. MIT; typescript Apache-2.0
```

**Sprint 7 conclusion:** Asset compliance is **NOT CLEARED**. The repository remains
blocked for commercial distribution until every retained asset has documented rights
and the misleading or unverified files are removed or replaced.
