/**
 * Typed access to public EmailJS configuration.
 *
 * `NEXT_PUBLIC_*` variables are read with static property access so Next.js
 * can inline them into the client bundle. Missing values are reported through
 * `isConfigured` instead of non-null assertions in the forms.
 */
const trim = (value: string | undefined) => value?.trim() || undefined;

const contactForm = {
  serviceId: trim(process.env.NEXT_PUBLIC_EMAILJS_CONTACT_FORM_SERVICE_ID),
  templateId: trim(process.env.NEXT_PUBLIC_EMAILJS_CONTACT_FORM_TEMPLATE_ID),
  publicKey: trim(process.env.NEXT_PUBLIC_EMAILJS_CONTACT_FORM_PUBLIC_KEY),
};

const requestQuote = {
  serviceId: trim(process.env.NEXT_PUBLIC_EMAILJS_REQUEST_A_QUOTE_SERVICE_ID),
  templateId: trim(process.env.NEXT_PUBLIC_EMAILJS_REQUEST_A_QUOTE_TEMPLATE_ID),
  publicKey: trim(process.env.NEXT_PUBLIC_EMAILJS_REQUEST_A_QUOTE_PUBLIC_KEY),
};

export const emailJsConfig = {
  contactForm: {
    ...contactForm,
    isConfigured: Boolean(
      contactForm.serviceId && contactForm.templateId && contactForm.publicKey,
    ),
  },
  requestQuote: {
    ...requestQuote,
    isConfigured: Boolean(
      requestQuote.serviceId &&
      requestQuote.templateId &&
      requestQuote.publicKey,
    ),
  },
} as const;
