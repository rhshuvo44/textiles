# Privacy Policy Owner Review

**Page:** `/privacy-policy/` — `src/app/privacy-policy/page.tsx`
**Review date:** 2026-12-24
**Status:** **Template — not legally reviewed or approved.** Owner confirmation and
legal advice are required before publishing.

> This document is an engineering review checklist, not legal advice. It records what
> the code currently says and what the owner must confirm. No claim of legal
> compliance is made.

---

## 1. Current template state

The page itself contains:

- A visible **Template notice** (`aria-label="Template notice"`, lines ~64–79) stating
  that the policy is a professional starter template, has not been reviewed for legal
  requirements, and that the owner should confirm all marked areas and obtain legal
  advice.
- An **effective date placeholder**:
  `[Owner to confirm effective date]` (line ~111).
- **Eight sections**, each with an `Owner confirmation required` note:
  1. Information We Collect
  2. How We Use Information
  3. Cookies and Local Storage
  4. Third-Party Services
  5. Data Retention
  6. Security
  7. Your Rights and Choices
  8. Contact Us

### 1.1 Repository facts the policy currently describes

| Topic                         | What the code actually does                                                                                                    | Source                                                    |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------- |
| Contact form fields           | Name, email, phone, optional WhatsApp, optional LinkedIn, subject, message                                                     | `src/components/Modules/contact/ContactForm.tsx`          |
| Quote form fields             | Name, company, email, phone, optional WhatsApp, product category, quantity, fabric, yarn, ratio, GSM                           | `src/components/Modules/merchandising/RequestAQuote.tsx`  |
| Email delivery                | Client-side EmailJS when configured; otherwise error toast and no send                                                         | `src/config/env.ts`, both form components                 |
| Theme preference              | Stored in browser `localStorage` under key `theme`; applied to `data-theme`                                                    | `src/components/UI/ThemeToggle.tsx`, `src/app/layout.tsx` |
| Analytics/advertising scripts | No analytics, advertising, or tag-manager scripts were found in `src/`, `next.config.ts`, or `package.json` during this review | Source inspection                                         |
| Google Maps                   | Contact page embeds a Google Maps URL from `siteConfig.contact.mapEmbedUrl`                                                    | `src/config/site.ts`, contact components                  |
| Social links                  | Only WhatsApp is configured in `src/config/social.ts`                                                                          | `src/config/social.ts`                                    |
| Backend/API                   | Static export only; no API routes or server-side database                                                                      | `next.config.ts`                                          |

### 1.2 Code/policy mismatch found during review

- The privacy text under **Information We Collect** lists "an optional file upload"
  (line ~137), but the current contact and quote forms have **no file input**. The
  owner should either remove that wording or add a documented upload feature later.
- The contact phone array contains the same number twice; the privacy page
  deduplicates it for display, but `src/config/site.ts` should be cleaned up.
- The map embed URL carries a Narayanganj location label while the configured address
  is Dhaka; verify the actual business location and update the configuration.

---

## 2. Section-by-section owner review checklist

### Section 1 — Information We Collect (lines ~126–155)

- [ ] Confirm the final list of form fields matches the published forms exactly.
- [ ] Remove "optional file upload" unless a file upload feature is added.
- [ ] Confirm whether hosting logs, analytics, or tracking tools are enabled and
      describe them accurately.
- [ ] Confirm whether any other technical data (IP address, browser type, device,
      pages visited) is collected or processed.

### Section 2 — How We Use Information (lines ~162–197)

- [ ] Confirm the listed purposes match actual business use of inquiries and quote data.
- [ ] Confirm the applicable legal bases (e.g., consent, legitimate interests, contract
      performance) with legal advice.
- [ ] Confirm the statement "We do not sell personal information" is accurate.

### Section 3 — Cookies and Local Storage (lines ~204–225)

- [ ] Confirm the only first-party storage is the `theme` preference, or update this
      section if more is added.
- [ ] Review Google Maps embed behavior and any cookies/requests it triggers.
- [ ] Re-review after adding analytics, embeds, or marketing tools; add a consent
      banner/preference manager where required by the target jurisdiction.

### Section 4 — Third-Party Services (lines ~232–282)

- [ ] Name the actual hosting provider and confirm its data-processing terms.
- [ ] Confirm EmailJS as the email processor; review its privacy/DPA terms.
- [ ] Confirm Google Maps usage and privacy implications.
- [ ] Confirm whether any other processors or embedded media are present.

### Section 5 — Data Retention (lines ~289–305)

- [ ] Insert the specific retention period used by the business and align it with
      record-keeping/legal obligations.

### Section 6 — Security (lines ~312–328)

- [ ] Describe the actual safeguards (e.g., restricted inbox access, email account
      security, secure storage) and review them regularly.
- [ ] Confirm the "reasonable technical and organizational measures" wording is
      accurate and supportable.

### Section 7 — Your Rights and Choices (lines ~335–352)

- [ ] Confirm which privacy laws apply to the business and visitors.
- [ ] List jurisdiction-specific rights and any required supervisory authority or
      regulator details.
- [ ] Confirm the identity-verification process for data requests.

### Section 8 — Contact Us (lines ~359–425)

- [ ] Confirm legal entity name (`Sarkar Textiles` currently in `site.ts`).
- [ ] Confirm privacy contact email (`rhshuvo121@gmail.com` currently), phone
      (`+880 1878655537`), address (`13 No, New Market, Dhaka -1200, Bangladesh`), and
      office hours (`Sat - Thu: 8:00 AM - 7:00 PM`).
- [ ] Confirm whether a dedicated privacy contact is required instead of the general
      contact details.

---

## 3. Publishing gate

Before removing the template notice or publishing the policy:

- [ ] Replace `[Owner to confirm effective date]` with a real effective date.
- [ ] Complete every item in section 2 above.
- [ ] Obtain legal review appropriate to the business jurisdiction and operating
      countries.
- [ ] Reconcile the "optional file upload" wording with the actual forms.
- [ ] Update the policy whenever new tools/processors are added.
- [ ] Keep the current owner-note boxes visible until review is complete; only remove
      them as part of an explicit owner-approved legal update.

**Status until then:** `UNVERIFIED` — template only; owner/legal review pending.
