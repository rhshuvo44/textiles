import type { NavLink } from "@/types";

/**
 * Primary navigation shared by the desktop header and mobile menu.
 * Paths use trailing slashes to match the static export configuration.
 */
export const navLinks: NavLink[] = [
  { path: "/", label: "Home" },
  { path: "/about/", label: "About" },
  { path: "/services/", label: "Services" },
  { path: "/products/", label: "Products" },
  { path: "/blog/", label: "Blog" },
  { path: "/contact/", label: "Contact" },
];

export type FooterLinkGroup = {
  title: string;
  links: NavLink[];
};

/**
 * Secondary pages linked from the footer so the primary header stays concise.
 */
export const footerLinkGroups: FooterLinkGroup[] = [
  {
    title: "Company",
    links: [
      { path: "/about/", label: "About Us" },
      { path: "/manufacturing-process/", label: "Manufacturing Process" },
      { path: "/sustainability/", label: "Sustainability" },
      { path: "/quality-control/", label: "Quality Control" },
      { path: "/certifications/", label: "Certifications" },
      { path: "/clients/", label: "Clients & Partners" },
    ],
  },
  {
    title: "Explore",
    links: [
      { path: "/services/", label: "Services" },
      { path: "/products/", label: "Products" },
      { path: "/merchandising/", label: "Merchandising" },
      { path: "/gallery/", label: "Gallery" },
      { path: "/customers/", label: "Customers" },
      { path: "/career/", label: "Career" },
      { path: "/blog/", label: "Blog" },
    ],
  },
];
