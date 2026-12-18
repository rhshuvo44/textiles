import type { ElementType, HTMLAttributes, ReactNode } from "react";

type ContainerSize = "default" | "narrow";

type ContainerProps = HTMLAttributes<HTMLElement> & {
  children: ReactNode;
  as?: ElementType;
  size?: ContainerSize;
};

const widths: Record<ContainerSize, string> = {
  default: "max-w-7xl",
  narrow: "max-w-4xl",
};

/**
 * Centers page content and constrains its width. Spacing stays with the caller
 * so existing section rhythm is preserved.
 */
export default function Container({
  children,
  as: Component = "div",
  size = "default",
  className = "",
  ...rest
}: ContainerProps) {
  return (
    <Component
      className={`mx-auto w-full ${widths[size]} ${className}`}
      {...rest}
    >
      {children}
    </Component>
  );
}
