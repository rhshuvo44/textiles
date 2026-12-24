import { PolymorphicButtonProps } from "@/types";
import Link from "next/link";
import { forwardRef } from "react";
import { AiOutlineLoading3Quarters } from "react-icons/ai";

// The props for the button, making href and onClick optional

const PolymorphicButton = forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  PolymorphicButtonProps
>(
  (
    {
      href,
      onClick,
      text,
      icon: Icon,
      variant = "solid",
      color = "primary",
      ariaLabel,
      isSubmitting = false,
      className = "", // default to empty string
      type = "submit",
      disabled = false,
    },
    ref,
  ) => {
    const baseClass =
      "relative inline-flex items-center gap-2 px-8 py-3 rounded-xl font-semibold transition-all duration-300 overflow-hidden group capitalize";

    // Conditionally set the class based on color and variant
    const variantClass = {
      primary: {
        solid:
          "bg-primary-strong text-white shadow-md hover:bg-primary-dark hover:shadow-xl hover:-translate-y-1",
        outline:
          "border-2 border-primary-strong text-base-content hover:bg-primary-strong hover:text-white",
        gradient:
          "bg-gradient-to-r from-primary-dark to-primary-strong text-white shadow-lg hover:scale-105 hover:shadow-2xl",
      },
      info: {
        solid:
          "bg-info text-[#0b1f2a] shadow-md hover:shadow-xl hover:-translate-y-1",
        outline:
          "border-2 border-info text-base-content hover:bg-info hover:text-[#0b1f2a]",
        gradient:
          "bg-gradient-to-r from-[#1d4ed8] to-[#2563eb] text-white shadow-lg hover:scale-105 hover:shadow-2xl",
      },
    };

    const buttonContent = isSubmitting ? (
      <>
        <AiOutlineLoading3Quarters className="animate-spin" />
        Sending...
      </>
    ) : (
      <>
        {text}
        {Icon && (
          <Icon className="text-lg transition-transform duration-300 group-hover:translate-x-1" />
        )}
      </>
    );

    const buttonClass = `${baseClass} ${variantClass[color][variant]} ${className}`; // <-- merge className

    if (href) {
      return (
        <Link
          href={href}
          aria-label={ariaLabel}
          className={buttonClass}
          onClick={onClick}
          ref={ref as React.ForwardedRef<HTMLAnchorElement>}
        >
          {buttonContent}
        </Link>
      );
    }

    return (
      <button
        type={type}
        aria-label={ariaLabel}
        className={buttonClass}
        onClick={onClick}
        disabled={disabled || isSubmitting}
        aria-busy={isSubmitting || undefined}
        ref={ref as React.ForwardedRef<HTMLButtonElement>}
      >
        {buttonContent}
      </button>
    );
  },
);

PolymorphicButton.displayName = "PolymorphicButton";

export default PolymorphicButton;
