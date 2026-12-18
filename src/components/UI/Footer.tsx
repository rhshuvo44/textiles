import { navLinks } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import Link from "next/link";
import ContactList from "./ContactList";
import SocialLinks from "./SocialLinks";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <>
      {/* Main Footer */}
      <footer className="bg-neutral text-neutral-content p-10">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Quick Links */}
          <div>
            <h3 className="font-playfair text-xl sm:text-2xl font-bold mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2 font-rubik">
              {navLinks?.map((link) => (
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
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-playfair text-xl sm:text-2xl font-bold mb-4">
              Contact
            </h3>
            <ContactList variant="simple" />
          </div>

          {/* Social Links */}
          <div>
            <h3 className="font-playfair text-xl sm:text-2xl font-bold mb-4">
              Follow Us
            </h3>
            <SocialLinks />
          </div>
        </div>
      </footer>

      {/* Footer Bottom */}
      <footer className="bg-neutral text-neutral-content border-t border-slate-600 flex flex-col sm:flex-row items-center justify-center gap-2 px-6 py-4 text-center font-rubik">
        <p>
          Copyright © {year} — Designed By{" "}
          <span className="font-playfair font-semibold">
            {siteConfig.branding.designerName}
          </span>
          .
        </p>
      </footer>
    </>
  );
};

export default Footer;
