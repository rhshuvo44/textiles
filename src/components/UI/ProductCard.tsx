import type { Product } from "@/types";
import { getProductSlug, getProductStyleGroups } from "@/lib/content";
import Image from "next/image";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";

type ProductCardProps = {
  product: Product;
  headingLevel?: "h2" | "h3";
  className?: string;
};

/**
 * Reusable product category card linking to the category detail page.
 */
export default function ProductCard({
  product,
  headingLevel = "h3",
  className = "",
}: ProductCardProps) {
  const Heading = headingLevel;
  const slug = getProductSlug(product);
  const styleCount = getProductStyleGroups(product).length;

  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-base-300 bg-base-100 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus-within:ring-2 focus-within:ring-primary-strong focus-within:ring-offset-2 ${className}`}
    >
      <div className="relative h-56 w-full overflow-hidden bg-base-200">
        <Image
          src={product.photo}
          alt={`${product.title} product range`}
          width={600}
          height={400}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <Heading className="font-playfair text-xl font-bold text-base-content">
          <Link
            href={`/products/${slug}/`}
            className="after:absolute after:inset-0 focus-visible:outline-none group-hover:text-primary"
          >
            {product.title}
          </Link>
        </Heading>
        <p className="mt-2 flex-1 font-rubik text-sm leading-relaxed text-base-content/70">
          {styleCount} {styleCount === 1 ? "style" : "styles"} showcased in our
          sample range.
        </p>
        <span
          aria-hidden="true"
          className="mt-4 inline-flex items-center gap-2 font-rubik text-sm font-semibold text-primary"
        >
          View products
          <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  );
}
