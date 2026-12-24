import ContentSection from "@/components/UI/ContentSection";
import EmptyState from "@/components/UI/EmptyState";
import PageHeader from "@/components/UI/PageHeader";
import { createMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { FaLeaf } from "react-icons/fa";

export const metadata: Metadata = createMetadata({
  title: "Sustainability",
  description:
    "Our approach to eco-conscious materials, ethical production, and continuous improvement in knitwear manufacturing.",
  path: "/sustainability/",
});

const focusAreas = [
  {
    title: "Eco-Conscious Materials",
    description:
      "We prioritize eco-conscious materials and processes as part of our commitment to a greener future.",
  },
  {
    title: "Ethical Production",
    description:
      "Our values include fair wages, safe work environments, and integrity in every process.",
  },
  {
    title: "Thoughtful Sourcing",
    description:
      "We source yarn from trusted suppliers and help match yarn and fabric choices to each product requirement.",
  },
  {
    title: "Continuous Improvement",
    description:
      "Through research and development, we continue to explore better materials and processes for the future of fashion.",
  },
];

export default function SustainabilityPage() {
  return (
    <>
      <PageHeader
        eyebrow="Responsibility"
        title="Sustainability"
        description="We aim to reduce our impact by focusing on eco-conscious materials, ethical production, and continuous improvement across our knitwear operations."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Sustainability" },
        ]}
      />

      <ContentSection
        title="Our Approach"
        description="Sustainability is a continuing effort rather than a single milestone. These are the areas we focus on as a textile manufacturer."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          {focusAreas.map((area) => (
            <article
              key={area.title}
              className="rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm"
            >
              <h3 className="font-playfair text-xl font-bold text-base-content">
                {area.title}
              </h3>
              <p className="mt-2 font-rubik text-sm leading-relaxed text-base-content/75">
                {area.description}
              </p>
            </article>
          ))}
        </div>
      </ContentSection>

      <ContentSection
        tone="muted"
        title="Documentation & Certifications"
        description="We only publish certificates and compliance documents after they are confirmed and belong to the company."
      >
        <EmptyState
          headingLevel="h3"
          icon={<FaLeaf />}
          title="Verified sustainability documents are not published yet"
          description="When verified sustainability certificates or audit documents are available, they will be listed on the Certifications page. We do not display placeholder or unrelated documents as proof of certification."
          action={{ label: "View Certifications", href: "/certifications/" }}
          secondaryAction={{ label: "Contact Us", href: "/contact/" }}
        />
      </ContentSection>
    </>
  );
}
