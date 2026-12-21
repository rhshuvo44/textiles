import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";
import type { BreadcrumbItem } from "@/types";
import Link from "next/link";

type BreadcrumbsProps = {
  items: BreadcrumbItem[];
  className?: string;
  tone?: "default" | "onDark";
};

/**
 * Accessible breadcrumb trail with matching BreadcrumbList structured data.
 * The final item is rendered as plain text with `aria-current="page"` and
 * should not include an href.
 */
export default function Breadcrumbs({
  items,
  className = "",
  tone = "default",
}: BreadcrumbsProps) {
  if (items.length === 0) return null;

  const isOnDark = tone === "onDark";

  return (
    <>
      <nav
        aria-label="Breadcrumb"
        className={`font-rubik text-sm ${className}`}
      >
        <ol
          className={`flex flex-wrap items-center gap-x-2 gap-y-1 ${
            isOnDark ? "text-white/80" : "text-base-content/70"
          }`}
        >
          {items.map((item, index) => {
            const isLast = index === items.length - 1;

            return (
              <li
                key={`${item.label}-${index}`}
                className="flex items-center gap-2"
              >
                {isLast || !item.href ? (
                  <span
                    aria-current={isLast ? "page" : undefined}
                    className={
                      isLast
                        ? isOnDark
                          ? "font-medium text-white"
                          : "font-medium text-base-content"
                        : undefined
                    }
                  >
                    {item.label}
                  </span>
                ) : (
                  <Link
                    href={item.href}
                    className={`underline-offset-4 transition-colors hover:underline ${
                      isOnDark
                        ? "hover:text-white"
                        : "hover:text-primary"
                    }`}
                  >
                    {item.label}
                  </Link>
                )}
                {!isLast && (
                  <span
                    aria-hidden="true"
                    className={isOnDark ? "text-white/50" : "text-base-content/40"}
                  >
                    /
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd data={breadcrumbJsonLd(items)} />
    </>
  );
}
