# EmailJS Setup

**Scope:** Contact form (`/contact/`) and request-a-quote form (`/merchandising/`).
**Review date:** 2026-12-24
**Remote status:** EmailJS dashboard settings and real email delivery are **NOT VERIFIED**
from this repository/session. No real email was sent during Sprint 6.1.

---

## 1. What the code verifies

| Area                    | Implementation in repository                                                                                                                                                                |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SDK                     | `@emailjs/browser` `5.0.3`                                                                                                                                                                  |
| Config reader           | `src/config/env.ts`                                                                                                                                                                         |
| Env variable names      | Six `NEXT_PUBLIC_EMAILJS_*` variables listed below; `.env.example` matches exactly                                                                                                          |
| Missing config behavior | `isConfigured` is `false` when any of the three values for a form is empty/missing; submitting that form shows error toast `Email service is not configured yet.` and does not call EmailJS |
| Send call               | `emailjs.sendForm(serviceId, templateId, form, publicKey)` with the actual form DOM element                                                                                                 |
| Success behavior        | Contact: resets form and shows `Message sent successfully!`; Quote: resets form and shows `Message sent successfully!`                                                                      |
| Failure behavior        | Logs the error to console and shows `Failed to send message.`                                                                                                                               |
| Static export           | The app has no server/API routes; EmailJS runs entirely in the browser                                                                                                                      |

### 1.1 Exact environment variables

From `src/config/env.ts` and `.env.example`:

```bash
# Contact form (/contact)
NEXT_PUBLIC_EMAILJS_CONTACT_FORM_SERVICE_ID=
NEXT_PUBLIC_EMAILJS_CONTACT_FORM_TEMPLATE_ID=
NEXT_PUBLIC_EMAILJS_CONTACT_FORM_PUBLIC_KEY=

# Request-a-quote form (/merchandising)
NEXT_PUBLIC_EMAILJS_REQUEST_A_QUOTE_SERVICE_ID=
NEXT_PUBLIC_EMAILJS_REQUEST_A_QUOTE_TEMPLATE_ID=
NEXT_PUBLIC_EMAILJS_REQUEST_A_QUOTE_PUBLIC_KEY=
```

All six values are bundled into client-side JavaScript when present. `NEXT_PUBLIC_*`
values are **not secrets**; EmailJS public keys are designed to be public, and access
must be controlled with EmailJS domain/origin restrictions and template settings.
**Never** put SMTP passwords, API private keys, or other server secrets in any
`NEXT_PUBLIC_*` variable or commit them to the repository.

### 1.2 Form field names available to EmailJS templates

Because the code calls `emailjs.sendForm(...)`, EmailJS receives the form's named
fields. Confirm your templates reference the exact field names you want to receive.

**Contact form** (`ContactForm.tsx`):

| Field `name` | Required                                                                                         | Input type                                        |
| ------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------- |
| `fullName`   | Yes                                                                                              | text                                              |
| `email`      | Yes (pattern `/^\S+@\S+$/i`)                                                                     | email                                             |
| `phone`      | Yes                                                                                              | tel                                               |
| `whatsapp`   | No                                                                                               | tel                                               |
| `linkedin`   | No                                                                                               | text                                              |
| `subject`    | Yes (`SelectField` always applies required validation; error `-- Select Subject -- is required`) | select (`subjects` from `src/content/contact.ts`) |
| `message`    | Yes                                                                                              | textarea                                          |

**Request-a-quote form** (`RequestAQuote.tsx`):

| Field `name` | Required                                | Input type         |
| ------------ | --------------------------------------- | ------------------ |
| `name`       | Yes                                     | text               |
| `company`    | No                                      | text               |
| `email`      | Yes (pattern `/^\S+@\S+$/i`)            | email              |
| `phone`      | Yes                                     | tel                |
| `whatsapp`   | No                                      | tel                |
| `category`   | Yes (`SelectField` required validation) | select (`styles`)  |
| `quantity`   | Yes                                     | number             |
| `fabric`     | Yes (`SelectField` required validation) | select (`fabrics`) |
| `yarn`       | Yes (`SelectField` required validation) | select (`yarns`)   |
| `ratio`      | Yes                                     | number             |
| `GSM`        | Yes                                     | number             |

> Note: `SelectField` applies required validation to every select field in
> `src/components/form/SelectField.tsx`; the browser regression tests confirm the
> required errors appear for the empty contact and quote forms.

