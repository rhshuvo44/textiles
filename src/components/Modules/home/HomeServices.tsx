import ShowcaseSection from "@/components/UI/ShowcaseSection";
import { services } from "@/content";

const HomeServices = () => {
  return (
    <ShowcaseSection
      id="services"
      title="What We Offer"
      subtitle="Explore our premium services and solutions"
      capabilities={services}
      capabilitiesClassName="lg:grid-cols-4"
    />
  );
};

export default HomeServices;
