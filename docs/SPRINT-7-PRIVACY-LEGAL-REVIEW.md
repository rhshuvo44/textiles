# Sprint 7 — Privacy & Legal Review

**Date:** 2026-12-24
**Page reviewed:** `/privacy-policy/` — `src/app/privacy-policy/page.tsx`
**Status:** **BLOCKED — template only. Not legally reviewed or approved; owner
confirmation required for every section and the effective date.**

> This is an engineering review of what the code says and does. It is not legal advice
> and makes no claim of legal or regulatory compliance.

---

## 1. Current page state (verified from source)

The privacy page currently:

- Displays a visible **Template notice** (`role="note"`, `aria-label="Template notice"`)
  stating the policy is a starter template that has not been reviewed for the owner's
  legal requirements.
- Shows an effective-date placeholder: `[Owner to confirm effective date]`.
- Contains **eight sections**, each followed by an `Owner confirmation required` callout:
  1. Information We Collect
  2. How We Use Information
  3. Cookies and Local Storage
  4. Third-Party Services
  5. Data Retention
  6. Security
  7. Your Rights and Choices
  8. Contact Us
- Pulls legal entity name, email, phone list, address, and office hours from
  `src/config/site.ts` (phone values are de-duplicated at render time).
- Links to `/contact/` and uses a `mailto:` link and `tel:` links.

**Publication status:** The page is currently a template with unresolved placeholders
and unconfirmed legal content. It is included in the static build and sitemap.

---

## 2. Verified data-flow inventory

| Data / processing activity | What the current code actually does                                                                                                                                                 | Evidence                                                  | Privacy review status                                                                                 |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Contact form fields        | Collects `fullName`, `email`, `phone`, optional `whatsapp`, optional `linkedin`, `subject`, `message`                                                                               | `src/components/Modules/contact/ContactForm.tsx`          | Disclosed broadly; policy mentions fields including "optional file upload" that does not exist        |
| Quote form fields          | Collects `name`, optional `company`, `email`, `phone`, optional `whatsapp`, `category`, `quantity`, `fabric`, `yarn`, `ratio`, `GSM`                                                | `src/components/Modules/merchandising/RequestAQuote.tsx`  | Disclosed broadly                                                                                     |
| File upload                | **No file input exists** in either form                                                                                                                                             | Both form components                                      | **MISMATCH:** policy §1 lists "an optional file upload"                                               |
| Form delivery              | Client-side `@emailjs/browser` `sendForm(serviceId, templateId, form, publicKey)` only when all three form-specific env vars are set; otherwise shows error toast and sends nothing | `src/config/env.ts`, both form components                 | EmailJS and configuration-dependent behavior described; actual EmailJS DPA/privacy terms not reviewed |
| Form validation errors     | React Hook Form validates required fields and email pattern client-side; no submission when invalid                                                                                 | both form components                                      | No data sent                                                                                          |
| Browser storage            | Theme preference stored in `localStorage` key `theme`; applied to `data-theme` by inline script in root layout                                                                      | `src/app/layout.tsx`, `src/components/UI/ThemeToggle.tsx` | Disclosed in §3, though exact key/retention/consent requirements not analyzed                         |
| Google Maps embed          | Contact page loads a Google Maps iframe URL from `siteConfig.contact.mapEmbedUrl`                                                                                                   | `src/config/site.ts`, contact/office components           | Disclosed as potential third-party data sharing; actual cookies/requests not measured                 |
| Analytics / advertising    | No analytics, tag manager, or advertising scripts found in `src/`, `next.config.ts`, or `package.json`                                                                              | Source grep                                               | Policy says none by default; hosting/platform additions unverified                                    |
| Server/API                 | Static export only (`output: "export"`); no API routes or database in repo                                                                                                          | `next.config.ts`                                          | Policy describes client-side EmailJS and third-party hosting                                          |
| Hosting logs               | Not stored/configured in repository; hosting provider dashboard not inspected                                                                                                       | —                                                         | **UNVERIFIED**; policy placeholder asks owner to name host/logs                                       |
| Social platforms           | Footer/UI currently links only WhatsApp (`https://wa.me/8801878655537`); policy §4 has generic "Social platforms" bullet                                                            | `src/config/social.ts`, `src/config/site.ts`              | Wording broader than current config; update or confirm intended channels                              |
| Cookies                    | No first-party cookies set by code found; Google Maps/EmailJS/host may set third-party cookies or process data                                                                      | source inspection only; runtime behavior not measured     | **UNVERIFIED** — policy itself notes embeds may set cookies                                           |

---

## 3. Code/policy mismatches and open gaps

