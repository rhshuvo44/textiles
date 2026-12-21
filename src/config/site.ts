/**
 * Central site configuration.
 *
 * Rebrand the template by editing this file and the asset paths it points to.
 * Keeping contact, social and SEO values here prevents literals from drifting
 * across pages and components.
 */
export const siteConfig = {
  name: "Textiles",
  legalName: "Sarkar Textiles",
  title: "Textiles & Apparel",
  description:
    "Premium textile and apparel solutions for businesses and individuals.",
  url: "https://textiles.vercel.app",
  locale: "en_US",
  ogImage: "/og-image.jpg",
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: "Sewing machines and pink fabric in a textile workspace",
  keywords: [
    "Textiles",
    "Apparel",
    "Fashion",
    "Clothing",
    "Online Store",
  ],
  author: {
    name: "Ripon Hossain Shuvo",
    shortName: "Ripon",
    twitterHandle: "@rhshuvo44",
  },
  branding: {
    logoText: "Textiles",
    logoImage: null,
    designerName: "Ripon",
  },
  contact: {
    address: "13 No, New Market, Dhaka -1200, Bangladesh",
    phones: ["+880 1878655537", "+880 1878655537"],
    email: "rhshuvo121@gmail.com",
    whatsappDisplay: "+880 1878655537",
    whatsappUrl: "https://wa.me/8801878655537",
    hours: "Sat - Thu: 8:00 AM - 7:00 PM",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d768.4017517762165!2d90.50920319820935!3d23.634607970678182!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b10812a520a3%3A0xc83c87a5cee9a0a9!2sJGM5%2BVWX%2C%20Narayanganj!5e0!3m2!1sen!2sbd!4v1745758534409!5m2!1sen!2sbd",
  },
  social: {
    // Only verified profiles belong here. The template's generic Facebook,
    // Instagram, and LinkedIn placeholder URLs were removed.
    whatsapp: "https://wa.me/8801878655537",
  },
} as const;
