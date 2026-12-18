import ContactList from "@/components/UI/ContactList";
import SectionHeader from "@/components/UI/SectionHeader";
import SocialLinks from "@/components/UI/SocialLinks";
import { siteConfig } from "@/config/site";

const OfficeContacts = () => {
  return (
    <section className="p-5 md:p-10">
      <SectionHeader
        title="Office Contacts"
        subtitle="Get in touch with our office"
      />

      <div className="grid lg:grid-cols-2 gap-10 items-start">
        {/* Contact Info */}
        <div className="space-y-6" data-aos="fade-up">
          <ContactList variant="withIcon" />

          <SocialLinks
            className="flex items-center gap-5 pt-4"
            linkClassName="hover:text-primary transition-colors"
          />
        </div>

        {/* Google Map */}
        <div
          className="w-full h-[350px] rounded-2xl overflow-hidden shadow-md"
          data-aos="fade-up"
        >
          <iframe
            title={`Map showing the ${siteConfig.branding.logoText} office location in Narayanganj`}
            src={siteConfig.contact.mapEmbedUrl}
            loading="lazy"
            allowFullScreen
            className="w-full h-full border-0"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default OfficeContacts;
