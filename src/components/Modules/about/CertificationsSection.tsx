import EmptyState from "@/components/UI/EmptyState";
import SectionHeader from "@/components/UI/SectionHeader";
import { certifications } from "@/content";
import Image from "next/image";

const CertificationsSection = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-base-200 via-base-100 to-base-200 px-5 py-16 text-base-content md:px-10">
      <div className="relative z-10">
        <SectionHeader
          title="Our Certifications"
          subtitle="Verified certification and compliance documents are published here once confirmed."
          className="font-playfair"
        />

        {certifications.length === 0 ? (
          <EmptyState
            headingLevel="h3"
            title="No certifications published yet"
            description="We only display current, verified documents that belong to the company. Placeholder or unrelated documents are never shown as certifications."
            action={{ label: "View Certifications", href: "/certifications/" }}
            secondaryAction={{ label: "Ask a Question", href: "/contact/" }}
          />
        ) : (
          <div className="mx-auto mt-10 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {certifications.map((cert, index) => (
              <figure
                key={`${cert.name}-${index}`}
                className="rounded-2xl border border-base-300 bg-base-100 p-5 text-center shadow-sm"
              >
                <div className="relative mx-auto flex h-48 w-full items-center justify-center">
                  <Image
                    src={cert.image}
                    alt={`${cert.name} certificate`}
                    width={300}
                    height={300}
                    className="h-full w-full object-contain"
                  />
                </div>
                <figcaption className="mt-4 font-montserrat text-base font-semibold">
                  {cert.name}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default CertificationsSection;
