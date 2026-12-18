import type { SocialLink } from "@/types";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
} from "react-icons/fa";
import { siteConfig } from "./site";

/**
 * Social profiles rendered by the footer and office contact sections.
 */
export const socialLinks: SocialLink[] = [
  {
    href: siteConfig.social.facebook,
    icon: FaFacebookF,
    label: "Facebook",
  },
  {
    href: siteConfig.social.instagram,
    icon: FaInstagram,
    label: "Instagram",
  },
  {
    href: siteConfig.social.linkedin,
    icon: FaLinkedinIn,
    label: "LinkedIn",
  },
  {
    href: siteConfig.social.whatsapp,
    icon: FaWhatsapp,
    label: "WhatsApp",
  },
];
