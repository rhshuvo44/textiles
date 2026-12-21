import ContentSection from "@/components/UI/ContentSection";
import PageHeader from "@/components/UI/PageHeader";
import PolymorphicButton from "@/components/UI/PolymorphicButton";
import RelatedContent from "@/components/UI/RelatedContent";
import { serviceDetails } from "@/content";
import { getRelatedServices, getServiceBySlug } from "@/lib/content";
import { createMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FaArrowRight, FaCheckCircle } from "react-icons/fa";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return serviceDetails.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return { title: "Service Not Found" };
  }

  return createMetadata({
    title: service.title,
    description: service.summary,
    path: `/services/${service.slug}/`,
  });
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const Icon = service.icon;
  const relatedServices = getRelatedServices(service);

  return (
    <>
      <PageHeader
        eyebrow="Service"
        title={service.title}
        description={service.summary}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services/" },
          { label: service.title },
        ]}
      />

      <ContentSection>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div>
            <div
              aria-hidden="true"
              className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-base-200 text-primary"
            >
              <Icon className="h-9 w-9" />
            </div>
            <h2 className="font-playfair text-2xl font-bold text-base-content sm:text-3xl">
              Overview
            </h2>
            <div className="mt-4 space-y-4 font-rubik leading-relaxed text-base-content/80">
              {service.description.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <aside className="h-fit rounded-2xl border border-base-300 bg-base-200/60 p-6">
            <h2 className="font-playfair text-xl font-bold text-base-content">
              What&apos;s Included
            </h2>
            <ul className="mt-4 space-y-3 font-rubik text-sm leading-relaxed text-base-content/80">
              {service.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-2">
                  <FaCheckCircle
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-primary"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </ContentSection>

      <ContentSection
        tone="muted"
        title="How We Work"
        description="A clear, stage-by-stage workflow from the first conversation to final delivery."
      >
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {service.process.map((step, index) => (
            <li
              key={step.title}
              className="rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm"
            >
              <span className="font-montserrat text-xs font-semibold uppercase tracking-wider text-primary">
                Step {index + 1}
              </span>
              <h3 className="mt-2 font-playfair text-lg font-bold text-base-content">
                {step.title}
              </h3>
              <p className="mt-2 font-rubik text-sm leading-relaxed text-base-content/75">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </ContentSection>

      {relatedServices.length > 0 && (
        <ContentSection>
          <RelatedContent
            title="Related Services"
            description="Explore other ways our team can support your knitwear requirements."
            items={relatedServices.map((item) => ({
              title: item.title,
              description: item.summary,
              href: `/services/${item.slug}/`,
              meta: "Service",
            }))}
          />
        </ContentSection>
      )}

      <ContentSection tone="muted">
        <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-playfair text-2xl font-bold text-base-content sm:text-3xl">
              Have a requirement in mind?
            </h2>
            <p className="mt-2 font-rubik text-base text-base-content/75">
              Share your product details and our team will follow up.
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
              href="/merchandising/#quote"
              text="Request a Quote"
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
