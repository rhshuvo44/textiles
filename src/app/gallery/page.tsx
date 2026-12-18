import GalleryHero from "@/components/Modules/gallery/GalleryHero";
import GallerySection from "@/components/Modules/gallery/GallerySection";
import { createMetadata } from "@/lib/seo";
import type { Metadata } from "next";
export const metadata: Metadata = createMetadata({
  title: "Gallery",
  description: "Ready made Garment Manufacturer (factory)",
  path: "/gallery",
});
const GalleryPage = () => {
  return (
    <>
      <GalleryHero />
      <GallerySection />
    </>
  );
};

export default GalleryPage;
