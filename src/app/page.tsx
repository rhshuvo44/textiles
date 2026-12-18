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
  title: "Home",
  description: "Ready made Garment Manufacturer (factory)",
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
