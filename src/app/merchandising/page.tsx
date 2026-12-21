import FAQ from "@/components/Modules/merchandising/FAQ";
import MerchandisingAbout from "@/components/Modules/merchandising/MerchandisingAbout";
import MerchandisingBanner from "@/components/Modules/merchandising/MerchandisingBanner";
import MerchandisingProcess from "@/components/Modules/merchandising/MerchandisingProcess";
import ProductCategory from "@/components/Modules/merchandising/ProductCategory";
import RequestAQuote from "@/components/Modules/merchandising/RequestAQuote";
import { createMetadata } from "@/lib/seo";
import type { Metadata } from "next";
export const metadata: Metadata = createMetadata({
  title: "Merchandising",
  description:
    "Learn about our merchandising workflow for knit garment orders, from sourcing and sampling to production and shipment coordination.",
  path: "/merchandising/",
});
const MerchandisingPage = () => {
  return (
    <>
      {/* Hero Section */}
      <MerchandisingBanner />

      {/* About Merchandising */}
      <MerchandisingAbout />

      {/* Product Categories */}

      <ProductCategory />
      {/* Merchandising Process */}
      <MerchandisingProcess />

      {/* Request a Quote */}
      <RequestAQuote />

      <FAQ />
    </>
  );
};

export default MerchandisingPage;
