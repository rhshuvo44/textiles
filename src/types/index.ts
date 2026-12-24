import { StaticImageData } from "next/image";
import { ReactElement, ReactNode } from "react";
import { IconType } from "react-icons";
export type TeamMember = {
  name: string;
  role: string;
  image: string | StaticImageData;
  bio: string;
  social: {
    facebook: string;
    twitter: string;
    linkedin: string;
    instagram: string;
  };
};

export interface Customer {
  name: string;
  logo: string | StaticImageData;
  description: string;
}
export type Certification = {
  name: string;
  image: string | StaticImageData;
};

export type QuoteFormData = {
  name: string;
  company?: string;
  email: string;
  phone: string;
  whatsapp?: string;
  GSM: string;
  quantity: number;
  category?: string;
  fabric?: string;
  yarn?: string;
  ratio?: number;
  upload?: FileList;
};
export interface Job {
  title: string;
  department: string;
  location: string;
  deadline: string;
}
export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  ariaLabel?: string;
}


export interface CaseStudy {
  title: string;
  description: string;
  image: string | StaticImageData;
  stats: string;
}

export type FormData = {
  fullName: string;
  email: string;
  phone: string;
  whatsapp?: string;
  linkedin?: string;
  subject: string;
  message: string;
};



export interface Banner {
  src: string | StaticImageData;
  title: string;
  description: string;
}

export interface ProductSubCategory {
  title: string;
  photo: (string | StaticImageData)[];
  description: string;
}

export interface Product {
  title: string;
  subCategory: ProductSubCategory[];
  photo: string | StaticImageData;
}

export interface NavLink {
  path: string;
  label: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface Milestone {
  title: string;
  description: string;
}


export interface Culture {
  image: string | StaticImageData;
  quote: string;
  name: string;
  title: string;
}

export interface SocialLink {
  href: string;
  icon: IconType;
  label: string;
}

export interface ContactInfo {
  id: string;
  label: string;
  value: string | string[];
  icon: IconType;
  type: "text" | "phone" | "email";
}

export interface MissionVision {
  title: string;
  description: string;
  icon: ReactElement;
}

export interface Value {
  title: string;
  icon: ReactElement;
  description: string;
}

export interface Service {
  title: string;
  icon: ReactElement;
  description: string;
}

export type ServiceStep = {
  title: string;
  description: string;
};

export interface ServiceDetail {
  slug: string;
  title: string;
  summary: string;
  icon: IconType;
  description: string[];
  highlights: string[];
  process: ServiceStep[];
  relatedSlugs: string[];
}

export type BlogContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] };

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  /** ISO date (YYYY-MM-DD). */
  publishedAt: string;
  readingTime: string;
  image: string | StaticImageData;
  imageAlt: string;
  /** Demo posts are clearly labelled as sample content in the UI. */
  isDemo: boolean;
  content: BlogContentBlock[];
}

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

export type CtaLink = {
  label: string;
  href: string;
};

export type RelatedItem = {
  title: string;
  description?: string;
  href: string;
  meta?: string;
};

export type EmptyStateProps = {
  title: string;
  description: string;
  icon?: ReactNode;
  action?: CtaLink;
  secondaryAction?: CtaLink;
  headingLevel?: "h2" | "h3";
  className?: string;
};

export type PageHeaderProps = {
  title: string;
  description?: string;
  eyebrow?: string;
  breadcrumbs?: BreadcrumbItem[];
  children?: ReactNode;
  className?: string;
};

export type ContentSectionProps = {
  id?: string;
  title?: string;
  description?: string;
  tone?: "default" | "muted";
  className?: string;
  children: ReactNode;
};

export type RelatedContentProps = {
  title: string;
  description?: string;
  items: RelatedItem[];
  className?: string;
};

export interface Capability {
  icon: ReactNode | IconType;
  title: string;
  description: string;
}

export interface MerchandisingAbout {
  icon: string; // emoji for simplicity
  title: string;
  description: string;
}

export interface Step {
  title: string;
  icon: ReactElement;
}
export interface BannerSectionProps {
  image: StaticImageData | string;
  title: ReactNode;
  subtitle?: string;
  titleAs?: "h1" | "h2";
  buttons?: PolymorphicButtonProps[];
  overlayOpacity?: number;
  minHeight?: string;
  breadcrumbs?: BreadcrumbItem[];
  imageAlt?: string;
  priority?: boolean;
}

export type CapabilityItem = {
  title: string;
  description?: string;
  icon?: ReactNode | IconType;
};

export type showcaseSectionProps = {
  id?: string;
  title: string;
  subtitle?: string;
  capabilities: CapabilityItem[];
  className?: string;
  capabilitiesClassName?: string;
};
export type SectionHeaderProps = {
  title: string;
  subtitle?: string;
  className?: string;
};

export interface PolymorphicButtonProps {
  href?: string;
  onClick?: () => void;
  text: string;
  icon?: IconType;
  variant?: "solid" | "outline" | "gradient";
  color?: "primary" | "info";
  ariaLabel?: string;
  isSubmitting?: boolean;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}