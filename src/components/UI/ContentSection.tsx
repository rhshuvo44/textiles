import type { ContentSectionProps } from "@/types";
import Container from "./Container";

const toneClasses = {
  default: "bg-base-100",
  muted: "bg-base-200",
} as const;

/**
 * Standard page content band with container, optional H2 and background tone.
 * Keeps vertical rhythm consistent across the new Sprint 4 pages.
 */
export default function ContentSection({
  id,
  title,
  description,
  tone = "default",
  className = "",
  children,
}: ContentSectionProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-24 py-12 md:py-16 ${toneClasses[tone]} ${className}`}
    >
      <Container className="px-4 sm:px-6 lg:px-10">
        {title && (
          <div className="mb-8 max-w-3xl">
            <h2 className="font-playfair text-2xl font-bold text-base-content sm:text-3xl">
              {title}
            </h2>
            {description && (
              <p className="mt-3 font-rubik text-base leading-relaxed text-base-content/75">
                {description}
              </p>
            )}
          </div>
        )}
        {children}
      </Container>
    </section>
  );
}
