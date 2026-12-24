import { blogPosts, productGallery, serviceDetails } from "@/content";
import { getProductSlug } from "@/lib/content";
import { absoluteUrl } from "@/lib/seo";
import { slugify } from "@/utils/slugify";
import type { MetadataRoute } from "next";

export const dynamic = "force-static";

/**
 * Every public, statically generated route with its canonical trailing-slash
 * URL. Unknown slugs, 404/error pages, and non-page assets are excluded.
 */
const staticPaths = [
  "/",
  "/about/",
  "/blog/",
  "/career/",
  "/certifications/",
  "/clients/",
  "/contact/",
  "/customers/",
  "/gallery/",
  "/manufacturing-process/",
  "/merchandising/",
  "/privacy-policy/",
  "/products/",
  "/quality-control/",
  "/services/",
  "/sustainability/",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = staticPaths.map((path) => ({
    url: absoluteUrl(path),
  }));

  const serviceRoutes: MetadataRoute.Sitemap = serviceDetails.map(
    (service) => ({
      url: absoluteUrl(`/services/${service.slug}/`),
    }),
  );

  const productRoutes: MetadataRoute.Sitemap = productGallery.map(
    (product) => ({
      url: absoluteUrl(`/products/${getProductSlug(product)}/`),
    }),
  );

  const galleryRoutes: MetadataRoute.Sitemap = productGallery.map(
    (product) => ({
      url: absoluteUrl(`/gallery/${slugify(product.title)}/`),
    }),
  );

  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: absoluteUrl(`/blog/${post.slug}/`),
    lastModified: `${post.publishedAt}T00:00:00.000Z`,
  }));

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...productRoutes,
    ...galleryRoutes,
    ...blogRoutes,
  ];
}
