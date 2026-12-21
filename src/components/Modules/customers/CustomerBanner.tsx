import banner from "@/assets/image/banner/textile_main_image.jpg";
import BannerSection from "@/components/UI/BannerSection";

const CustomerBanner = () => {
  return (
    <BannerSection
      image={banner}
      title={
        <>
          Built on Collaboration with{" "}
          <span className="text-primary">Apparel Buyers & Partners</span>
        </>
      }
      subtitle="We support brands, retailers, and sourcing teams with knit garment development, production, and export coordination."
      buttons={[
        {
          text: "Clients & Partners",
          href: "/clients/",
          ariaLabel: "Learn about working with our clients and partners",
        },
        {
          text: "Contact Us",
          href: "/contact/",
          variant: "outline",
          ariaLabel: "Go to the contact page",
        },
      ]}
    />
  );
};

export default CustomerBanner;
