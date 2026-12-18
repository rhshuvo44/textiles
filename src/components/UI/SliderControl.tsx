"use client";

import { FaPause, FaPlay } from "react-icons/fa";

type SliderControlProps = {
  paused: boolean;
  onToggle: () => void;
  label: string;
  className?: string;
};

/**
 * Small, high-contrast play/pause control for auto-playing carousels.
 * WCAG 2.2.2 requires a way to pause moving content.
 */
const SliderControl = ({
  paused,
  onToggle,
  label,
  className = "",
}: SliderControlProps) => {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={paused ? `Play ${label}` : `Pause ${label}`}
      className={`inline-flex h-10 w-10 items-center justify-center rounded-full bg-base-100/90 text-base-content shadow-lg backdrop-blur transition hover:bg-base-100 focus-visible:ring-2 focus-visible:ring-primary-strong focus-visible:ring-offset-2 ${className}`}
    >
      {paused ? (
        <FaPlay aria-hidden="true" className="h-4 w-4" />
      ) : (
        <FaPause aria-hidden="true" className="h-4 w-4" />
      )}
    </button>
  );
};

export default SliderControl;
