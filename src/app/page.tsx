import Banner from "@/components/Modules/home/Banner";
import Capabilities from "@/components/Modules/home/Capabilities";
import HomeServices from "@/components/Modules/home/HomeServices";
import OfficeContacts from "@/components/Modules/home/OfficeContacts";
import ProductCategory from "@/components/Modules/home/ProductCategory";
import WhyChooseUs from "@/components/Modules/home/WhyChouseUs";
import PartnerSlide from "@/components/UI/PartnerSlide";
import { createMetadata } from "@/lib/seo";
import type { Metadata } from "next";
export const metadata: Metadata = createMetadata({
  title: "Knit Garment Manufacturing & Export",
  description:
    "Explore knit garment manufacturing, design development, wholesale export, and yarn supply services for apparel buyers.",
  path: "/",
});
export default function Home() {
  return (
    <>
      <Banner />
      <HomeServices />
      <Capabilities />
      <WhyChooseUs />
      <ProductCategory />
      <PartnerSlide />
      <OfficeContacts />
    </>
  );
}
