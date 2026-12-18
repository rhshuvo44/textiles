import type { HTMLAttributes, ReactNode } from "react";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
};

/**
 * Shared daisyUI card surface. Extra classes control elevation and spacing.
 */
export default function Card({
  children,
  className = "",
  ...rest
}: CardProps) {
  return (
    <div className={`card bg-base-100 ${className}`} {...rest}>
      {children}
    </div>
  );
}
