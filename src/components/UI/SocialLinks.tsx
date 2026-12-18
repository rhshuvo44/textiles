import { socialLinks } from "@/config/social";

type SocialLinksProps = {
  className?: string;
  linkClassName?: string;
  iconSize?: number;
};

/**
 * Renders the configured social profiles. Used by the footer and office
 * contact section so links and accessibility labels stay consistent.
 */
export default function SocialLinks({
  className = "flex space-x-4 text-2xl",
  linkClassName = "hover:text-primary transition-colors hover:scale-110 duration-300",
  iconSize = 24,
}: SocialLinksProps) {
  return (
    <div className={className}>
      {socialLinks.map(({ href, icon: Icon, label }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className={linkClassName}
        >
          <Icon size={iconSize} />
        </a>
      ))}
    </div>
  );
}
