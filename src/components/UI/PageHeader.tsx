import type { PageHeaderProps } from "@/types";
import Breadcrumbs from "./Breadcrumbs";
import Container from "./Container";

/**
 * Compact inner-page header with a single H1, optional breadcrumb trail and
 * top padding that clears the fixed navbar.
 */
export default function PageHeader({
  title,
  description,
  eyebrow,
  breadcrumbs,
  children,
  className = "",
}: PageHeaderProps) {
  return (
    <header
      className={`relative overflow-hidden border-b border-base-300 bg-gradient-to-br from-base-200 via-base-100 to-base-200 ${className}`}
    >
      <Container className="relative z-10 px-4 pb-10 pt-28 sm:px-6 md:pb-14 md:pt-36 lg:px-10">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <Breadcrumbs items={breadcrumbs} className="mb-5" />
        )}
        {eyebrow && (
          <p className="mb-2 font-montserrat text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            {eyebrow}
          </p>
        )}
        <h1 className="max-w-4xl font-playfair text-3xl font-extrabold leading-tight text-base-content sm:text-4xl md:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-3xl font-rubik text-base leading-relaxed text-base-content/75 sm:text-lg">
            {description}
          </p>
        )}
        {children && <div className="mt-6">{children}</div>}
      </Container>
    </header>
  );
}
