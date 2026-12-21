import type { EmptyStateProps } from "@/types";
import { FaArrowRight } from "react-icons/fa";
import PolymorphicButton from "./PolymorphicButton";

/**
 * Honest placeholder used where verified content is not available yet. The
 * owner can replace the empty data source rather than shipping fake claims.
 */
export default function EmptyState({
  title,
  description,
  icon,
  action,
  secondaryAction,
  headingLevel = "h2",
  className = "",
}: EmptyStateProps) {
  const Heading = headingLevel;

  return (
    <div
      className={`mx-auto w-full max-w-2xl rounded-2xl border border-dashed border-base-300 bg-base-100/80 px-6 py-10 text-center shadow-sm ${className}`}
    >
      {icon && (
        <div
          aria-hidden="true"
          className="mb-4 flex justify-center text-4xl text-primary"
        >
          {icon}
        </div>
      )}
      <Heading className="font-playfair text-2xl font-bold text-base-content">
        {title}
      </Heading>
      <p className="mt-3 font-rubik text-sm leading-relaxed text-base-content/75 sm:text-base">
        {description}
      </p>
      {(action || secondaryAction) && (
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {action && (
            <PolymorphicButton
              href={action.href}
              text={action.label}
              variant="solid"
              color="primary"
              icon={FaArrowRight}
              ariaLabel={action.label}
              className="font-rubik"
            />
          )}
          {secondaryAction && (
            <PolymorphicButton
              href={secondaryAction.href}
              text={secondaryAction.label}
              variant="outline"
              color="primary"
              ariaLabel={secondaryAction.label}
              className="font-rubik"
            />
          )}
        </div>
      )}
    </div>
  );
}
