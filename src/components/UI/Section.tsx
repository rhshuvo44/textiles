import type { HTMLAttributes, ReactNode } from "react";

type SectionProps = HTMLAttributes<HTMLElement> & {
  children: ReactNode;
};

/**
 * Semantic page-section wrapper. Callers keep control of spacing and tone.
 */
export default function Section({
  children,
  className = "",
  ...rest
}: SectionProps) {
  return (
    <section className={className} {...rest}>
      {children}
    </section>
  );
}
