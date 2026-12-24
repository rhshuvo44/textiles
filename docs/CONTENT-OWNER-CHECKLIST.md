# Content Owner Checklist

**Purpose:** Separate facts that are verified in the repository from business/legal
information that only the site owner can confirm before publishing or selling this
template. Nothing in this document should be treated as verified company, legal, or
certification information.

---

## 1. Verified repository state (facts)

These values and behaviors are present in the current codebase and were confirmed by
reading the source on 2026-12-24:

| Area                                   | Current repository value                                                                                                                     | Source                                                                                                                       |
| -------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Site name                              | `Textiles`                                                                                                                                   | `src/config/site.ts`                                                                                                         |
| Legal name                             | `Sarkar Textiles`                                                                                                                            | `src/config/site.ts`                                                                                                         |
| Site title / description               | `Textiles & Apparel` / `Premium textile and apparel solutions for businesses and individuals.`                                               | `src/config/site.ts`                                                                                                         |
| Site URL                               | `https://textiles.vercel.app`                                                                                                                | `src/config/site.ts`                                                                                                         |
| Author metadata                        | `Ripon Hossain Shuvo`, short name `Ripon`, `@rhshuvo44`                                                                                      | `src/config/site.ts`                                                                                                         |
| Contact email                          | `rhshuvo121@gmail.com`                                                                                                                       | `src/config/site.ts`                                                                                                         |
| Phone numbers                          | `+880 1878655537` listed twice in `contact.phones` (the privacy page de-duplicates for display)                                              | `src/config/site.ts`, `src/app/privacy-policy/page.tsx`                                                                      |
| WhatsApp                               | `+880 1878655537` / `https://wa.me/8801878655537`                                                                                            | `src/config/site.ts`                                                                                                         |
| Address                                | `13 No, New Market, Dhaka -1200, Bangladesh`                                                                                                 | `src/config/site.ts`                                                                                                         |
| Office hours                           | `Sat - Thu: 8:00 AM - 7:00 PM`                                                                                                               | `src/config/site.ts`                                                                                                         |
| Map embed                              | Google Maps embed URL with a Narayanganj place label (`JGM5+VWX, Narayanganj`)                                                               | `src/config/site.ts`                                                                                                         |
| Social links shown                     | WhatsApp only (placeholder Facebook/Instagram/LinkedIn were removed earlier)                                                                 | `src/config/social.ts`                                                                                                       |
| README author contact                  | `rhshuvo44@gmail.com` and `https://ripon.vercel.app`                                                                                         | `README.md`                                                                                                                  |
| Forms                                  | Contact form (`/contact/`) and request-a-quote form (`/merchandising/`) use client-side EmailJS; no server/API routes exist                  | `src/components/Modules/contact/ContactForm.tsx`, `src/components/Modules/merchandising/RequestAQuote.tsx`, `next.config.ts` |
| Privacy page status                    | Editable template with "Owner confirmation required" notes in all 8 sections; effective date placeholder `[Owner to confirm effective date]` | `src/app/privacy-policy/page.tsx`, [`PRIVACY-POLICY-OWNER-REVIEW.md`](PRIVACY-POLICY-OWNER-REVIEW.md)                        |
| Certifications, clients, team, careers | Empty data arrays/empty states; audit states earlier placeholder/fabricated content was removed                                              | `src/content/about.tsx`, `src/content/customers.ts`, `src/content/careers.ts`, `src/app/certifications/page.tsx`             |

---

## 2. Owner information that must be confirmed or replaced

### 2.1 Business identity and contact details

- [ ] Confirm the **legal entity name** (`Sarkar Textiles` is currently configured) and
      registered business address; align it with the privacy policy.
- [ ] Confirm whether the address `13 No, New Market, Dhaka -1200, Bangladesh` is the
      current public business/factory address.
- [ ] Reconcile the map embed location (`Narayanganj` in the map URL) with the displayed
      Dhaka address; replace the embed if it does not point to the real office/factory.
