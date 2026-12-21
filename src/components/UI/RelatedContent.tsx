import type { RelatedContentProps } from "@/types";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";

/**
 * Simple linked-card grid for related services, products, or articles.
 * Render inside a `Container` or `ContentSection` so it inherits page width.
 */
export default function RelatedContent({
  title,
  description,
  items,
  className = "",
}: RelatedContentProps) {
  if (items.length === 0) return null;

  return (
    <section aria-label={title} className={className}>
      <div className="mb-6">
        <h2 className="font-playfair text-2xl font-bold text-base-content sm:text-3xl">
          {title}
        </h2>
        {description && (
          <p className="mt-2 max-w-2xl font-rubik text-base leading-relaxed text-base-content/75">
            {description}
          </p>
        )}
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group flex h-full flex-col rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-lg"
          >
            {item.meta && (
              <span className="mb-2 font-montserrat text-xs font-semibold uppercase tracking-wider text-primary">
                {item.meta}
              </span>
            )}
            <h3 className="font-playfair text-xl font-bold text-base-content transition-colors group-hover:text-primary">
              {item.title}
            </h3>
            {item.description && (
              <p className="mt-2 flex-1 font-rubik text-sm leading-relaxed text-base-content/75">
                {item.description}
              </p>
            )}
            <span
              aria-hidden="true"
              className="mt-4 inline-flex items-center gap-2 font-rubik text-sm font-semibold text-primary"
            >
              Read more
              <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
