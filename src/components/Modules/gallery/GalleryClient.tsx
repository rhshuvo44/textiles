"use client";
import Modal from "@/components/modal/Modal";
import Image from "next/image";
import { useState } from "react";

export default function GalleryClient({
  product,
}: {
  product: {
    title: string;
    subCategory: { title: string; photos: string[]; description?: string }[];
  };
}) {
  const [selectedSub, setSelectedSub] = useState<
    null | (typeof product.subCategory)[0]
  >(null);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {product.subCategory.map((sub, i) => (
          <button
            key={i}
            type="button"
            aria-label={`View images for ${sub.title}`}
            aria-haspopup="dialog"
            onClick={() => {
              setActiveIndex(0);
              setSelectedSub(sub);
            }}
            className="rounded-lg p-4 flex flex-col items-center shadow transition duration-300 hover:shadow-lg"
          >
            <Image
              src={sub.photos[0]}
              alt={sub.title}
              width={200}
              height={200}
              className="rounded object-cover"
              loading="lazy"
            />
            <span className="mt-2 text-center font-medium">{sub.title}</span>
          </button>
        ))}
      </div>

      <Modal
        isOpen={!!selectedSub}
        onClose={() => setSelectedSub(null)}
        ariaLabel={`${selectedSub?.title ?? "Product"} image gallery`}
      >
        {selectedSub && (
          <div className="bg-base-100 border rounded-lg overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Left: Images */}
              <div className="flex flex-col items-center justify-center p-4 gap-4">
                {/* Main Image */}
                <Image
                  src={selectedSub.photos[activeIndex]}
                  alt={selectedSub.title}
                  width={600}
                  height={600}
                  className="rounded-xl w-full h-[50vh] object-contain"
                  loading="lazy"
                />

                {/* Thumbnails */}
                <div className="flex gap-3 overflow-x-auto w-full">
                  {selectedSub.photos.map((photo, idx) => (
                    <button
                      key={idx}
                      type="button"
                      aria-pressed={activeIndex === idx}
                      aria-label={`Show ${selectedSub.title} image ${idx + 1}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`border-2 rounded-lg ${
                        activeIndex === idx
                          ? "border-primary-strong"
                          : "border-transparent"
                      }`}
                    >
                      <Image
                        src={photo}
                        alt={`${selectedSub.title} thumbnail ${idx + 1}`}
                        width={100}
                        height={100}
                        className="object-cover w-16 h-16 rounded-md"
                        loading="lazy"
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Right: Details */}
              <div className="flex flex-col justify-center p-4">
                <h2 className="text-2xl font-bold mb-4">
                  {selectedSub.title}
                </h2>
                <p className="text-base">
                  A detailed look at our &quot;{selectedSub.title}&quot;
                  product. It reflects both quality and comfort, ideal for
                  modern lifestyles.
                </p>
                {selectedSub.description && (
                  <p className="mt-4 text-sm">{selectedSub.description}</p>
                )}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
