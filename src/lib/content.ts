import { blogPosts, productGallery, serviceDetails } from "@/content";
import type { BlogPost, Product, ServiceDetail } from "@/types";
import { slugify } from "@/utils/slugify";
import type { StaticImageData } from "next/image";

export type ProductStyleGroup = {
  title: string;
  description: string;
  photos: (string | StaticImageData)[];
};

type ImageSource = string | StaticImageData;

const imageKey = (image: ImageSource) =>
  typeof image === "string" ? image : image.src;

export const getServiceBySlug = (slug: string): ServiceDetail | undefined =>
  serviceDetails.find((service) => service.slug === slug);

export const getRelatedServices = (
  service: ServiceDetail,
  limit = 3
): ServiceDetail[] =>
  service.relatedSlugs
    .map((slug) => getServiceBySlug(slug))
    .filter((item): item is ServiceDetail => Boolean(item))
    .slice(0, limit);

export const getProductSlug = (product: Product): string =>
  slugify(product.title);

export const getProductBySlug = (slug: string): Product | undefined =>
  productGallery.find((product) => getProductSlug(product) === slug);

export const getRelatedProducts = (
  slug: string,
  limit = 4
): Product[] =>
  productGallery
    .filter((product) => getProductSlug(product) !== slug)
    .slice(0, limit);

/**
 * Groups a product's sub-categories by style name and de-duplicates repeated
 * photos, so each style is shown once with all of its available images.
 */
export const getProductStyleGroups = (
  product: Product
): ProductStyleGroup[] => {
  const groups = new Map<string, ProductStyleGroup>();

  for (const sub of product.subCategory) {
    const title = sub.title.trim();
    const photos = (Array.isArray(sub.photo) ? sub.photo : [sub.photo]).filter(
      Boolean
    );
    const existing = groups.get(title);

    if (!existing) {
      const seen = new Set<string>();
      const uniquePhotos = photos.filter((photo) => {
        const key = imageKey(photo);
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });

      groups.set(title, {
        title,
        description: sub.description.trim(),
        photos: uniquePhotos,
      });
      continue;
    }

    const seen = new Set(existing.photos.map(imageKey));
    const newPhotos = photos.filter((photo) => {
      const key = imageKey(photo);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });

    if (newPhotos.length > 0) {
      groups.set(title, {
        ...existing,
        photos: [...existing.photos, ...newPhotos],
      });
    }
  }

  return [...groups.values()];
};

export const getAllBlogPosts = (): BlogPost[] =>
  [...blogPosts].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

export const getBlogPostBySlug = (slug: string): BlogPost | undefined =>
  blogPosts.find((post) => post.slug === slug);

export const getRelatedPosts = (post: BlogPost, limit = 2): BlogPost[] =>
  getAllBlogPosts()
    .filter((item) => item.slug !== post.slug)
    .slice(0, limit);

export const formatBlogDate = (isoDate: string): string =>
  new Date(`${isoDate}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
