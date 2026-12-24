# Sprint 7 — Legal & Owner Checklist

**Date:** 2026-12-24
**Repository baseline:** `main` at `377da53518fab446039ee75110667f061514e91f`
**Status:** **NEEDS OWNER INPUT / LEGAL REVIEW — no items signed off.**

> This is an engineering checklist to organise owner decisions and legal review. It is
> not legal advice and does not determine which laws apply. Do not publish or submit to
> ThemeForest until the owner has completed and signed off the applicable items.

---

## 1. Business identity and public contact facts

- [ ] Confirm legal entity name (`Sarkar Textiles` is currently configured in
      `src/config/site.ts`).
- [ ] Confirm public business/factory address. Currently configured:
      `13 No, New Market, Dhaka -1200, Bangladesh`.
- [ ] Confirm the Google Maps embed actually points to the real address; current embed
      label says `Narayanganj`.
- [ ] Choose the official public contact email:
      `src/config/site.ts` uses `rhshuvo121@gmail.com`; `README.md` and
      `docs/index.html` list `rhshuvo44@gmail.com`. Update all files consistently.
- [ ] Confirm phone number(s); `+880 1878655537` is currently duplicated in
      `contact.phones`.
- [ ] Confirm WhatsApp number and whether WhatsApp is the only public social channel.
- [ ] Confirm office hours (`Sat - Thu: 8:00 AM - 7:00 PM` currently).
- [ ] Confirm final production domain and update `siteConfig.url` (currently
      `https://textiles.vercel.app`), sitemap, robots, and canonical metadata.
- [ ] Confirm author attribution, copyright wording, and `Designed By Ripon` footer text
      for the intended marketplace listing.
- [ ] Confirm monitored support channel and private security-reporting channel.

## 2. Privacy policy and data protection

- [ ] Replace the effective-date placeholder
      `[Owner to confirm effective date]` in `src/app/privacy-policy/page.tsx`.
- [ ] Complete all eight "Owner confirmation required" sections in
      [`PRIVACY-POLICY-OWNER-REVIEW.md`](PRIVACY-POLICY-OWNER-REVIEW.md) and
      [`SPRINT-7-PRIVACY-LEGAL-REVIEW.md`](SPRINT-7-PRIVACY-LEGAL-REVIEW.md).
- [ ] Remove the false/mismatched "optional file upload" wording (no upload field exists).
- [ ] Identify the real hosting provider and describe hosting logs/technical data.
- [ ] Review EmailJS and Google Maps as third-party data recipients/processors, including
      their terms and privacy implications.
- [ ] Confirm whether any analytics/advertising/tracking tools are present in production;
      if added later, update the policy and consent approach.
- [ ] Determine applicable privacy laws/jurisdictions with legal advice.
- [ ] Decide whether a cookie/consent banner or preference manager is required.
- [ ] Set concrete data retention periods; remove placeholder notes only after legal
      approval.
- [ ] Confirm privacy contact email, address, phone, and rights-request process.
- [ ] Obtain legal review appropriate to the business jurisdiction before publishing.

## 3. Asset ownership, licenses, and notices

- [ ] Obtain source URL, author, license name/version, and proof of purchase/permission
      for all 49 image/public files, or remove/replace them. See
      [`SPRINT-7-ASSET-COMPLIANCE.md`](SPRINT-7-ASSET-COMPLIANCE.md).
- [ ] Remove `src/assets/image/ST&A Document/*` unless legally proven and accurately
      labelled; never present as company certifications.
- [ ] Remove or replace generic client logos, unlicensed team portraits, unreferenced
      testimonial portrait, case-study image, and unknown ZIP archive.
- [ ] Confirm ownership and depicted-asset rights for `public/screenshots/*`; optimize
      or remove before packaging.
- [ ] Confirm the favicon/logo and `og-image.jpg` rights and trademark permissions.
- [ ] Retain/verify font licenses for Rubik, Playfair Display, and Montserrat.
- [ ] Determine attribution requirements for the `react-icons` icon sets used and retain
      them.
- [ ] Create a project `LICENSE` file and third-party notices/attribution file compatible
      with the final distribution and marketplace terms.
