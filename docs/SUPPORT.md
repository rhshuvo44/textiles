# Support Policy

**Status:** Support policy is **not finalised**. No support email address, response-time
commitment, or marketplace support terms have been invented in this document. The site
owner must decide and record the final policy before marketplace submission or public
launch.

---

## 1. What is verified in the repository

| Item                       | Current repository value                                                                             | Source                            |
| -------------------------- | ---------------------------------------------------------------------------------------------------- | --------------------------------- |
| Site contact email         | `rhshuvo121@gmail.com`                                                                               | `src/config/site.ts`              |
| Phone / WhatsApp           | `+880 1878655537` (phone listed twice in config)                                                     | `src/config/site.ts`              |
| README author email        | `rhshuvo44@gmail.com`                                                                                | `README.md`                       |
| Author                     | Ripon Hossain Shuvo (`@rhshuvo44`, `https://ripon.vercel.app`)                                       | `src/config/site.ts`, `README.md` |
| Licensing statement        | "not licensed for redistribution" until marketplace terms are finalised                              | `README.md`                       |
| Public issue tracker       | No repository URL or issue process is documented in the files reviewed                               | —                                 |
| Security reporting channel | README says to report security issues privately to the maintainer, without naming a specific address | `README.md`                       |

### Contact-detail discrepancy (owner decision required)

`src/config/site.ts` uses `rhshuvo121@gmail.com`, while `README.md` lists the author
contact as `rhshuvo44@gmail.com`. Neither address has been designated as an official
support channel. The owner must choose the support/contact address(es) and update both
files and this policy. Do **not** assume either inbox is monitored for support requests
until the owner confirms.

---

## 2. Owner decisions required before publishing this policy

Complete these items and replace the placeholders/status above:

- [ ] Official support email address (and whether it is also the privacy contact).
- [ ] Support channel(s): email, WhatsApp, marketplace contact form, issue tracker, or
      other; list only channels the owner actively monitors.
- [ ] Expected response times and support hours (existing office hours are
      `Sat - Thu: 8:00 AM - 7:00 PM` from `siteConfig.contact.hours`; confirm whether
      those apply to support).
- [ ] Scope of support: installation, customization, hosting, EmailJS setup, content
      changes, bug fixes, or marketplace-only support.
- [ ] Support duration and any included updates for buyers of a marketplace license.
- [ ] Whether support is provided for modified/customized copies of the template.
- [ ] Policy for third-party services: EmailJS, Google Maps, hosting, domains, and
      email accounts (these are configured by the site owner and are not included).
- [ ] Security disclosure instructions and a monitored private channel.
- [ ] Final license terms and whether redistribution/resale is permitted
      (see [`ASSET-LICENSE-REGISTER.md`](ASSET-LICENSE-REGISTER.md)).
- [ ] Marketplace-specific support terms and item description, if applicable.

---

## 3. Self-service troubleshooting (available now)

Before contacting support, run the local checks with the pinned toolchain
(`Node.js 26.15.1`, `npm 12.2.3`):

```bash
npm ci
npm run lint
npm run typecheck
npm run build
npm test
```

| Problem                                                               | Where to look                                                                                                |
| --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Installation, environment, build errors, Windows PATH mismatch        | [`INSTALLATION.md`](INSTALLATION.md)                                                                         |
| Static deployment, hosting settings, post-deploy checks               | [`DEPLOYMENT.md`](DEPLOYMENT.md)                                                                             |
| Branding, colors, fonts, content, routes, forms                       | [`CUSTOMIZATION.md`](CUSTOMIZATION.md)                                                                       |
| EmailJS service/template/public key configuration and form errors     | [`EMAILJS-SETUP.md`](EMAILJS-SETUP.md)                                                                       |
| Required owner confirmations (contact details, legal, content claims) | [`CONTENT-OWNER-CHECKLIST.md`](CONTENT-OWNER-CHECKLIST.md)                                                   |
| Privacy policy template items                                         | [`PRIVACY-POLICY-OWNER-REVIEW.md`](PRIVACY-POLICY-OWNER-REVIEW.md)                                           |
| Asset license status and unused assets                                | [`ASSET-LICENSE-REGISTER.md`](ASSET-LICENSE-REGISTER.md), [`UNUSED-ASSET-REPORT.md`](UNUSED-ASSET-REPORT.md) |
| Historical audit findings and roadmap                                 | [`themeforest-audit.md`](themeforest-audit.md)                                                               |

### Common issues

- **Forms show `Email service is not configured yet.`** — configure all three
  variables for that form in `.env.local` (or the host build environment) and
  restart/rebuild.
- **`Static export directory not found`** — run `npm run build` before invoking the
  normalizer directly.
- **Normalizer reports a collision or missing expected route** — see the
  troubleshooting section of [`INSTALLATION.md`](INSTALLATION.md); the script refuses
  to overwrite and exits non-zero.
- **Windows shell reports older Node/npm** — confirm your shell resolves Node 26.15.1
  and npm 12.2.3; see [`INSTALLATION.md`](INSTALLATION.md) section 3.
- **ESLint 9 deprecation warning** — known/tracked limitation; ESLint 10 is not
  compatible with current Next.js plugin peer ranges. Do not force-install.

---

## 4. Known limitations buyers/owners should be aware of

- EmailJS credentials and dashboard configuration are not included; real email
  delivery has not been verified by the repository.
- Remote CI (GitHub Actions) and Vercel/hosting dashboard configuration are not
  verified from the local repository.
- All shipped image assets are currently `UNVERIFIED` for licensing and must be
  cleared or replaced before commercial distribution.
- Privacy policy text is a template requiring legal review and owner completion.
- Automated tests use Node's built-in test runner and a headless Chromium browser;
  they do not cover real email delivery, Safari/Firefox, visual regression, or a
  full accessibility audit. No measured coverage percentage exists.
- ESLint 10 and TypeScript 7 upgrades are blocked by upstream peer dependency ranges.

---

## 5. Final policy record (to be completed by owner)

| Field                           | Owner value |
| ------------------------------- | ----------- |
| Support email / channel         |             |
| Support hours / response target |             |
| Scope of support                |             |
| Support duration / updates      |             |
| Security reporting channel      |             |
| License / redistribution terms  |             |
| Marketplace item support terms  |             |
| Effective date                  |             |
