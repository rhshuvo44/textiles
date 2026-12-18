import type { NavLink } from "@/types";

/**
 * Primary navigation shared by the desktop header, mobile menu and footer.
 */
export const navLinks: NavLink[] = [
  { path: "/", label: "Home" },
  { path: "/about", label: "About Us" },
  { path: "/merchandising", label: "Merchandising" },
  { path: "/customers", label: "Our Customers" },
  { path: "/career", label: "Career" },
  { path: "/gallery", label: "Gallery" },
  { path: "/contact", label: "Contact" },
];
