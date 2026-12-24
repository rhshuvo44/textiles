"use client";

import { navLinks } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
  const pathname = usePathname();
  // Store the route where the mobile menu was opened so navigation closes it
  // without a route-change effect.
  const [openOnPath, setOpenOnPath] = useState<string | null>(null);
  const isMenuOpen = openOnPath === pathname;
  const headerRef = useRef<HTMLElement>(null);

  const isActive = (path: string) => {
    // Keep the root route as "/" so it does not normalize to an empty string
    // that matches every pathname via startsWith("/").
    const normalizedPath = pathname === "/" ? "/" : pathname.replace(/\/$/, "");
    const normalizedHref = path === "/" ? "/" : path.replace(/\/$/, "");

    return normalizedHref === "/"
      ? normalizedPath === "/"
      : normalizedPath === normalizedHref ||
          normalizedPath.startsWith(`${normalizedHref}/`);
  };

  const closeMenu = () => setOpenOnPath(null);
  const toggleMenu = () =>
    setOpenOnPath((current) => (current === pathname ? null : pathname));

  // Escape closes the menu and clicking outside the header dismisses it.
  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenOnPath(null);
    };

    const handlePointerDown = (event: MouseEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setOpenOnPath(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
    };
  }, [isMenuOpen]);

  return (
    <header
      ref={headerRef}
      className="navbar bg-base-100 fixed top-0 left-0 w-full z-50 md:px-10"
    >
      <div className="navbar-start">
        <button
          type="button"
          className="btn btn-ghost px-2 lg:hidden"
          aria-label={
            isMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={toggleMenu}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            className="inline-block h-5 w-5 stroke-current"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>

        <ul
          id="mobile-navigation"
          className={`${
            isMenuOpen ? "flex" : "hidden"
          } menu menu-sm absolute left-2 top-16 z-50 w-56 rounded-box bg-base-100 p-2 font-rubik shadow-lg`}
        >
          {navLinks.map((link) => (
            <li key={link.path} className="px-1">
              <Link
                href={link.path}
                onClick={closeMenu}
                aria-current={isActive(link.path) ? "page" : undefined}
                className={`
        transition-colors duration-300
        font-bold
        ${isActive(link.path) ? "active" : ""}
      `}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link href="/" aria-label={`${siteConfig.branding.logoText} home`}>
          <span className="text-xl font-bold text-primary font-playfair">
            {siteConfig.branding.logoText}
          </span>
          {/* <Image src={logo} alt="logo" width={220} height={220} /> */}
        </Link>
      </div>

      <nav className="navbar-center hidden lg:flex" aria-label="Primary">
        <ul className="menu menu-horizontal px-1 font-rubik">
          {navLinks.map((link) => (
            <li key={link.path} className="px-1">
              <Link
                href={link.path}
                aria-current={isActive(link.path) ? "page" : undefined}
                className={`
        transition-colors duration-300
        font-bold
    ${isActive(link.path) ? "active" : ""}
      `}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="navbar-end gap-2">
        <ThemeToggle />
      </div>
    </header>
  );
};

export default Navbar;
