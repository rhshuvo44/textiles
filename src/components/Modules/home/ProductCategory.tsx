"use client";
import SectionHeader from "@/components/UI/SectionHeader";
import SliderControl from "@/components/UI/SliderControl";
import { productGallery } from "@/content";
import { slugify } from "@/utils/slugify";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import "swiper/css";
import { A11y, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";

const ProductCategory = () => {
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
    <div className="px-4 py-10 md:px-10">
      <SectionHeader
        title="Product Categories"
        subtitle="Explore our wide range of products"
      />

      <div className="relative" data-aos="fade-up">
        <Swiper
          aria-label="Product categories carousel"
          autoplay={
            prefersReducedMotion
              ? false
              : { delay: 3500, disableOnInteraction: false }
          }
          loop={true}
          modules={[A11y, Autoplay]}
          a11y={{ enabled: true }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          spaceBetween={15}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
            1280: { slidesPerView: 5 },
          }}
        >
          {productGallery.map(({ title, photo }, index) => {
            const slug = slugify(title);

            return (
              <SwiperSlide key={index}>
                <Link
                  href={`/gallery/${slug}/`}
                  aria-label={`View ${title} gallery`}
                  className="group block h-72 overflow-hidden shadow-md transition-shadow duration-300 hover:shadow-xl"
                >
                  <div className="relative h-full w-full">
                    <Image
                      src={photo}
                      alt=""
                      width={400}
                      height={400}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                      <h3 className="text-white text-xl font-semibold">
                        {title}
                      </h3>
                    </div>
                  </div>
                </Link>
              </SwiperSlide>
            );
          })}
        </Swiper>

        {!prefersReducedMotion && (
          <SliderControl
            paused={isPaused}
            onToggle={toggleAutoplay}
            label="product categories carousel"
            className="absolute bottom-2 right-2 z-20"
          />
        )}
      </div>
    </div>
  );
};

export default ProductCategory;
