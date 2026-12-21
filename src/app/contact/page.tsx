import ContactForm from "@/components/Modules/contact/ContactForm";
import ContactHero from "@/components/Modules/contact/ContactHero";
import OfficeContacts from "@/components/Modules/home/OfficeContacts";
import { createMetadata } from "@/lib/seo";
import type { Metadata } from "next";
export const metadata: Metadata = createMetadata({
  title: "Contact",
  description:
    "Get in touch about knit garment production, sampling, merchandising, or future career opportunities.",
  path: "/contact/",
});
const ContactPage = () => {
  return (
    <>
      <ContactHero />
      <OfficeContacts />
      {/* <NewsLatest /> */}
      <ContactForm />
    </>
  );
};

export default ContactPage;
