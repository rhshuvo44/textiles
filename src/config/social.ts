import type { SocialLink } from "@/types";
import { FaWhatsapp } from "react-icons/fa";
import { siteConfig } from "./site";

/**
 * Verified social/contact profiles rendered by the footer and office contact
 * sections. Template placeholder profiles are intentionally excluded until a
 * real, verified URL is configured.
 */
export const socialLinks: SocialLink[] = [
  {
    href: siteConfig.social.whatsapp,
    icon: FaWhatsapp,
    label: "WhatsApp",
  },
];
