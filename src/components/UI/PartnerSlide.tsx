"use client";

import "swiper/css";
import { A11y, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";

import { featuredCustomers } from "@/content";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import Image from "next/image";
import { useRef, useState } from "react";
import SectionHeader from "./SectionHeader";
import SliderControl from "./SliderControl";

const PartnerSlide = () => {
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

  // Verified client logos are added to `featuredCustomers` by the site owner.
  // Until then the section is intentionally not rendered, so generic placeholder
  // logos are never presented as real clients.
  if (featuredCustomers.length === 0) return null;

  return (
    <section className="scroll-mt-24 p-5 md:p-10 bg-base-200" id="partners">
      <div className="text-center" data-aos="fade-up">
        <SectionHeader
          title="Our Clients & Partners"
          subtitle="Verified client and partner names published with permission"
        />
        <div className="relative">
          <Swiper
            aria-label="Client and partner logos carousel"
            autoplay={
              prefersReducedMotion
                ? false
                : { delay: 4000, disableOnInteraction: false }
            }
            loop={true}
            spaceBetween={20}
            modules={[A11y, Autoplay]}
            a11y={{ enabled: true }}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            breakpoints={{
              320: {
                slidesPerView: 2,
              },
              640: {
                slidesPerView: 3,
              },
              768: {
                slidesPerView: 4,
              },
              1024: {
                slidesPerView: 5,
              },
            }}
          >
            {featuredCustomers.map((slide, index) => (
              <SwiperSlide
                key={index}
                className="flex items-center justify-center"
              >
                <div className="w-full h-32 sm:h-40 flex items-center justify-center bg-white rounded-lg shadow-md transition-transform hover:scale-105 duration-300 p-4">
                  <Image
                    src={slide.logo}
                    alt={`${slide.name} logo`}
                    width={150}
                    height={150}
                    loading="lazy"
                    decoding="async"
                    className="object-contain h-full w-full"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {!prefersReducedMotion && (
            <SliderControl
              paused={isPaused}
              onToggle={toggleAutoplay}
              label="partner logos carousel"
              className="absolute bottom-2 right-2 z-20"
            />
          )}
        </div>
      </div>
    </section>
  );
};

export default PartnerSlide;
