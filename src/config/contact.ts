import type { ContactInfo } from "@/types";
import { BiMapPin, BiPhone } from "react-icons/bi";
import { CgLock } from "react-icons/cg";
import { FiMessageCircle } from "react-icons/fi";
import { MdEmail } from "react-icons/md";
import { siteConfig } from "./site";

/**
 * Contact details rendered by the footer and office contact sections.
 * Values come from `siteConfig.contact` so every surface stays in sync.
 */
export const contactInfo: ContactInfo[] = [
  {
    id: "address",
    label: "Factory Address",
    value: siteConfig.contact.address,
    icon: BiMapPin,
    type: "text",
  },
  {
    id: "phone",
    label: "Phone",
    value: [...siteConfig.contact.phones],
    icon: BiPhone,
    type: "phone",
  },
  {
    id: "email",
    label: "Email",
    value: siteConfig.contact.email,
    icon: MdEmail,
    type: "email",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    value: siteConfig.contact.whatsappDisplay,
    icon: FiMessageCircle,
    type: "text",
  },
  {
    id: "hours",
    label: "Working Hours",
    value: siteConfig.contact.hours,
    icon: CgLock,
    type: "text",
  },
];
