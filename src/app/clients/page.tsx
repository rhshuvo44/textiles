import ContentSection from "@/components/UI/ContentSection";
import EmptyState from "@/components/UI/EmptyState";
import PageHeader from "@/components/UI/PageHeader";
import { createMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { FaHandshake } from "react-icons/fa";

export const metadata: Metadata = createMetadata({
  title: "Clients & Partners",
  description:
    "How we work with apparel buyers and brand partners, and where verified client references will be published.",
  path: "/clients/",
});

const partnerApproach = [
  {
    title: "Clear Communication",
    description:
      "A single point of contact keeps you informed from development through production and delivery.",
  },
  {
    title: "Sampling Before Bulk",
    description:
      "We review samples with your team to confirm fit, fabric, trims, and finishing before bulk production begins.",
  },
  {
    title: "Quality at Each Stage",
    description:
      "Production is checked at defined stages against the approved sample and your order requirements.",
  },
  {
    title: "Delivery Coordination",
    description:
      "Packing and shipment preparation are planned around the agreed delivery schedule.",
  },
];

export default function ClientsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Working Together"
        title="Clients & Partners"
        description="We support apparel buyers, brands, and sourcing teams with knit garment development, production, and export coordination."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Clients & Partners" },
        ]}
      />

      <ContentSection
        title="How We Work With Partners"
        description="Our process is built around clear communication, approved samples, and consistent quality checks."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          {partnerApproach.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm"
            >
              <h3 className="font-playfair text-xl font-bold text-base-content">
                {item.title}
              </h3>
              <p className="mt-2 font-rubik text-sm leading-relaxed text-base-content/75">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </ContentSection>

      <ContentSection
        tone="muted"
        title="Client References"
        description="Transparency matters to us. We publish client names, logos, and case studies only after they are verified and we have permission to share them."
      >
        <EmptyState
          headingLevel="h3"
          icon={<FaHandshake />}
          title="Verified client references coming soon"
          description="No client names, logos, or case studies have been published yet. Verified references will be added here once available — placeholder brands are never shown as our clients."
          action={{ label: "Talk to Our Team", href: "/contact/" }}
          secondaryAction={{ label: "Customer Showcase", href: "/customers/" }}
        />
        <p className="mx-auto mt-6 max-w-2xl text-center font-rubik text-sm leading-relaxed text-base-content/75">
          If you need references for a specific product category, contact us and
          we can discuss what information can be shared. Where requested, we
          treat client programs as confidential.
        </p>
      </ContentSection>
    </>
  );
}
