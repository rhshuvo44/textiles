import Breadcrumbs from "@/components/UI/Breadcrumbs";
import PolymorphicButton from "@/components/UI/PolymorphicButton";
import { BannerSectionProps } from "@/types";
import Image from "next/image";

const BannerSection = ({
  image,
  title,
  subtitle,
  titleAs = "h1",
  buttons = [], // Array of buttons [{text, href, variant, color, icon, ariaLabel}]
  overlayOpacity = 0.65,
  minHeight = "md:min-h-screen",
  breadcrumbs,
  imageAlt = "",
  priority = true,
}: BannerSectionProps) => {
  const Heading = titleAs;

  return (
    <section
      className={`relative w-full min-w-0 min-h-[70vh] ${minHeight} overflow-hidden flex items-center justify-center text-white`}
    >
      {/* Background wrapper */}
      <div className="absolute inset-0">
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority={priority}
          sizes="100vw"
          className="object-cover hero-image"
        />

        {/* Overlay */}
        <div
          className={`absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70`}
          style={{ opacity: overlayOpacity }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-3xl px-4 text-center flex flex-col items-center justify-center">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <Breadcrumbs
            items={breadcrumbs}
            tone="onDark"
            className="mb-5 [&>ol]:justify-center"
          />
        )}

        {/* Title */}
        <Heading className="font-playfair text-3xl sm:text-5xl md:text-6xl font-bold mb-4 banner-title">
          {title}
        </Heading>

        {/* Subtitle */}
        {subtitle && (
          <p className="font-rubik text-base sm:text-xl mb-8 max-w-2xl banner-subtitle">
            {subtitle}
          </p>
        )}

        {/* Buttons */}
        {buttons.length > 0 && (
          <div className="flex flex-wrap justify-center gap-4">
            {buttons.map((button, index) => (
              <PolymorphicButton
                key={button.href || button.text || index}
                {...button}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default BannerSection;
