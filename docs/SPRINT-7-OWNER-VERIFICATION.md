# Sprint 7 — Owner Verification Audit

**Date:** 2026-12-24
**Repository baseline:** `main` at `377da53518fab446039ee75110667f061514e91f`
**Status:** **NEEDS OWNER INPUT — none of the business, contact, legal, support, or
license facts have been verified by the owner.**

> This document separates repository facts from information only the site owner can
> confirm. It does not invent company details, legal facts, certifications, clients,
> testimonials, or contact channels.

---

## 1. Verified repository configuration (facts only)

| Area                                                                  | Current repository value                                                                                                     | Source                                                      | Owner-confirmed?                                         |
| --------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- | -------------------------------------------------------- |
| Site name                                                             | `Textiles`                                                                                                                   | `src/config/site.ts`                                        | No                                                       |
| Legal entity name                                                     | `Sarkar Textiles`                                                                                                            | `src/config/site.ts`                                        | **No**                                                   |
| Site title                                                            | `Textiles & Apparel`                                                                                                         | `src/config/site.ts`                                        | No                                                       |
| Site description                                                      | `Premium textile and apparel solutions for businesses and individuals.`                                                      | `src/config/site.ts`                                        | No                                                       |
| Site URL                                                              | `https://textiles.vercel.app`                                                                                                | `src/config/site.ts`                                        | **No — placeholder/production domain must be confirmed** |
| Contact email                                                         | `rhshuvo121@gmail.com`                                                                                                       | `src/config/site.ts`                                        | **No**                                                   |
| Phone entries                                                         | `+880 1878655537` twice in `contact.phones`                                                                                  | `src/config/site.ts`                                        | **No — duplicate entry**                                 |
| WhatsApp                                                              | `+880 1878655537` / `https://wa.me/8801878655537`                                                                            | `src/config/site.ts`, `src/config/social.ts`                | **No**                                                   |
| Address                                                               | `13 No, New Market, Dhaka -1200, Bangladesh`                                                                                 | `src/config/site.ts`                                        | **No**                                                   |
| Office hours                                                          | `Sat - Thu: 8:00 AM - 7:00 PM`                                                                                               | `src/config/site.ts`                                        | **No**                                                   |
| Map embed                                                             | Google Maps embed URL with place label `JGM5+VWX, Narayanganj`                                                               | `src/config/site.ts`                                        | **No — location differs from address**                   |
| Social links displayed                                                | WhatsApp only                                                                                                                | `src/config/social.ts`                                      | No                                                       |
| README author contact                                                 | `rhshuvo44@gmail.com`; portfolio `https://ripon.vercel.app`                                                                  | `README.md`, `docs/index.html`                              | **No**                                                   |
| Author metadata                                                       | `Ripon Hossain Shuvo`, short name `Ripon`, `@rhshuvo44`                                                                      | `src/config/site.ts`                                        | No                                                       |
| Footer copyright                                                      | Dynamic year + `Designed By Ripon`                                                                                           | `src/components/UI/Footer.tsx`                              | **No — confirm attribution/legal wording**               |
| Privacy policy status                                                 | Editable template, all 8 sections marked "Owner confirmation required"; date placeholder `[Owner to confirm effective date]` | `src/app/privacy-policy/page.tsx`                           | **No**                                                   |
| Support policy                                                        | Not finalised; owner fields empty                                                                                            | `docs/SUPPORT.md`                                           | **No**                                                   |
| License/redistribution terms                                          | README states repository is not licensed for redistribution until terms finalised                                            | `README.md`                                                 | **No final terms**                                       |
| Certifications, clients, team, customers, case studies, jobs, culture | Intentionally empty arrays / empty states                                                                                    | `src/content/about.tsx`, `customers.ts`, `careers.ts`, etc. | N/A — nothing presented as fact                          |

---

## 2. Contact and identity discrepancies requiring owner decision