- [ ] Confirm the primary contact email: `src/config/site.ts` uses
      `rhshuvo121@gmail.com`, while `README.md` lists `rhshuvo44@gmail.com`. Decide
      which address (if any) is the official public contact/support channel.
- [ ] Remove the duplicate phone entry or confirm both entries are intentional.
- [ ] Confirm phone, WhatsApp, office hours, and whether WhatsApp is the only social
      channel to display.
- [ ] Confirm the public site URL (`https://textiles.vercel.app`) and set the final
      production domain before launch; update `src/config/site.ts`, `robots.ts`,
      `sitemap.ts`, and deployment settings as needed.
- [ ] Confirm the author/branding metadata is correct for the intended marketplace
      listing and copyright notice.

### 2.2 Business content and claims

- [ ] Review homepage copy, mission/vision, values, capabilities, services, process
      descriptions, quality-control claims, sustainability claims, and merchandising
      FAQs (`src/content/**`, `src/app/**`, `src/components/Modules/**`). Confirm every
      statement is accurate for the actual business.
- [ ] Confirm all product categories, style names, fabric options, yarn options, and
      sample photos reflect real products the owner is allowed to show.
- [ ] Confirm or replace the demo blog articles and "Editorial Team" author attribution;
      review all product/gallery descriptions and correct typos or unverified claims.
- [ ] Confirm the contact-form subject options (`General Inquiry`, `Buyer Inquiry`,
      `Partnership`, `Support`, `Careers`) and quote-form fields match the business
      workflow.
- [ ] Confirm there are no unverified certificates, awards, client logos, testimonials,
      team profiles, job openings, or case studies. Current empty arrays intentionally
      show empty states; only add entries after verification and permission.
- [ ] Review all listed asset license statuses in
      [`ASSET-LICENSE-REGISTER.md`](ASSET-LICENSE-REGISTER.md) and
      [`UNUSED-ASSET-REPORT.md`](UNUSED-ASSET-REPORT.md); replace or remove assets that
      cannot be licensed.

### 2.3 Legal and privacy

- [ ] Complete every "Owner confirmation required" item in
      [`PRIVACY-POLICY-OWNER-REVIEW.md`](PRIVACY-POLICY-OWNER-REVIEW.md) with legal advice
      where appropriate.
- [ ] Replace the `[Owner to confirm effective date]` placeholder in
      `src/app/privacy-policy/page.tsx` before publishing.
- [ ] Confirm the privacy contact details, hosting provider, third-party processors, data
      retention periods, and jurisdiction-specific rights.
- [ ] Reconcile the privacy page's "optional file upload" wording with the actual forms
      (the current contact and quote forms do not include a file upload input).
- [ ] Decide the final license terms, marketplace support policy, and any terms of
      service; see [`SUPPORT.md`](SUPPORT.md) and
      [`ASSET-LICENSE-REGISTER.md`](ASSET-LICENSE-REGISTER.md).

### 2.4 Forms and email delivery

- [ ] Decide whether EmailJS is the production email provider and configure the two
      templates and keys described in [`EMAILJS-SETUP.md`](EMAILJS-SETUP.md).
- [ ] Confirm the recipient inbox, sender identity, reply-to behavior, spam protection,
      and domain restrictions in the EmailJS dashboard.
- [ ] Verify real delivery manually only after explicit approval; no real email was sent
      during Sprint 6.1.
- [ ] Set the same six `NEXT_PUBLIC_EMAILJS_*` variables in the deployment provider
      before building, and never commit `.env.local` or private secrets.

---

## 3. Sign-off record (to be completed by the owner)

| Item                                         | Decision / final value | Owner | Date |
| -------------------------------------------- | ---------------------- | ----- | ---- |
| Legal entity and address                     |                        |       |      |
| Primary contact email / support channel      |                        |       |      |
| Final production URL                         |                        |       |      |
| Phone / WhatsApp / hours                     |                        |       |      |
| Business claims reviewed                     |                        |       |      |
| Privacy policy legally reviewed              |                        |       |      |
| Asset licenses completed                     |                        |       |      |
| EmailJS configured and tested                |                        |       |      |
| Marketplace license/support policy finalized |                        |       |      |
