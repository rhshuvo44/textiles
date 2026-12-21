import CaseStudies from "@/components/Modules/customers/CaseStudies";
import CTA from "@/components/Modules/customers/CTA";
import CustomerBanner from "@/components/Modules/customers/CustomerBanner";
import OurCustomers from "@/components/Modules/customers/FeaturedCustomers";
import PartnerSlide from "@/components/UI/PartnerSlide";
import { createMetadata } from "@/lib/seo";
import type { Metadata } from "next";
export const metadata: Metadata = createMetadata({
  title: "Customers",
  description:
    "Explore how we work with apparel buyers and where verified customer references and case studies will be published.",
  path: "/customers/",
});
const CustomerPage = () => {
  return (
    <>
      <CustomerBanner />
      <OurCustomers />
      <PartnerSlide />
      <CaseStudies />
      <CTA />
    </>
  );
};

export default CustomerPage;