---

## 2. Owner setup steps (requires EmailJS account access)

These steps require credentials/dashboard access not available in this repository and
were **not performed** during verification.

1. Sign in or create an account at <https://dashboard.emailjs.com>.
2. Under **Email Services**, add/connect the destination email service and confirm its
   sender/reply-to configuration. Verify the service status in the dashboard.
3. Create **two email templates** (one for contact, one for quote). Use variable names
   matching the form field names above (e.g. `{{fullName}}`, `{{email}}`, `{{message}}`).
   Ensure the template includes a subject and that your recipient/reply-to behavior is
   what you intend.
4. Copy, for each form:
   - **Service ID**
   - **Template ID**
   - **Public Key** (Account → General/API keys in EmailJS)
5. Create `.env.local` locally from `.env.example` and fill all six variables:

   ```bash
   cp .env.example .env.local
   # edit .env.local and enter the IDs/public key for both forms
   ```

   On Windows `cmd`, use `copy .env.example .env.local`; in PowerShell use
   `Copy-Item .env.example .env.local`.

6. In the EmailJS dashboard, restrict the public key to allowed origins/domains
   (for example your production domain and, if desired, `http://localhost:3000`) and
   enable appropriate spam/rate protections. **Dashboard configuration is NOT VERIFIED**
   here.
7. Restart the dev server (`npm run dev`) after changing `.env.local`; for a static
   production build, set the same six variables in the hosting provider's build
   environment and rebuild/redeploy — `NEXT_PUBLIC_*` values are inlined at build time.
8. Run a real delivery test **only after explicit approval** (see section 4).

---

## 3. Local verification without sending email

The automated browser regression tests block `https://api.emailjs.com/*` and leave
EmailJS unconfigured, so they verify validation and error paths only:

```bash
npm run build
npm test
```

The tests confirm:

- Empty required fields show validation errors for both forms.
- Invalid email addresses show `Invalid email address`.
- Invalid submissions do not show a success toast.
- No real email is sent by the test suite.

With no EmailJS env values, a valid form submission should show the error toast
`Email service is not configured yet.` This can be checked manually in the browser
with a local build/dev server.

---

## 4. Manual real-delivery verification (owner action; NOT VERIFIED)

Only perform this after the owner has created EmailJS credentials and explicitly
approved sending a real test email.

1. Set the six values in `.env.local` (and later in the deployment provider).
2. Run `npm run build && npm start` (or `npm run dev`) and open
   `http://localhost:3000/contact/` and `/merchandising/`.
3. Submit a clearly marked test inquiry through the contact form. Confirm:
   - success toast `Message sent successfully!` appears,
   - the form resets,
   - the email arrives in the configured inbox (check spam),
   - the EmailJS dashboard activity log shows the send.
4. Repeat for the request-a-quote form using all required fields, checking the
   quote template variables and recipient.
5. Test a failure case (for example temporarily incorrect template ID in a local
   build) and confirm `Failed to send message.` appears instead of a false success.
6. Confirm that no real credentials are committed (`git status`, `git diff`) and that
   the public key is origin-restricted in the EmailJS dashboard.
7. In production, repeat with a test submission after deploy and confirm the domain
   restriction allows the production origin while blocking unknown origins.

**Record the result here after verification:**

| Check                                       | Result       | Date | Tester |
| ------------------------------------------- | ------------ | ---- | ------ |
| Contact form real delivery                  | NOT VERIFIED |      |        |
| Quote form real delivery                    | NOT VERIFIED |      |        |
| EmailJS origin restriction/spam settings    | NOT VERIFIED |      |        |
| Production environment variables configured | NOT VERIFIED |      |        |

---

## 5. Troubleshooting

- **`Email service is not configured yet.`** — one or more of the three variables for
  that form is missing/empty; check `.env.local` (or provider build env) and restart
  the dev server/rebuild.
- **Works locally but not in production** — variables must be set in the hosting
  provider's build environment before build; a rebuild is required after changing them.
- **`Failed to send message.`** — check browser console for the EmailJS error, verify
  service/template/public key, domain allow-list, and dashboard service status.
- **Template receives empty values** — confirm template variable names match the form
  field names in section 1.2 exactly (including `GSM` capitalization for the quote
  form).
- **Do not place SMTP credentials in env files or client code.** Any real SMTP
  credentials from earlier repository revisions should be treated as compromised and
  rotated; the current static export uses EmailJS only.
