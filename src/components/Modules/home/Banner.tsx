"use client";
import { FaLongArrowAltRight, FaPhone } from "react-icons/fa";
import "swiper/css/pagination";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";

import { homeBanner } from "@/content";
import SliderControl from "@/components/UI/SliderControl";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { A11y, Autoplay, Pagination } from "swiper/modules";
import BannerSection from "@/components/UI/BannerSection";
import { useRef, useState } from "react";

const Banner = () => {
  const swiperRef = useRef<SwiperType | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  const toggleAutoplay = () => {
    const swiper = swiperRef.current;
    if (!swiper?.autoplay) return;

    if (isPaused) {
      swiper.autoplay.start();
      setIsPaused(false);
    } else {
      swiper.autoplay.stop();
      setIsPaused(true);
    }
  };

  return (
    <div className="relative">
      <h1 className="sr-only">
        Textiles &amp; Apparel — Trusted Garment Exporters Worldwide
      </h1>
      <Swiper
        role="region"
        aria-label="Home page banner carousel"
        autoplay={
          prefersReducedMotion
            ? false
            : {
                delay: 5000,
                disableOnInteraction: false,
              }
        }
        loop={true}
        pagination={{
          dynamicBullets: true,
          clickable: true,
          renderBullet: (index, className) =>
            `<span class="${className} custom-pagination">${index + 1}</span>`,
        }}
        speed={800}
        modules={[A11y, Pagination, Autoplay]}
        a11y={{ enabled: true }}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
      >
        {homeBanner.map(({ src, title, description }, index) => (
          <SwiperSlide key={index}>
            <BannerSection
              image={src}
              title={title}
              titleAs="h2"
              subtitle={description}
              buttons={[
                {
                  text: "Contact Us",
                  href: "/contact/",
                  variant: "outline",
                  color: "primary",
                  icon: FaPhone,
                  ariaLabel: "Contact page",
                  className:
                    "!border-white !text-white hover:!bg-white hover:!text-[#111827]",
                },
                {
                  text: "Our Services",
                  href: "#services",
                  variant: "solid",
                  color: "primary",
                  icon: FaLongArrowAltRight,
                  ariaLabel: "Jump to our services",
                },
              ]}
            />
          </SwiperSlide>
        ))}
      </Swiper>

      {!prefersReducedMotion && (
        <SliderControl
          paused={isPaused}
          onToggle={toggleAutoplay}
          label="banner carousel"
          className="absolute bottom-4 right-4 z-20"
        />
      )}
    </div>
  );
};

export default Banner;
