import ContentSection from "@/components/UI/ContentSection";
import PageHeader from "@/components/UI/PageHeader";
import { siteConfig } from "@/config/site";
import { createMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";

export const metadata: Metadata = createMetadata({
  title: "Privacy Policy",
  description:
    "An editable privacy policy template describing how information submitted through this website is handled. Owner review and legal confirmation are required before publishing.",
  path: "/privacy-policy/",
});

const ownerNoteClassName =
  "mt-4 rounded-xl border border-warning bg-base-200/70 p-4 font-rubik text-sm leading-relaxed text-base-content/80";

const policySections = [
  { id: "information-we-collect", label: "Information we collect" },
  { id: "how-we-use-information", label: "How we use information" },
  { id: "cookies", label: "Cookies and local storage" },
  { id: "third-parties", label: "Third-party services" },
  { id: "retention", label: "Data retention" },
  { id: "security", label: "Security" },
  { id: "your-rights", label: "Your rights and choices" },
  { id: "contact", label: "Contact us" },
];

function OwnerNote({ children }: { children: ReactNode }) {
  return (
    <div className={ownerNoteClassName}>
      <p className="font-montserrat text-xs font-semibold uppercase tracking-wider text-warning">
        Owner confirmation required
      </p>
      <div className="mt-1.5">{children}</div>
    </div>
  );
}

const sectionHeadingClassName =
  "font-playfair text-2xl font-bold text-base-content";
const sectionBodyClassName =
  "mt-3 font-rubik text-base leading-relaxed text-base-content/80";
const sectionListClassName =
  "mt-3 list-disc space-y-2 pl-5 font-rubik text-base leading-relaxed text-base-content/80";

export default function PrivacyPolicyPage() {
  const uniquePhones = [...new Set(siteConfig.contact.phones)];

  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        description="An editable template describing how information submitted through this website is handled. Owner review and legal confirmation are required before publishing."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
        ]}
      />

      <ContentSection>
        <div
          role="note"
          aria-label="Template notice"
          className="rounded-2xl border border-warning bg-base-100 p-5"
        >
          <span className="inline-block rounded-full border border-warning px-2.5 py-0.5 font-montserrat text-xs font-semibold uppercase tracking-wider text-warning">
            Template notice
          </span>
          <p className="mt-3 font-rubik text-sm leading-relaxed text-base-content/80">
            This privacy policy is a professional starter template. It has not
            been reviewed for your specific legal requirements. Before
            publishing, the site owner should confirm every area marked
            &ldquo;Owner confirmation required&rdquo; and obtain legal advice
            where appropriate.
          </p>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[240px_minmax(0,1fr)]">
          <nav
            aria-label="Privacy policy sections"
            className="h-fit rounded-2xl border border-base-300 bg-base-100 p-5 lg:sticky lg:top-28"
          >
            <h2 className="font-montserrat text-xs font-semibold uppercase tracking-wider text-base-content/70">
              On this page
            </h2>
            <ul className="mt-3 space-y-2 font-rubik text-sm">
              {policySections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="text-base-content/80 underline-offset-4 transition-colors hover:text-primary hover:underline"
                  >
                    {section.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="min-w-0 max-w-3xl">
            <p className="font-rubik text-base leading-relaxed text-base-content/80">
              This Privacy Policy describes how {siteConfig.legalName}{" "}
              (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;)
              handles personal information collected through this website.
            </p>
            <p className="mt-3 font-rubik text-sm text-base-content/70">
              Last updated:{" "}
              <span className="font-semibold text-warning">
                [Owner to confirm effective date]
              </span>
            </p>
            <OwnerNote>
              Confirm the legal entity name, registered business address, and
              privacy contact details before publishing this policy. Replace the
              bracketed placeholder above with the date the policy takes effect.
            </OwnerNote>

            <section
              id="information-we-collect"
              aria-labelledby="information-we-collect-heading"
              className="mt-10 scroll-mt-28"
            >
              <h2
                id="information-we-collect-heading"
                className={sectionHeadingClassName}
              >
                1. Information We Collect
              </h2>
              <p className={sectionBodyClassName}>
                When you use our contact form or request-a-quote form, you may
                provide information such as your name, email address, phone
                number, company name, WhatsApp number, LinkedIn profile, product
                requirements (for example category, fabric, yarn, GSM, quantity,
                and ratio), an optional file upload, and the content of your
                message.
              </p>
              <p className={sectionBodyClassName}>
                We may also receive basic technical information that browsers
                and hosting providers commonly process when you visit a
                website, such as your IP address, browser type, device type, and
                the pages you access.
              </p>
              <p className={sectionBodyClassName}>
                Please do not send sensitive personal, financial, or
                confidential information through the forms on this website.
              </p>
              <OwnerNote>
                Confirm whether hosting logs, analytics, or other tracking tools
                are enabled, and describe them here if they are. Confirm that the
                form fields listed above match the final forms you publish.
              </OwnerNote>
            </section>

            <section
              id="how-we-use-information"
              aria-labelledby="how-we-use-information-heading"
              className="mt-10 scroll-mt-28"
            >
              <h2
                id="how-we-use-information-heading"
                className={sectionHeadingClassName}
              >
                2. How We Use Information
              </h2>
              <p className={sectionBodyClassName}>
                We use the information you provide to:
              </p>
              <ul className={sectionListClassName}>
                <li>Respond to your inquiries and quote requests;</li>
                <li>
                  Prepare and manage orders, samples, and related business
                  communications;
                </li>
                <li>
                  Share information about our products and services that you
                  request;
                </li>
                <li>
                  Maintain business records and improve our website and
                  services; and
                </li>
                <li>Protect the website and prevent misuse or fraud.</li>
              </ul>
              <p className={sectionBodyClassName}>
                We do not sell personal information submitted through this
                website.
              </p>
              <OwnerNote>
                Confirm the legal bases for processing that apply to your
                business (for example consent, legitimate interests, or
                contract performance) and ensure the list of purposes matches
                how you actually use inquiries and customer data.
              </OwnerNote>
            </section>

            <section
              id="cookies"
              aria-labelledby="cookies-heading"
              className="mt-10 scroll-mt-28"
            >
              <h2 id="cookies-heading" className={sectionHeadingClassName}>
                3. Cookies and Local Storage
              </h2>
              <p className={sectionBodyClassName}>
                This website stores your light or dark theme preference in your
                browser&apos;s local storage so the site remembers your choice
                on future visits. You can clear this preference at any time
                through your browser settings.
              </p>
              <p className={sectionBodyClassName}>
                The current template does not include analytics or advertising
                cookies by default. However, third-party content embedded on the
                site, such as the Google Map on our contact page, may set
                cookies or process technical data when it loads.
              </p>
              <OwnerNote>
                Review cookie and tracking behavior after adding any analytics,
                embeds, or marketing tools, list the cookies actually used, and
                add a consent banner or preference manager where required in
                your jurisdiction.
              </OwnerNote>
            </section>

            <section
              id="third-parties"
              aria-labelledby="third-parties-heading"
              className="mt-10 scroll-mt-28"
            >
              <h2
                id="third-parties-heading"
                className={sectionHeadingClassName}
              >
                4. Third-Party Services
              </h2>
              <p className={sectionBodyClassName}>
                We rely on selected third-party services to operate this
                website and respond to inquiries:
              </p>
              <ul className={sectionListClassName}>
                <li>
                  <strong className="font-semibold text-base-content">
                    EmailJS:
                  </strong>{" "}
                  Our contact and quote forms use EmailJS, a third-party email
                  delivery service configured by the site owner, to send form
                  contents to our inbox. If the service is not configured, the
                  form displays an error and no message is sent.
                </li>
                <li>
                  <strong className="font-semibold text-base-content">
                    Google Maps:
                  </strong>{" "}
                  Our office map is embedded from Google Maps. Loading the map
                  may share technical information such as your IP address with
                  Google.
                </li>
                <li>
                  <strong className="font-semibold text-base-content">
                    Hosting provider:
                  </strong>{" "}
                  This website is served by a third-party hosting provider,
                  which may process technical data to deliver the site and
                  maintain security.
                </li>
                <li>
                  <strong className="font-semibold text-base-content">
                    Social platforms:
                  </strong>{" "}
                  Links to our social media pages open third-party platforms
                  that are governed by their own privacy policies.
                </li>
              </ul>
              <OwnerNote>
                Name your hosting provider and any other active processors,
                confirm their data processing terms, and check whether any
                additional third-party services (such as analytics or embedded
                media) have been added.
              </OwnerNote>
            </section>

            <section
              id="retention"
              aria-labelledby="retention-heading"
              className="mt-10 scroll-mt-28"
            >
              <h2 id="retention-heading" className={sectionHeadingClassName}>
                5. Data Retention
              </h2>
              <p className={sectionBodyClassName}>
                We retain inquiry and quote details for as long as needed to
                respond to your request and manage any resulting business
                relationship, and for as long as required to meet legal,
                accounting, or reporting obligations. When information is no
                longer needed, we take reasonable steps to delete or archive it
                securely.
              </p>
              <OwnerNote>
                Insert the specific retention period used by your business (for
                example, a set number of months or years after your last
                contact) and align it with your record-keeping obligations.
              </OwnerNote>
            </section>

            <section
              id="security"
              aria-labelledby="security-heading"
              className="mt-10 scroll-mt-28"
            >
              <h2 id="security-heading" className={sectionHeadingClassName}>
                6. Security
              </h2>
              <p className={sectionBodyClassName}>
                We take reasonable technical and organizational measures
                appropriate for a website of this kind to protect personal
                information against unauthorized access, loss, or misuse.
                However, no method of transmission over the internet or method
                of electronic storage is completely secure, and we cannot
                guarantee absolute security.
              </p>
              <OwnerNote>
                Describe any additional safeguards you have in place, such as
                restricted access to inquiry inboxes, email account security,
                or secure document storage, and review them regularly.
              </OwnerNote>
            </section>

            <section
              id="your-rights"
              aria-labelledby="your-rights-heading"
              className="mt-10 scroll-mt-28"
            >
              <h2 id="your-rights-heading" className={sectionHeadingClassName}>
                7. Your Rights and Choices
              </h2>
              <p className={sectionBodyClassName}>
                Depending on where you live, you may have rights regarding your
                personal information, including the right to request access,
                correction, deletion, or restriction of processing, or to object
                to certain processing. To make a request, contact us using the
                details below. We may need to verify your identity before
                responding to your request.
              </p>
              <OwnerNote>
                Confirm which privacy laws apply to your business, list the
                specific rights available to visitors in those jurisdictions,
                and add details of the relevant supervisory authority or
                regulator if required.
              </OwnerNote>
            </section>

            <section
              id="contact"
              aria-labelledby="contact-heading"
              className="mt-10 scroll-mt-28"
            >
              <h2 id="contact-heading" className={sectionHeadingClassName}>
                8. Contact Us
              </h2>
              <p className={sectionBodyClassName}>
                If you have questions about this Privacy Policy or how your
                information is handled, please contact us:
              </p>
              <ul className="mt-4 space-y-2 font-rubik text-base leading-relaxed text-base-content/80">
                <li>
                  <span className="font-semibold text-base-content">
                    Email:
                  </span>{" "}
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="text-primary underline underline-offset-4 hover:decoration-2"
                  >
                    {siteConfig.contact.email}
                  </a>
                </li>
                <li>
                  <span className="font-semibold text-base-content">
                    Phone:
                  </span>{" "}
                  {uniquePhones.map((phone, index) => {
                    const digits = phone.replace(/[^\d+]/g, "");
                    return (
                      <span key={phone}>
                        {index > 0 && ", "}
                        <a
                          href={`tel:${digits}`}
                          className="text-primary underline underline-offset-4 hover:decoration-2"
                        >
                          {phone}
                        </a>
                      </span>
                    );
                  })}
                </li>
                <li>
                  <span className="font-semibold text-base-content">
                    Address:
                  </span>{" "}
                  {siteConfig.contact.address}
                </li>
                <li>
                  <span className="font-semibold text-base-content">
                    Office hours:
                  </span>{" "}
                  {siteConfig.contact.hours}
                </li>
              </ul>
              <p className={sectionBodyClassName}>
                You can also reach us through our{" "}
                <Link
                  href="/contact/"
                  className="text-primary underline underline-offset-4 hover:decoration-2"
                >
                  contact page
                </Link>
                .
              </p>
              <OwnerNote>
                Confirm that the legal entity name, business address, email
                address, and phone number above are correct for privacy
                inquiries before publishing.
              </OwnerNote>
            </section>

            <p className="mt-10 border-t border-base-300 pt-6 font-rubik text-sm leading-relaxed text-base-content/70">
              We may update this policy from time to time. When we do, we will
              revise the &ldquo;Last updated&rdquo; date on this page.
            </p>
          </div>
        </div>
      </ContentSection>
    </>
  );
}
