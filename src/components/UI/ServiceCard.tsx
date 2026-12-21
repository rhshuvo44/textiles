import type { ServiceDetail } from "@/types";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";

type ServiceCardProps = {
  service: ServiceDetail;
  headingLevel?: "h2" | "h3";
  className?: string;
};

/**
 * Reusable service card. The title link stretches over the whole card via
 * the `after` pseudo-element, keeping a single clear keyboard target.
 */
export default function ServiceCard({
  service,
  headingLevel = "h3",
  className = "",
}: ServiceCardProps) {
  const Heading = headingLevel;
  const Icon = service.icon;

  return (
    <article
      className={`group relative flex h-full flex-col rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-xl focus-within:ring-2 focus-within:ring-primary-strong focus-within:ring-offset-2 ${className}`}
    >
      <div
        aria-hidden="true"
        className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-base-200 text-primary"
      >
        <Icon className="h-8 w-8" />
      </div>
      <Heading className="font-playfair text-xl font-bold text-base-content">
        <Link
          href={`/services/${service.slug}/`}
          className="after:absolute after:inset-0 focus-visible:outline-none group-hover:text-primary"
        >
          {service.title}
        </Link>
      </Heading>
      <p className="mt-3 flex-1 font-rubik text-sm leading-relaxed text-base-content/75">
        {service.summary}
      </p>
      <span
        aria-hidden="true"
        className="mt-5 inline-flex items-center gap-2 font-rubik text-sm font-semibold text-primary"
      >
        Explore service
        <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
      </span>
    </article>
  );
}
