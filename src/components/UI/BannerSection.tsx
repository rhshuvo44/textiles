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
          alt={typeof title === "string" ? title : "Banner image"}
          fill
          priority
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
        {/* Title */}
        <Heading
          className="banner-title text-xl sm:text-4xl md:text-5xl lg:text-6xl font-playfair font-extrabold mb-4 drop-shadow-lg animate-fadeIn"
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-delay="200"
        >
          {title}
        </Heading>

        {/* Subtitle */}
        {subtitle && (
          <p
            className="banner-subtitle text-md sm:text-lg md:text-xl font-rubik mb-6"
            data-aos="fade-up"
            data-aos-duration="1200"
            data-aos-delay="400"
          >
            {subtitle}
          </p>
        )}

        {/* Buttons */}
        {buttons.length > 0 && (
          <div
            className="flex w-full flex-wrap items-center justify-center gap-4 sm:flex-col md:flex-row md:gap-6"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="500"
          >
            {buttons.map((btn, idx) => (
              <PolymorphicButton
                key={idx}
                href={btn.href}
                text={btn.text}
                icon={btn.icon}
                variant={btn.variant}
                color={btn.color}
                ariaLabel={btn.ariaLabel}
                className={`font-rubik ${btn.className || ""}`}
                isSubmitting={btn.isSubmitting || false}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default BannerSection;
