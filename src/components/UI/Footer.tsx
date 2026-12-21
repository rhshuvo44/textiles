import { footerLinkGroups } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import Link from "next/link";
import ContactList from "./ContactList";
import SocialLinks from "./SocialLinks";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <>
      {/* Single footer landmark holds both the main footer and bottom bar */}
      <footer className="bg-neutral text-neutral-content">
        <div className="px-6 py-10 md:px-10">
          <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 lg:grid-cols-4">
            {footerLinkGroups.map((group) => (
              <nav key={group.title} aria-label={group.title}>
                <h2 className="font-playfair text-xl sm:text-2xl font-bold mb-4">
                  {group.title}
                </h2>
                <ul className="space-y-2 font-rubik">
                  {group.links.map((link) => (
                    <li key={link.path}>
                      <Link
                        href={link.path}
                        className="link link-hover transition-colors hover:text-primary"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}

            {/* Contact Info */}
            <div>
              <h2 className="font-playfair text-xl sm:text-2xl font-bold mb-4">
                Contact
              </h2>
              <ContactList variant="simple" />
              <Link
                href="/contact/"
                className="link link-hover mt-3 inline-block font-rubik text-sm transition-colors hover:text-primary"
              >
                Send us a message
              </Link>
            </div>

            {/* Social Links */}
            <div>
              <h2 className="font-playfair text-xl sm:text-2xl font-bold mb-4">
                Follow Us
              </h2>
              <SocialLinks />
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="bg-neutral text-neutral-content border-t border-slate-600 flex flex-col sm:flex-row items-center justify-center gap-x-4 gap-y-2 px-6 py-4 text-center font-rubik">
          <p>
            Copyright © {year} — Designed By{" "}
            <span className="font-playfair font-semibold">
              {siteConfig.branding.designerName}
            </span>
            .
          </p>
          <nav aria-label="Legal" className="flex items-center gap-3">
            <Link
              href="/privacy-policy/"
              className="link link-hover transition-colors hover:text-primary"
            >
              Privacy Policy
            </Link>
            <span aria-hidden="true">·</span>
            <Link
              href="/contact/"
              className="link link-hover transition-colors hover:text-primary"
            >
              Contact
            </Link>
          </nav>
        </div>
      </footer>
    </>
  );
};

export default Footer;
