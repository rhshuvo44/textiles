
import Breadcrumbs from "@/components/UI/Breadcrumbs";
import GalleryClient from "@/components/Modules/gallery/GalleryClient";
import { productGallery } from "@/content";
import { createMetadata } from "@/lib/seo";
import { slugify } from "@/utils/slugify";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

type GalleryPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return productGallery.map((item) => ({
    slug: slugify(item.title),
  }));
}

export async function generateMetadata({
  params,
}: GalleryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = productGallery.find(
    (item) => slugify(item.title) === slug
  );

  if (!product) {
    return {
      title: "Product Not Found",
      robots: { index: false, follow: false },
    };
  }

  return createMetadata({
    title: `${product.title} Gallery`,
    description:
      product.subCategory[0]?.description ||
      `Browse ${product.title} sample photos in our gallery.`,
    path: `/gallery/${slug}/`,
  });
}

export default async function GalleryPage({ params }: GalleryPageProps) {
  const { slug } = await params;

  const product = productGallery.find(
    (item) => slugify(item.title) === slug
  );

  if (!product) {
    notFound();
  }

  return (
    <div className="px-5 py-24">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Gallery", href: "/gallery/" },
            { label: product.title },
          ]}
        />
        <Link href="/gallery/" className="btn btn-outline btn-sm">
          ← Back to Gallery
        </Link>
      </div>
      <h1 className="text-2xl font-bold mb-4 text-center">{product.title}</h1>

      {/* Pass product to client component for modal interaction */}
      <GalleryClient
        product={{
          ...product,
          subCategory: product.subCategory.map((sub) => ({
            title: sub.title,
            photos:
              typeof sub.photo === "string"
                ? [sub.photo]
                : Array.isArray(sub.photo)
                  ? sub.photo.map((p) => (typeof p === "string" ? p : p.src))
                  : [(sub.photo as { src: string }).src],
            description: sub.description,
          })),
        }}
      />
    </div>
  );
}
