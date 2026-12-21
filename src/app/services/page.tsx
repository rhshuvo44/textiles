import ContentSection from "@/components/UI/ContentSection";
import PageHeader from "@/components/UI/PageHeader";
import PolymorphicButton from "@/components/UI/PolymorphicButton";
import ServiceCard from "@/components/UI/ServiceCard";
import { serviceDetails, steps } from "@/content";
import { createMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { FaArrowRight } from "react-icons/fa";

export const metadata: Metadata = createMetadata({
  title: "Services",
  description:
    "Explore our knit garment manufacturing, custom design and development, wholesale export, and yarn supply services.",
  path: "/services/",
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="What We Offer"
        title="Services"
        description="Knitwear manufacturing, design and development, wholesale export, and yarn supply — connected services for apparel buyers."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      <ContentSection
        title="Our Services"
        description="Explore each service in detail, from sampling and development through production and delivery."
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {serviceDetails.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </ContentSection>

      <ContentSection
        tone="muted"
        title="From Brief to Shipment"
        description="Every order follows a clear process so you know what happens at each stage."
      >
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="flex h-full flex-col rounded-2xl border border-base-300 bg-base-100 p-5 shadow-sm"
            >
              <span className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-primary-strong font-montserrat text-sm font-bold text-white">
                {index + 1}
              </span>
              <h3 className="font-playfair text-lg font-bold text-base-content">
                {step.title}
              </h3>
            </li>
          ))}
        </ol>

        <div className="mt-8 flex flex-wrap gap-3">
          <PolymorphicButton
            href="/manufacturing-process/"
            text="Manufacturing Process"
            variant="solid"
            color="primary"
            icon={FaArrowRight}
            className="font-rubik"
          />
          <PolymorphicButton
            href="/contact/"
            text="Contact Us"
            variant="outline"
            color="primary"
            className="font-rubik"
          />
        </div>
      </ContentSection>
    </>
  );
}
