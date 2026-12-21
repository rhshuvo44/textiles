import ContentSection from "@/components/UI/ContentSection";
import PageHeader from "@/components/UI/PageHeader";
import PolymorphicButton from "@/components/UI/PolymorphicButton";
import ProductCard from "@/components/UI/ProductCard";
import { productGallery } from "@/content";
import {
  getProductBySlug,
  getProductSlug,
  getProductStyleGroups,
  getRelatedProducts,
} from "@/lib/content";
import { createMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaArrowRight } from "react-icons/fa";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return productGallery.map((product) => ({ slug: getProductSlug(product) }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return { title: "Product Not Found" };
  }

  return createMetadata({
    title: product.title,
    description: `Explore the ${product.title} styles in our knit garment range and request a quote for your order brief.`,
    path: `/products/${slug}/`,
  });
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const styleGroups = getProductStyleGroups(product);
  const relatedProducts = getRelatedProducts(slug);

  return (
    <>
      <PageHeader
        eyebrow="Product Category"
        title={product.title}
        description={`Explore the ${product.title} styles in our sample range. Fabric, GSM, colour, sizing, and quantity are agreed against each order brief.`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products/" },
          { label: product.title },
        ]}
      />

      <ContentSection
        title="Styles in This Range"
        description="Images below are from our product sample range. Share your target requirements when requesting a quote."
      >
        <div className="grid gap-8 md:grid-cols-2">
          {styleGroups.map((group) => (
            <article
              key={group.title}
              className="flex flex-col overflow-hidden rounded-2xl border border-base-300 bg-base-100 shadow-sm"
            >
              <div
                className={`grid gap-2 p-3 ${
                  group.photos.length > 1 ? "grid-cols-2" : "grid-cols-1"
                }`}
              >
                {group.photos.map((photo, index) => (
                  <div
                    key={`${group.title}-${index}`}
                    className="relative aspect-square w-full overflow-hidden rounded-xl bg-base-200"
                  >
                    <Image
                      src={photo}
                      alt={`${product.title} — ${group.title} sample image ${index + 1}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                ))}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-playfair text-xl font-bold text-base-content">
                  {group.title}
                </h3>
                {group.description && (
                  <p className="mt-2 font-rubik text-sm leading-relaxed text-base-content/75">
                    {group.description}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <PolymorphicButton
            href="/merchandising/#quote"
            text="Request a Quote"
            variant="solid"
            color="primary"
            icon={FaArrowRight}
            className="font-rubik"
          />
          <PolymorphicButton
            href={`/gallery/${slug}/`}
            text="Open Full Gallery"
            variant="outline"
            color="primary"
            className="font-rubik"
          />
          <Link
            href="/products/"
            className="font-rubik text-sm text-base-content/70 underline-offset-4 transition-colors hover:text-primary hover:underline"
          >
            ← Back to all products
          </Link>
        </div>
      </ContentSection>

      {relatedProducts.length > 0 && (
        <ContentSection
          tone="muted"
          title="Related Product Categories"
          description="Explore other categories in our knit garment range."
        >
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((item) => (
              <ProductCard key={item.title} product={item} />
            ))}
          </div>
        </ContentSection>
      )}

      <ContentSection>
        <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-playfair text-2xl font-bold text-base-content sm:text-3xl">
              Interested in this product category?
            </h2>
            <p className="mt-2 font-rubik text-base text-base-content/75">
              Tell us your target style, fabric, quantity, and timeline.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <PolymorphicButton
              href="/contact/"
              text="Contact Us"
              variant="solid"
              color="primary"
              icon={FaArrowRight}
              className="font-rubik"
            />
            <PolymorphicButton
              href="/services/knit-garments-manufacturer-exporter/"
              text="Manufacturing Services"
              variant="outline"
              color="primary"
              className="font-rubik"
            />
          </div>
        </div>
      </ContentSection>
    </>
  );
}
