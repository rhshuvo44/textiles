import ContentSection from "@/components/UI/ContentSection";
import PageHeader from "@/components/UI/PageHeader";
import PolymorphicButton from "@/components/UI/PolymorphicButton";
import ProductCard from "@/components/UI/ProductCard";
import { fabrics, productGallery, styles, yarns } from "@/content";
import { createMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { FaArrowRight } from "react-icons/fa";

export const metadata: Metadata = createMetadata({
  title: "Products",
  description:
    "Explore our knit garment categories — T-shirts, polo shirts, tank tops, cargo pants, and sweatshirts — along with fabric and yarn options.",
  path: "/products/",
});

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Product Range"
        title="Products"
        description="Explore the knit garment categories we manufacture and export, from T-shirts and polos to tank tops, cargo pants, and sweatshirts."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Products" }]}
      />

      <ContentSection
        title="Product Categories"
        description="Select a category to see the sample styles in that range."
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {productGallery.map((product) => (
            <ProductCard key={product.title} product={product} />
          ))}
        </div>
      </ContentSection>

      <ContentSection
        tone="muted"
        title="Fabrics & Yarns"
        description="Our existing fabric and yarn ranges give development teams a broad starting point for knitwear programs."
      >
        <div className="grid gap-6 md:grid-cols-2">
          <article className="rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm">
            <h3 className="font-playfair text-xl font-bold text-base-content">
              Fabric Range
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {fabrics.map((fabric) => (
                <li
                  key={fabric}
                  className="rounded-full bg-base-200 px-3 py-1 font-rubik text-sm text-base-content/80"
                >
                  {fabric}
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm">
            <h3 className="font-playfair text-xl font-bold text-base-content">
              Yarn Range
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {yarns.map((yarn) => (
                <li
                  key={yarn}
                  className="rounded-full bg-base-200 px-3 py-1 font-rubik text-sm text-base-content/80"
                >
                  {yarn}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </ContentSection>

      <ContentSection
        title="Styles & Development"
        description="Our style list spans men's, ladies', boys', and girls' ranges across casual, loungewear, and activewear categories."
      >
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm">
            <details className="group">
              <summary className="cursor-pointer list-none font-montserrat text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-strong focus-visible:ring-offset-2">
                View the full style list
              </summary>
              <ul className="mt-4 grid gap-2 font-rubik text-sm text-base-content/80 sm:grid-cols-2 lg:grid-cols-3">
                {styles.map((style) => (
                  <li key={style} className="flex gap-2">
                    <span aria-hidden="true" className="text-primary">
                      •
                    </span>
                    <span>{style}</span>
                  </li>
                ))}
              </ul>
            </details>
          </div>

          <aside className="h-fit rounded-2xl border border-base-300 bg-base-200/60 p-6">
            <h3 className="font-playfair text-xl font-bold text-base-content">
              Need a custom style?
            </h3>
            <p className="mt-2 font-rubik text-sm leading-relaxed text-base-content/75">
              Share your reference sample or design brief with our team to
              discuss fabric, sampling, and production requirements.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <PolymorphicButton
                href="/services/custom-fashion-design-development/"
                text="Custom Development"
                variant="solid"
                color="primary"
                icon={FaArrowRight}
                className="font-rubik text-sm"
              />
              <PolymorphicButton
                href="/merchandising/#quote"
                text="Request a Quote"
                variant="outline"
                color="primary"
                className="font-rubik text-sm"
              />
            </div>
          </aside>
        </div>
      </ContentSection>
    </>
  );
}
