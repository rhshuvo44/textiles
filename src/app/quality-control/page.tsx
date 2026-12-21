import ContentSection from "@/components/UI/ContentSection";
import PageHeader from "@/components/UI/PageHeader";
import PolymorphicButton from "@/components/UI/PolymorphicButton";
import { createMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { FaArrowRight, FaCheckCircle } from "react-icons/fa";

export const metadata: Metadata = createMetadata({
  title: "Quality Control",
  description:
    "How we check materials, samples, production, and finished goods at each stage of the knitwear manufacturing process.",
  path: "/quality-control/",
});

const qualityStages = [
  {
    title: "Material & Sourcing Review",
    description:
      "Yarn and fabric selections are reviewed against the agreed product specification before production proceeds.",
  },
  {
    title: "Sample Approval",
    description:
      "Patterns and samples are reviewed with you before bulk production, confirming fit, fabric, trims, and finishing.",
  },
  {
    title: "In-Process Monitoring",
    description:
      "Production is monitored at defined stages against the approved sample and agreed order requirements.",
  },
  {
    title: "Final Inspection & Packing",
    description:
      "Finished goods are checked before packing to confirm they match the approved sample and order.",
  },
  {
    title: "Shipment Coordination",
    description:
      "Packing details and shipment preparation are coordinated with your team for the agreed delivery schedule.",
  },
];

const checkPoints = [
  "Match with the approved sample",
  "Fabric and material specification",
  "Trims, finishing, and workmanship",
  "Quantity and packing details",
];

export default function QualityControlPage() {
  return (
    <>
      <PageHeader
        eyebrow="Quality Assurance"
        title="Quality Control"
        description="Quality checks are built into every stage of production, from sourcing through final packing, so finished goods match the approved sample and order."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Quality Control" },
        ]}
      />

      <ContentSection
        title="Checks at Every Stage"
        description="Each stage of production is monitored closely to maintain quality standards from sourcing to delivery."
      >
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {qualityStages.map((stage, index) => (
            <li
              key={stage.title}
              className="flex h-full flex-col rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm"
            >
              <span className="mb-3 font-montserrat text-xs font-semibold uppercase tracking-wider text-primary">
                Stage {index + 1}
              </span>
              <h3 className="font-playfair text-xl font-bold text-base-content">
                {stage.title}
              </h3>
              <p className="mt-2 font-rubik text-sm leading-relaxed text-base-content/75">
                {stage.description}
              </p>
            </li>
          ))}
        </ol>
      </ContentSection>

      <ContentSection
        tone="muted"
        title="What We Check Against"
        description="Each order is checked against the details confirmed during development and order planning."
      >
        <ul className="grid gap-4 sm:grid-cols-2">
          {checkPoints.map((point) => (
            <li
              key={point}
              className="flex items-start gap-3 rounded-2xl border border-base-300 bg-base-100 p-5 font-rubik text-sm leading-relaxed text-base-content/80"
            >
              <FaCheckCircle
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-primary"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </ContentSection>

      <ContentSection>
        <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-playfair text-2xl font-bold text-base-content sm:text-3xl">
              Need quality documentation?
            </h2>
            <p className="mt-2 max-w-2xl font-rubik text-base text-base-content/75">
              Verified certificates and audit documents are listed on our
              Certifications page when available. For specific documentation
              requests, contact our team.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <PolymorphicButton
              href="/contact/"
              text="Contact Us"
              variant="solid"
              color="primary"
              icon={FaArrowRight}
              className="font-rubik"
            />
            <PolymorphicButton
              href="/certifications/"
              text="Certifications"
              variant="outline"
              color="primary"
              className="font-rubik"
            />
          </div>
        </div>
      </ContentSection>
    </>
  );
}
