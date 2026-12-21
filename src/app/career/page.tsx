import CareerHero from "@/components/Modules/career/CareerHero";
import Culture from "@/components/Modules/career/Culture";
import HowWeHire from "@/components/Modules/career/HowWeHire";
import JobOpenings from "@/components/Modules/career/JobOpenings";
import WhyWorkWithUs from "@/components/Modules/career/WhyWorkWithUs";
import { createMetadata } from "@/lib/seo";
import type { Metadata } from "next";
export const metadata: Metadata = createMetadata({
  title: "Career",
  description:
    "Learn about working with our team, our hiring process, and how to get in touch about future opportunities.",
  path: "/career/",
});
const CareerPage = () => {
  return (
    <div className="">
      {/* Hero Section */}
      <CareerHero />
      {/* Why Work With Us */}
      <WhyWorkWithUs />

      {/* Job Openings */}
      <JobOpenings />

      {/* How We Hire */}
      <HowWeHire />

      {/* Testimonials & Culture */}
      <Culture />
    </div>
  );
};

export default CareerPage;
