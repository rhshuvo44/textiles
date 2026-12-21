import banner from "@/assets/image/banner/investor-relations.jpg";
import BannerSection from "@/components/UI/BannerSection";

const AboutBanner = () => {
  return (
    <BannerSection
      image={banner}
      title={
        <>
          Knit Garment Manufacturing{" "}
          <span className="text-primary">Built Around Your Collection</span>
        </>
      }
      subtitle="From design development and sampling to production and export coordination — see how we work with apparel buyers."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      buttons={[
        {
          text: "Explore Our Values",
          href: "#valuesCommitment",
        },
      ]}
    />
  );
};

export default AboutBanner;
