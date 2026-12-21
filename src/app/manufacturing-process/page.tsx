import ContentSection from "@/components/UI/ContentSection";
import PageHeader from "@/components/UI/PageHeader";
import PolymorphicButton from "@/components/UI/PolymorphicButton";
import { merchandisingAbout } from "@/content";
import { createMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { FaArrowRight } from "react-icons/fa";

export const metadata: Metadata = createMetadata({
  title: "Manufacturing Process",
  description:
    "How we take knitwear from an initial product brief through sampling, sourcing, production, quality checks, and delivery.",
  path: "/manufacturing-process/",
});

const processSteps = [
  {
    title: "Consultation",
    description:
      "We start with your product brief — target styles, quantities, fabric preferences, and delivery expectations — so the requirement is clear from the start.",
  },
  {
    title: "Design & Sampling",
    description:
      "Our design and merchandising team develops patterns and samples for your review, confirming fit, fabric, trims, and finishing before bulk production.",
  },
  {
    title: "Sourcing & Production",
    description:
      "Yarn and fabric sourcing, knitting, and garment production are planned and coordinated against the approved sample.",
  },
  {
    title: "Quality Assurance",
    description:
      "Production is monitored at defined stages, and finished goods are checked before packing against the approved sample and order requirements.",
  },
  {
    title: "Delivery",
    description:
      "Packing and shipment preparation are coordinated so orders move toward the agreed delivery schedule.",
  },
];

export default function ManufacturingProcessPage() {
  return (
    <>
      <PageHeader
        eyebrow="How We Work"
        title="Manufacturing Process"
        description="A clear, stage-by-stage process that keeps buyers informed from product brief to final delivery."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Manufacturing Process" },
        ]}
      />

      <ContentSection
        title="From Brief to Shipment"
        description="Every order follows the same core workflow, adapted to the product and order requirements."
      >
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((step, index) => (
            <li
              key={step.title}
              className="flex h-full flex-col rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm"
            >
              <span className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-primary-strong font-montserrat text-sm font-bold text-white">
                {index + 1}
              </span>
              <h3 className="font-playfair text-xl font-bold text-base-content">
                {step.title}
              </h3>
              <p className="mt-2 font-rubik text-sm leading-relaxed text-base-content/75">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </ContentSection>

      <ContentSection
        tone="muted"
        title="What We Coordinate"
        description="Our merchandising workflow connects the key stages of each order so you have a clear point of contact."
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {merchandisingAbout.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm"
            >
              <div
                aria-hidden="true"
                className="mb-3 text-2xl"
              >
                {item.icon}
              </div>
              <h3 className="font-playfair text-lg font-bold text-base-content">
                {item.title}
              </h3>
              <p className="mt-2 font-rubik text-sm leading-relaxed text-base-content/75">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </ContentSection>

      <ContentSection>
        <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-playfair text-2xl font-bold text-base-content sm:text-3xl">
              Ready to discuss your order?
            </h2>
            <p className="mt-2 max-w-2xl font-rubik text-base text-base-content/75">
              Share your product details, target quantity, and timeline with our
              team to get started.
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
              href="/services/"
              text="Explore Services"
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