| #   | Finding                                                                                                            | Severity                             | Required action                                                                           |
| --- | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------ | ----------------------------------------------------------------------------------------- |
| 1   | Policy lists "an optional file upload" in Information We Collect, but neither form has a file input                | High (accuracy)                      | Remove the wording or add a documented, secured upload feature before changing the policy |
| 2   | Effective date is a visible placeholder: `[Owner to confirm effective date]`                                       | High                                 | Replace with a real effective date only after legal review                                |
| 3   | All eight sections carry `Owner confirmation required` notes                                                       | High                                 | Complete owner/legal review, then remove template notices only as part of approved update |
| 4   | Legal entity name `Sarkar Textiles`, address in Dhaka, map embed in Narayanganj, and contact email are unverified  | High                                 | Reconcile identity/location/contact details across config and policy                      |
| 5   | Hosting provider is unnamed and hosting logs/tracking are unconfirmed                                              | High                                 | Identify actual production host and describe technical/log data accurately                |
| 6   | Data retention period is generic ("as long as needed") with a placeholder note                                     | High                                 | Insert the owner's actual retention periods and align with record-keeping obligations     |
| 7   | Governing privacy laws / jurisdiction-specific rights and supervisory authority are not specified                  | High                                 | Legal review for applicable jurisdictions; add required rights/authority details          |
| 8   | Contact email is a general Gmail address; no dedicated privacy contact confirmed                                   | Medium                               | Confirm privacy contact/channel and monitored inbox                                       |
| 9   | Google Maps embed and EmailJS transfer personal/technical data to third parties; no DPAs or privacy terms reviewed | High                                 | Review processor terms, disclosures, consent/transfer requirements as applicable          |
| 10  | Local storage/cookie consent requirements not assessed; no consent banner/preference manager exists                | Medium/High (jurisdiction-dependent) | Legal review whether consent banner/manager is required given Google Maps embed/storage   |
| 11  | Security section uses generic "reasonable measures" wording; safeguards not described                              | Medium                               | Describe actual safeguards (inbox access, email security, storage) accurately             |
| 12  | Policy §4 mentions "Social platforms" generically, while config only has WhatsApp                                  | Low/Medium                           | Align wording with actual active links or list all intended verified channels             |
| 13  | Consent/legal basis basis for processing inquiries and quotes not confirmed                                        | High                                 | Legal review of legal bases and purposes                                                  |
| 14  | "We do not sell personal information" claim not verified against actual business practices                         | Medium                               | Owner confirmation                                                                        |
| 15  | Privacy page itself is listed in sitemap while still a template with owner notes                                   | Medium                               | Complete review before launch; keep template notices until approved                       |

---

## 4. Section-by-section owner/legal checklist

### Section 1 — Information We Collect

- [ ] Remove "optional file upload" or implement and document uploads.
- [ ] Confirm every listed form field matches the published forms exactly.
- [ ] Confirm whether hosting logs, analytics, or tracking exist and describe them.
- [ ] Confirm whether IP/browser/device/page-view data is collected and by which parties.
- [ ] Confirm statement "Please do not send sensitive..." is appropriate.

### Section 2 — How We Use Information

- [ ] Confirm purposes match actual use of inquiries and quote data.
- [ ] Confirm applicable legal bases with legal advice.
- [ ] Confirm "We do not sell personal information" is accurate.

### Section 3 — Cookies and Local Storage

- [ ] Confirm the only first-party storage is `localStorage` key `theme`.
- [ ] Assess Google Maps embed cookies/requests and consent requirements.
- [ ] Add consent banner/preference manager if required for target jurisdictions.
- [ ] Re-review whenever analytics/embeds/marketing tools are added.

### Section 4 — Third-Party Services

- [ ] Name the actual hosting provider and confirm data-processing terms.
- [ ] Confirm EmailJS as processor and review its privacy/DPA terms.
- [ ] Confirm Google Maps usage and privacy implications.
- [ ] List actual social/other third-party services; verify no unlisted scripts/embeds.

### Section 5 — Data Retention

- [ ] Insert specific retention period(s) for inquiry/quote records.
- [ ] Align retention with legal/accounting/record-keeping obligations.
- [ ] Describe deletion/archival practice accurately.

### Section 6 — Security

- [ ] Describe actual technical/organizational safeguards.
- [ ] Confirm "reasonable measures" wording is supportable.
- [ ] Ensure security contact/reporting channel is defined (see `SUPPORT.md`).

### Section 7 — Your Rights and Choices

- [ ] Confirm applicable privacy laws/jurisdictions.
- [ ] List jurisdiction-specific rights and any required supervisory authority details.
- [ ] Confirm identity-verification process for requests.

### Section 8 — Contact Us

- [ ] Confirm legal entity name, address, email, phone, and office hours.
- [ ] Confirm whether a dedicated privacy contact is required.
- [ ] Confirm map/location consistency.

### Page-level publishing gate

- [ ] Replace `[Owner to confirm effective date]` with a real date.
- [ ] Complete every checklist item above with legal review where appropriate.
- [ ] Remove template notice/owner notes only as part of an explicit approved legal update.
- [ ] Update policy whenever tools, processors, or data flows change.

---

## 5. Other legal/owner documents status

- Support policy: **not finalised** (`docs/SUPPORT.md`; owner fields blank).
- Asset licenses: **0 verified** (`docs/SPRINT-7-ASSET-COMPLIANCE.md`,
  `docs/ASSET-LICENSE-REGISTER.md`).
- Marketplace license/redistribution terms: **not finalised**; README currently states
  the repository is not licensed for redistribution until terms are finalised.
- Third-party notices/font/icon licenses: **not bundled**.

**Sprint 7 conclusion:** Privacy/legal review is **BLOCKED**. Do not treat the current
privacy page as legally reviewed or publish it without owner confirmation and
appropriate legal advice.
