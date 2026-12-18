import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

type PageMetadataOptions = {
  title: string;
  description?: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
};

/**
 * Canonical page URLs use trailing slashes to match `trailingSlash: true` in
 * next.config.ts, so static exports and canonical tags agree.
 */
const absoluteUrl = (path: string) => {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const withTrailingSlash = normalized.endsWith("/")
    ? normalized
    : `${normalized}/`;

  return new URL(withTrailingSlash, siteConfig.url).toString();
};

/** Resolves asset paths (such as images) without forcing a trailing slash. */
const assetUrl = (path: string) =>
  new URL(path, siteConfig.url).toString();

const ogImage = {
  url: assetUrl(siteConfig.ogImage),
  width: siteConfig.ogImageWidth,
  height: siteConfig.ogImageHeight,
  alt: siteConfig.title,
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
}: PageMetadataOptions): Metadata {
  const socialTitle = `${title} | ${siteConfig.title}`;
  const imageUrl = assetUrl(image);
  const imageMeta = image === siteConfig.ogImage ? ogImage : { url: imageUrl };

  return {
    // Use an absolute title so the home route (same segment as the root
    // layout) renders the same branded title as nested routes.
    title: { absolute: socialTitle },
    description,
    alternates: {
      canonical: absoluteUrl(path),
    },
    openGraph: {
      title: socialTitle,
      description,
      url: absoluteUrl(path),
      siteName: siteConfig.legalName,
      locale: siteConfig.locale,
      type: "website",
      images: [imageMeta],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [imageUrl],
      creator: siteConfig.author.twitterHandle,
    },
    robots: noIndex ? { index: false, follow: false } : undefined,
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
    images: [ogImage.url],
    creator: siteConfig.author.twitterHandle,
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
  },
};

/**
 * Organization structured data derived from the single site config.
 */
export function organizationJsonLd() {
  const { contact, social } = siteConfig;

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.title,
    alternateName: siteConfig.legalName,
    url: siteConfig.url,
    logo: assetUrl(siteConfig.ogImage),
    sameAs: [
      social.facebook,
      social.instagram,
      social.linkedin,
      social.twitter,
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: contact.phones[0].replace(/\s+/g, ""),
      contactType: "Customer Service",
      email: contact.email,
      areaServed: "BD",
      availableLanguage: ["English", "Bangla"],
    },
    description: siteConfig.description,
  };
}