| #   | Finding                                                           | Evidence                                                                                             | Decision required                                                                            |
| --- | ----------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| 1   | Two different contact emails appear in the repository             | `src/config/site.ts`: `rhshuvo121@gmail.com`; `README.md` / `docs/index.html`: `rhshuvo44@gmail.com` | Choose official public/support/privacy contact address(es) and update all files consistently |
| 2   | Same phone number is stored twice                                 | `src/config/site.ts` `phones: ["+880 1878655537", "+880 1878655537"]`                                | Remove duplicate or provide the real second number                                           |
| 3   | Map location does not match configured address                    | Map URL label `Narayanganj`; address says `Dhaka -1200`                                              | Confirm actual office/factory location and replace the embed URL                             |
| 4   | Public site URL is a Vercel subdomain                             | `siteConfig.url` and generated sitemap/robots use `https://textiles.vercel.app`                      | Confirm final production domain and rebuild after updating config                            |
| 5   | Legal entity name is unverified                                   | `Sarkar Textiles` in `src/config/site.ts`, used in privacy policy                                    | Confirm registered/legal business name                                                       |
| 6   | README author email and portfolio differ from site contact config | `README.md` vs `src/config/site.ts`                                                                  | Confirm author attribution and contact details for the marketplace item                      |
| 7   | Support/security channels are not finalised                       | `docs/SUPPORT.md` lists no official support email or monitored private channel                       | Choose and document monitored support and security-reporting channels                        |

---

## 3. Business and marketing claims requiring owner substantiation

The audit found the following kinds of statements in live pages/content. They are
marketing copy, not verified facts. Every claim should be confirmed as accurate for the
actual business or softened/removed before marketplace submission.

| Claim / phrasing                                                                      | Example location                                                         | Status                                                                               |
| ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| "Trusted Garment Exporters Worldwide"                                                 | `src/content/home.tsx`                                                   | UNVERIFIED                                                                           |
| "Supplying premium garments and fabrics for leading brands."                          | `src/content/home.tsx`                                                   | UNVERIFIED                                                                           |
| "global markets", "international shipping", "worldwide shipping & logistic solutions" | `src/content/home.tsx`, `services.ts`                                    | UNVERIFIED                                                                           |
| "State-of-the-Art Manufacturing" / "Cutting-edge machinery"                           | `src/content/home.tsx`                                                   | UNVERIFIED                                                                           |
| "Eco-Friendly & Sustainable", "green production", "eco-conscious materials"           | `src/content/home.tsx`, `about.tsx`, `src/app/sustainability/page.tsx`   | UNVERIFIED                                                                           |
| "Fair wages, safe work environments"                                                  | `src/content/about.tsx`, `src/app/sustainability/page.tsx`               | UNVERIFIED                                                                           |
| "expert designers" / design and development service capability                        | `src/content/home.tsx`, `services.ts`                                    | UNVERIFIED                                                                           |
| "top-grade yarn", "trusted global suppliers", "advanced knitting techniques"          | `src/content/home.tsx`, `merchandising.tsx`                              | UNVERIFIED                                                                           |
| "On-Time Shipment" / "timely deliveries, every time"                                  | `src/content/merchandising.tsx`                                          | UNVERIFIED                                                                           |
| Listed yarn range, fabric range, product categories, and style options                | `src/content/products.ts`, `merchandising.tsx`, `services.ts`            | UNVERIFIED as actual offered range                                                   |
| "Only verified..." / "We do not display placeholder or unrelated documents"           | `src/app/certifications/page.tsx`, `sustainability/page.tsx`, components | Accurate description of UI behavior, but certifications themselves are not published |

### 3.1 Honest empty states confirmed

The current code does **not** publish fabricated certifications, client logos,
testimonials, team profiles, job openings, or case studies:

- `certifications = []` (`src/content/about.tsx`)
- `milestones = []`, `teamMembers = []` (`src/content/about.tsx`)
- `featuredCustomers = []`, `caseStudies = []` (`src/content/customers.ts`)
- `jobs = []`, `culture = []` (`src/content/careers.ts`)
- Blog posts have `isDemo: true` and the UI displays a "Sample content" notice
  (`src/content/blog.ts`, `src/app/blog/**`).

The unverified source files for certifications, logos, and portraits still exist in
`src/assets/image/`; see [`SPRINT-7-ASSET-COMPLIANCE.md`](SPRINT-7-ASSET-COMPLIANCE.md).

---

## 4. Content quality and demo-data findings

| Finding                                                             | Evidence                                                                                                                              | Owner action                                                                          |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Blog articles are demo content                                      | 3 posts in `src/content/blog.ts`, all `isDemo: true`, author `Editorial Team`, dates in 2026                                          | Replace with real articles or keep clearly marked demo content per marketplace rules  |
| Product copy contains repeated entries and typos                    | e.g., duplicated "Halcyon Drop-sholder T-Shirt"; "Long Pantare"; repeated sweatshirt descriptions; "T-Shart" folder naming (internal) | Proofread and replace with final copy; confirm products/photos are real and permitted |
| Contact/quote form fields and subject options are template defaults | `ContactForm.tsx`, `RequestAQuote.tsx`, `src/content/contact.ts`, `merchandising.tsx`                                                 | Confirm fields and options match actual business workflow                             |
| Office hours / response expectations                                | `siteConfig.contact.hours` displayed publicly                                                                                         | Confirm they are accurate and applicable to support                                   |
| Privacy "optional file upload" wording                              | `src/app/privacy-policy/page.tsx`                                                                                                     | Remove wording or add documented upload feature — see privacy review                  |
| No analytics/tracking found in source                               | grep for analytics/ad scripts returned only privacy policy mentions                                                                   | Confirm production hosting adds no unexpected tracking or update policy               |

---

## 5. Owner sign-off record (to be completed by owner)

| Item                                           | Final value / decision | Owner | Date |
| ---------------------------------------------- | ---------------------- | ----- | ---- |
| Legal entity name                              |                        |       |      |
| Registered/public business address             |                        |       |      |
| Map embed location                             |                        |       |      |
| Official contact email                         |                        |       |      |
| Support email / monitored channel              |                        |       |      |
| Security reporting channel                     |                        |       |      |
| Phone / WhatsApp / office hours                |                        |       |      |
| Final production domain                        |                        |       |      |
| Author attribution and copyright wording       |                        |       |      |
| Business claims review (marketing copy)        |                        |       |      |
| Products/services/yarn/fabric ranges confirmed |                        |       |      |
| Demo blog/product copy replaced or approved    |                        |       |      |
| Privacy policy legally reviewed                |                        |       |      |
| Asset licenses cleared                         |                        |       |      |
| License / redistribution / support terms       |                        |       |      |

**Sprint 7 conclusion:** Owner verification is **NOT COMPLETE**. The final
marketplace/legal readiness decision cannot be made until the items above are resolved.

---

## 6. Evidence commands actually run

```bash
grep -RInE '[0-9]+\+? (years|workers|machines|lines|countries|clients|buyers|employees|sq|tons)|ISO|OEKO|GOTS|WRAP|BSCI|SEDEX|certif|award|trusted by|worldwide|leading|premium|100%|24/7|guarantee|free|fastest|best|No\. ?1|global' \
  src/content src/app src/components/Modules --include='*.ts' --include='*.tsx'

cat src/config/site.ts src/config/social.ts src/config/navigation.ts
cat src/content/home.tsx src/content/about.tsx src/content/services.ts src/content/products.ts
cat src/content/blog.ts src/content/careers.ts src/content/customers.ts src/content/contact.ts src/content/merchandising.tsx
cat src/components/UI/Footer.tsx
```

Outputs confirmed the values, discrepancies, empty arrays, and claim locations listed
above.
