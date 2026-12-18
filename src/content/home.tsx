import banner from "@/assets/image/banner/banner.jpg";
import banner1 from "@/assets/image/banner/banner1.jpg";
import banner2 from "@/assets/image/banner/banner2.jpg";
import type { Banner, Capability, Service } from "@/types";
import { BiGlobe, BiLeaf } from "react-icons/bi";
import {
  FaTruckLoading,
} from "react-icons/fa";
import { FcFactory } from "react-icons/fc";
import { GiClothes, GiCottonFlower } from "react-icons/gi";
import { LuPackageCheck } from "react-icons/lu";
import { MdDesignServices } from "react-icons/md";

export const homeBanner: Banner[] = [
  {
    src: banner,
    title: "Trusted Garment Exporters Worldwide",
    description: "Excellence in every stitch — from concept to delivery.",
  },
  {
    src: banner1,
    title: "Global Textile & Apparel Solutions",
    description: "Supplying premium garments and fabrics for leading brands.",
  },
  {
    src: banner2,
    title: "Where Quality Meets Fashion",
    description: "Empowering businesses with world-class textile innovation.",
  },
];

export const services: Service[] = [
  {
    title: "Knit Garments Manufacturer & Exporter",
    icon: <GiClothes size={48} className="text-primary" />,
    description: "Premium quality knitwear tailored for global markets.",
  },
  {
    title: "Custom Fashion Design & Development",
    icon: <MdDesignServices size={48} className="text-primary" />,
    description: "Create unique fashion lines with our expert designers.",
  },
  {
    title: "Wholesale & Export",
    icon: <FaTruckLoading size={48} className="text-primary" />,
    description: "Reliable bulk supply with international shipping.",
  },
  {
    title: "Yarn Wholesaler",
    icon: <GiCottonFlower size={48} className="text-primary" />,
    description: "Supplying top-grade yarn for all textile needs.",
  },
];

export const capabilities: Capability[] = [
  {
    icon: <FcFactory className="w-10 h-10" />,
    title: "State-of-the-Art Manufacturing",
    description:
      "Cutting-edge machinery & processes ensuring top-tier quality.",
  },
  {
    icon: <BiLeaf className="w-10 h-10 text-green-500" />,
    title: "Eco-Friendly & Sustainable",
    description: "Committed to ethical practices and green production.",
  },
  {
    icon: <LuPackageCheck className="w-10 h-10 text-blue-500" />,
    title: "Customization & Bulk Orders",
    description: "Tailored solutions for brands and high-volume needs.",
  },
  {
    icon: <BiGlobe className="w-10 h-10 text-indigo-500" />,
    title: "Global Distribution",
    description: "Efficient worldwide shipping & logistic solutions.",
  },
];
