import type { BlogPost, BreadcrumbItem } from "@/types";
import { siteConfig } from "@/config/site";
import type { Metadata } from "next";

type ArticleMetadata = {
  publishedTime: string;
  authors: string[];
  section?: string;
};

type PageMetadataOptions = {
  title: string;
  description?: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
  type?: "website" | "article";
  article?: ArticleMetadata;
};

/**
 * Canonical page URLs use trailing slashes to match `trailingSlash: true` in
 * next.config.ts, so static exports and canonical tags agree.
 */
export const absoluteUrl = (path: string) => {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const withTrailingSlash = normalized.endsWith("/")
    ? normalized
    : `${normalized}/`;

  return new URL(withTrailingSlash, siteConfig.url).toString();
};

/** Resolves asset paths (such as images) without forcing a trailing slash. */
const assetUrl = (path: string) =>
  new URL(path, siteConfig.url).toString();

const organizationId = `${absoluteUrl("/")}#organization`;
const websiteId = `${absoluteUrl("/")}#website`;

const ogImage = {
  url: assetUrl(siteConfig.ogImage),
  width: siteConfig.ogImageWidth,
  height: siteConfig.ogImageHeight,
  alt: siteConfig.ogImageAlt,
};

/**
 * Builds consistent page metadata (canonical URL, Open Graph and Twitter
 * cards). The root layout supplies `metadataBase` and the title template.
 */
export function createMetadata({
  title,
  description = siteConfig.description,
  path = "/",
  image = siteConfig.ogImage,
  noIndex = false,
  type = "website",
  article,
}: PageMetadataOptions): Metadata {
  const socialTitle = `${title} | ${siteConfig.title}`;
  const canonicalUrl = absoluteUrl(path);
  const imageUrl = assetUrl(image);
  const imageMeta =
    image === siteConfig.ogImage
      ? ogImage
      : { url: imageUrl, alt: `${title} — ${siteConfig.title}` };

  const baseOpenGraph = {
    title: socialTitle,
    description,
    url: canonicalUrl,
    siteName: siteConfig.legalName,
    locale: siteConfig.locale,
    images: [imageMeta],
  };

  const openGraph: Metadata["openGraph"] =
    type === "article" && article
      ? {
          ...baseOpenGraph,
          type: "article",
          publishedTime: article.publishedTime,
          authors: [...article.authors],
          ...(article.section ? { section: article.section } : {}),
        }
      : { ...baseOpenGraph, type: "website" };

  return {
    // Use an absolute title so the home route (same segment as the root
    // layout) renders the same branded title as nested routes.
    title: { absolute: socialTitle },
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph,
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [imageMeta],
      creator: siteConfig.author.twitterHandle,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}

/**
 * Root metadata shared by every route. Uses the title template so page-level
 * titles stay short while rendered titles include the site name.
 */
export const baseMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.title}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.author.name }],
  creator: siteConfig.author.name,
  keywords: [...siteConfig.keywords],
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: absoluteUrl("/"),
    siteName: siteConfig.legalName,
    locale: siteConfig.locale,
    images: [ogImage],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [ogImage],
    creator: siteConfig.author.twitterHandle,
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
  },
};

/**
 * Organization structured data derived from the single site config.
 * Only verified contact details are included; no unverified social profiles
 * or screenshot logos are claimed.
 */
export function organizationJsonLd() {
  const { contact } = siteConfig;

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId,
    name: siteConfig.legalName,
    alternateName: siteConfig.title,
    url: absoluteUrl("/"),
    description: siteConfig.description,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: contact.phones[0].replace(/\s+/g, ""),
      contactType: "Customer Service",
      email: contact.email,
      areaServed: "BD",
      availableLanguage: ["English", "Bangla"],
    },
  };
}

/**
 * WebSite structured data identifying the site and its publishing
 * organization. SearchAction is intentionally omitted because the site has no
 * search endpoint.
 */
export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    name: siteConfig.title,
    alternateName: siteConfig.legalName,
    url: absoluteUrl("/"),
    description: siteConfig.description,
    inLanguage: "en",
    publisher: { "@id": organizationId },
  };
}

/**
 * BreadcrumbList structured data mirroring the visible breadcrumb trail.
 * Trailing-slash URLs match the canonical route format.
 */
export function breadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      ...(item.href ? { item: absoluteUrl(item.href) } : {}),
    })),
  };
}

/**
 * Article structured data for blog posts. Values mirror the content records
 * shown on the page; no modified date, rating, or author profile is invented.
 */
export function articleJsonLd(post: BlogPost) {
  const canonicalUrl = absoluteUrl(`/blog/${post.slug}/`);
  const imageSrc =
    typeof post.image === "string" ? post.image : post.image.src;
  const imageUrl = new URL(imageSrc, `${siteConfig.url}/`).toString();

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    mainEntityOfPage: { "@type": "WebPage", "@id": canonicalUrl },
    headline: post.title,
    description: post.excerpt,
    image: [imageUrl],
    datePublished: post.publishedAt,
    author: { "@type": "Organization", name: post.author },
    publisher: {
      "@type": "Organization",
      "@id": organizationId,
      name: siteConfig.legalName,
    },
    articleSection: post.category,
    inLanguage: "en",
    isPartOf: { "@id": websiteId },
  };
}