- [ ] Decide whether template buyers may reuse/resell the images/assets or must replace
      them; update asset documentation accordingly.

## 4. Marketing and business claims

- [ ] Review and substantiate or soften unverified claims in `src/content/**` and
      `src/app/**`: worldwide exporters, leading brands, state-of-the-art machinery,
      eco-friendly/sustainable operations, fair wages/safe workplaces, expert designers,
      trusted global yarn suppliers, on-time delivery guarantees, etc.
- [ ] Confirm actual product categories, styles, fabric options, and yarn ranges listed
      on the site.
- [ ] Replace or approve the three demo blog posts and "Editorial Team" author label.
- [ ] Proofread and replace repeated/typo product copy.
- [ ] Confirm contact/quote form fields and subject options match the real workflow.
- [ ] Confirm certifications/clients/customers/team/careers remain empty until verified
      entries and permissions exist.

## 5. Forms, EmailJS, and data handling

- [ ] Decide that EmailJS is the production form delivery provider (or replace it).
- [ ] Create/confirm EmailJS service, two templates, public key, recipient inbox,
      sender/reply-to, spam protection, and origin/domain restrictions. See
      [`SPRINT-7-EMAILJS-RELEASE-CHECKLIST.md`](SPRINT-7-EMAILJS-RELEASE-CHECKLIST.md).
- [ ] Set all six `NEXT_PUBLIC_EMAILJS_*` variables in the hosting build environment
      before building; do not commit `.env.local`.
- [ ] Perform manual real-delivery tests for both forms only after explicit approval.
- [ ] Confirm no SMTP credentials or other secrets were ever committed or deployed from
      earlier revisions; rotate them if an older deployment exposed them (README notes
      earlier revisions forwarded SMTP env vars through `next.config.ts`).

## 6. Marketplace license, support, and terms

- [ ] Decide final license terms and whether redistribution/resale is permitted.
- [ ] Finalise [`SUPPORT.md`](SUPPORT.md): official support channel, hours/response
      target, scope, duration, third-party services exclusion, security disclosure.
- [ ] Write marketplace item description, requirements, changelog, and support terms
      without inventing facts.
- [ ] Confirm ThemeForest/Envato-specific license and asset declarations match actual
      ownership and license rights of all assets and dependencies.
- [ ] Determine whether terms of service, refund policy, or other legal documents are
      required for the owner's business (legal advice).

## 7. Engineering release hygiene

- [ ] Re-run `npm run lint`, `npm run typecheck`, `npm run build`, `npm test` after any
      change.
- [ ] Resolve `npm run format:check` failure (77 files reported in Sprint 7).
- [ ] Verify remote GitHub Actions run and production deployment (not performed here).
- [ ] Verify production privacy page, forms, 404, redirects/trailing slashes, and
      metadata on the final domain.
- [ ] Add the marketplace packaging/build-from-clean-clone verification described in the
      historical audit roadmap if required for submission.

---

## 8. Owner/legal sign-off record

| Item                                     | Decision / final value | Owner / reviewer | Date |
| ---------------------------------------- | ---------------------- | ---------------- | ---- |
| Legal entity and address                 |                        |                  |      |
| Official contact email                   |                        |                  |      |
| Support / security channel               |                        |                  |      |
| Map location corrected                   |                        |                  |      |
| Final production domain                  |                        |                  |      |
| Author/copyright wording                 |                        |                  |      |
| Business claims reviewed                 |                        |                  |      |
| Demo content replaced/approved           |                        |                  |      |
| Privacy policy legally reviewed          |                        |                  |      |
| Effective date set                       |                        |                  |      |
| Cookie/consent approach decided          |                        |                  |      |
| Asset licenses cleared                   |                        |                  |      |
| Font/icon/third-party notices added      |                        |                  |      |
| Project LICENSE chosen                   |                        |                  |      |
| Support policy finalised                 |                        |                  |      |
| Marketplace license terms finalised      |                        |                  |      |
| EmailJS production configured and tested |                        |                  |      |

**Sprint 7 conclusion:** No legal or owner sign-off has been recorded. The repository
remains **BLOCKED** for ThemeForest submission and commercial distribution pending
these items.
