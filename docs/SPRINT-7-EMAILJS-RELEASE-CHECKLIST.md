# Sprint 7 — EmailJS Release Checklist

**Date:** 2026-12-24
**Scope:** Contact form (`/contact/`) and request-a-quote form (`/merchandising/`)
**Status:** **BLOCKED — production EmailJS configuration and real delivery are NOT
VERIFIED. No test email was sent in Sprint 7.**

---

## 1. Verified repository implementation (code facts)

| Area                      | Verified implementation                                                                                                                                                                          | Source                                                      |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------- |
| SDK                       | `@emailjs/browser` declared `^5.0.3`; installed package `5.0.3`                                                                                                                                  | `package.json`, installed metadata                          |
| Env vars read             | Six `NEXT_PUBLIC_EMAILJS_*` vars; all whitespace-trimmed                                                                                                                                         | `src/config/env.ts`, `.env.example`                         |
| Missing config behavior   | Each form calls `emailjs.sendForm` only if `isConfigured` is true (all three vars for that form non-empty); otherwise shows error toast `Email service is not configured yet.` and sends nothing | `src/config/env.ts`, `ContactForm.tsx`, `RequestAQuote.tsx` |
| Send call                 | `emailjs.sendForm(serviceId, templateId, form, publicKey)` using the form DOM element                                                                                                            | both form components                                        |
| Success behavior          | Resets form and shows `Message sent successfully!`                                                                                                                                               | both form components                                        |
| Failure behavior          | Logs error via `console.error(error)` and shows `Failed to send message.`                                                                                                                        | both form components                                        |
| Architecture              | Fully static export; EmailJS executes client-side in browser; no API route or server runtime                                                                                                     | `next.config.ts`                                            |
| Env files present locally | Only `.env.example`; no `.env.local` or other `.env*` files                                                                                                                                      | directory check, git status                                 |
| Form security controls    | No honeypot, CAPTCHA, or client-side rate limiting found                                                                                                                                         | source grep                                                 |

### 1.1 Exact environment variable names

```bash
# Contact form (/contact/)
NEXT_PUBLIC_EMAILJS_CONTACT_FORM_SERVICE_ID
NEXT_PUBLIC_EMAILJS_CONTACT_FORM_TEMPLATE_ID
NEXT_PUBLIC_EMAILJS_CONTACT_FORM_PUBLIC_KEY

# Request-a-quote form (/merchandising/)
NEXT_PUBLIC_EMAILJS_REQUEST_A_QUOTE_SERVICE_ID
NEXT_PUBLIC_EMAILJS_REQUEST_A_QUOTE_TEMPLATE_ID
NEXT_PUBLIC_EMAILJS_REQUEST_A_QUOTE_PUBLIC_KEY
```

`.env.example` contains all six names with empty values and matches `src/config/env.ts`.

### 1.2 Form fields submitted to EmailJS templates

**Contact form** (`src/components/Modules/contact/ContactForm.tsx`):

| Field name | Required                     | Type     |
| ---------- | ---------------------------- | -------- |
| `fullName` | Yes                          | text     |
| `email`    | Yes (pattern `/^\S+@\S+$/i`) | email    |
| `phone`    | Yes                          | tel      |
| `whatsapp` | No                           | tel      |
| `linkedin` | No                           | text     |
| `subject`  | Yes (`SelectField` required) | select   |
| `message`  | Yes                          | textarea |

**Request-a-quote form** (`src/components/Modules/merchandising/RequestAQuote.tsx`):

| Field name | Required                     | Type   |
| ---------- | ---------------------------- | ------ |
| `name`     | Yes                          | text   |
| `company`  | No                           | text   |
| `email`    | Yes (pattern `/^\S+@\S+$/i`) | email  |
| `phone`    | Yes                          | tel    |
| `whatsapp` | No                           | tel    |
| `category` | Yes (`SelectField` required) | select |
| `quantity` | Yes                          | number |
| `fabric`   | Yes (`SelectField` required) | select |
| `yarn`     | Yes (`SelectField` required) | select |
| `ratio`    | Yes                          | number |
| `GSM`      | Yes                          | number |

No file upload field exists in either form.

### 1.3 Automated test coverage actually verified

`npm test` passed 17/17 tests. The browser tests block `https://api.emailjs.com/*`
and leave EmailJS unconfigured, verifying only:

