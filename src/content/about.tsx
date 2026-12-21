import image from "@/assets/image/companyOverView.jpg";
import image1 from "@/assets/image/companyOverView1.jpg";
import image2 from "@/assets/image/companyOverView2.jpg";
import type {
  Certification,
  Milestone,
  MissionVision,
  TeamMember,
  Value,
} from "@/types";
import {
  FaBalanceScale,
  FaBullseye,
  FaCheckCircle,
  FaEye,
  FaFlask,
  FaLeaf,
  FaLightbulb,
  FaSmile,
} from "react-icons/fa";

export const galleryImages = [image, image1, image2];

/**
 * Only verified company milestones belong here. The previous entries included
 * unconfirmed founding dates and capability claims, so they were removed.
 */
export const milestones: Milestone[] = [];

/**
 * Only verified team profiles belong here. The previous placeholder portraits
 * and mismatched names/bios were removed so they are not presented as real
 * company information.
 */
export const teamMembers: TeamMember[] = [];

/**
 * Only verified certification documents belong here. The previous sample
 * images were unrelated historical documents and were removed.
 */
export const certifications: Certification[] = [];

export const missionVision: MissionVision[] = [
  {
    title: "Our Mission",
    description:
      "To deliver high-quality knit garments by blending craftsmanship with cutting-edge technology, while empowering our workforce and ensuring customer satisfaction at every step.",
    icon: <FaBullseye className="text-primary text-3xl shrink-0" />,
  },
  {
    title: "Our Vision",
    description:
      "To be a global leader in sustainable textile manufacturing — committed to eco-friendly practices, ethical production, and innovation that shapes the future of fashion.",
    icon: <FaEye className="text-primary text-3xl shrink-0" />,
  },
];

export const values: Value[] = [
  {
    title: "Quality Assurance",
    icon: <FaCheckCircle className="text-primary text-3xl shrink-0" />,
    description:
      "Strict quality control from sourcing to delivery to ensure perfection in every stitch.",
  },
  {
    title: "Sustainability & Eco-Friendly",
    icon: <FaLeaf className="text-green-600 text-3xl shrink-0" />,
    description:
      "We prioritize eco-conscious materials and processes for a greener future.",
  },
  {
    title: "Innovation & Customization",
    icon: <FaLightbulb className="text-yellow-500 text-3xl shrink-0" />,
    description:
      "Tailored solutions and cutting-edge designs to match modern fashion needs.",
  },
  {
    title: "Research & Development",
    icon: <FaFlask className="text-indigo-500 text-3xl shrink-0" />,
    description: "Constantly experimenting to create trendsetting garments.",
  },
  {
    title: "Customer Satisfaction",
    icon: <FaSmile className="text-rose-500 text-3xl shrink-0" />,
    description:
      "We listen, adapt, and serve — ensuring happy clients across the globe.",
  },
  {
    title: "Ethical Manufacturing",
    icon: <FaBalanceScale className="text-primary text-3xl shrink-0" />,
    description:
      "Fair wages, safe work environments, and integrity in every process.",
  },
];
