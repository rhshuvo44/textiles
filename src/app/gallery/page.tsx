import GalleryHero from "@/components/Modules/gallery/GalleryHero";
import GallerySection from "@/components/Modules/gallery/GallerySection";
import { createMetadata } from "@/lib/seo";
import type { Metadata } from "next";
export const metadata: Metadata = createMetadata({
  title: "Gallery",
  description:
    "Browse sample images from our knit garment product range across T-shirts, polos, tank tops, cargo pants, and sweatshirts.",
  path: "/gallery/",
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