- Required-field validation errors on both empty forms.
- Invalid-email validation message `Invalid email address`.
- No success toast on invalid submissions.
- No real email is sent by the test suite.

The configured success path and real delivery are **not covered** by automated tests.

---

## 2. Owner/operator release checklist (all unchecked unless noted)

### EmailJS dashboard setup (requires owner account access — NOT PERFORMED)

- [ ] Create/confirm EmailJS account and destination email service.
- [ ] Confirm sender identity, recipient inbox, reply-to behavior, and spam settings.
- [ ] Create two templates (contact and quote) using variables matching the exact field
      names in §1.2 (including `GSM` capitalization and `subject`/`category`).
- [ ] Copy service IDs, template IDs, and public key for each form.
- [ ] Restrict the public key by allowed origin/domain (production domain and only
      explicitly desired dev origins).
- [ ] Enable EmailJS spam protection / rate protections as appropriate.
- [ ] Confirm the dashboard activity log and deliverability behavior.

### Build/deployment configuration

- [ ] Add all six `NEXT_PUBLIC_EMAILJS_*` variables to the hosting provider's build
      environment (or local `.env.local` for local build testing).
- [ ] Remember these values are inlined into client JS at build time; rebuild/redeploy
      after any change.
- [ ] Confirm no SMTP passwords, API private keys, or other server secrets are placed in
      any `NEXT_PUBLIC_*` variable or committed.
- [ ] Confirm `.env.local` is untracked/ignored (`.gitignore` ignores `.env*` except
      `.env.example`).
- [ ] If any earlier revision/deployment exposed SMTP credentials via
      `next.config.ts` `env`, rotate them and remove from hosting settings (README
      security note; exposure of any historical production credentials is unverified).

### Local verification without sending email

- [x] `npm run build` completed successfully (see
      [`SPRINT-7-DEPLOYMENT-VERIFICATION.md`](SPRINT-7-DEPLOYMENT-VERIFICATION.md)).
- [x] `npm test` passed 17/17 with EmailJS unconfigured/blocked.
- [ ] Manually confirm with no env values that a valid form submission shows
      `Email service is not configured yet.` in a local browser (not performed in
      Sprint 7; requires serving `out/` and interacting with the browser).

### Manual real-delivery verification (requires explicit approval — NOT PERFORMED)

- [ ] Obtain owner approval before sending any real test email.
- [ ] Set six values locally (`.env.local`), run `npm run build && npm start`,
      open `/contact/` and `/merchandising/`.
- [ ] Submit a clearly marked test contact inquiry and confirm:
  - [ ] success toast `Message sent successfully!` appears;
  - [ ] form resets;
  - [ ] email arrives in configured inbox (check spam);
  - [ ] EmailJS dashboard activity log shows the send;
  - [ ] template variables are all populated correctly.
- [ ] Submit a clearly marked quote request using all required fields and confirm the
      same points, including quote template variable mapping.
- [ ] Test a failure case (e.g., invalid template ID in a temporary local build) and
      confirm `Failed to send message.` appears and no false success toast.
- [ ] Confirm public key origin restriction blocks disallowed origins and allows the
      intended production origin.
- [ ] Re-test both forms on the deployed production domain after configuring the host
      build environment.

---

## 3. Delivery verification record

| Check                                                       | Result                                 | Date       | Tester    |
| ----------------------------------------------------------- | -------------------------------------- | ---------- | --------- |
| Contact form real delivery                                  | NOT VERIFIED                           | —          | —         |
| Quote form real delivery                                    | NOT VERIFIED                           | —          | —         |
| EmailJS dashboard service/template setup                    | NOT VERIFIED                           | —          | —         |
| Public key origin/domain restriction                        | NOT VERIFIED                           | —          | —         |
| Spam/rate protections                                       | NOT VERIFIED                           | —          | —         |
| Production host build env vars set                          | NOT VERIFIED                           | —          | —         |
| Failure path manual browser check                           | NOT VERIFIED                           | —          | —         |
| `Failed to send message.` / unconfigured toast manual check | NOT VERIFIED                           | —          | —         |
| Automated validation tests (unconfigured)                   | PASS (5 browser UI tests within 17/17) | 2026-12-24 | Local run |

---

## 4. Release gate

EmailJS is **NOT RELEASE-READY** because real delivery, dashboard configuration,
origin restrictions, and production build environment variables have not been verified.
Complete §2 and record evidence in §3 before marking this checklist complete.
