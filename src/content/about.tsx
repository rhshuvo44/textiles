import image from "@/assets/image/companyOverView.jpg";
import image1 from "@/assets/image/companyOverView1.jpg";
import image2 from "@/assets/image/companyOverView2.jpg";
import department from "@/assets/image/ST&A Document/Department of textile.jpg";
import ERC from "@/assets/image/ST&A Document/ERC.jpg";
import Fire from "@/assets/image/ST&A Document/Fire License.jpg";
import NCCI from "@/assets/image/ST&A Document/NCCI.jpg";
import team1 from "@/assets/image/team/1.jpg";
import team2 from "@/assets/image/team/2.jpg";
import team3 from "@/assets/image/team/3.jpg";
import team4 from "@/assets/image/team/4.jpg";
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

export const milestones: Milestone[] = [
  {
    title: "2023",
    description:
      "Founded with a vision to redefine knit garments manufacturing",
  },
  {
    title: "2024",
    description: "Expanded to global export markets across EU & Asia",
  },
  {
    title: "2025",
    description: "Launched AI-powered design and eco-friendly initiatives",
  },
];

export const teamMembers: TeamMember[] = [
  {
    name: "Ripon",
    role: "CEO & Founder",
    image: team1,
    bio: "Aminul brings over 15 years of expertise in knit garment production and strategic leadership.",
    social: {
      facebook: "https://facebook.com",
      twitter: "https://twitter.com",
      linkedin: "https://linkedin.com",
      instagram: "https://instagram.com",
    },
  },
  {
    name: "Hossain",
    role: "Head of Design",
    image: team2,
    bio: "Leading design innovation, Farzana ensures each product blends aesthetics with market trends.",
    social: {
      facebook: "https://facebook.com",
      twitter: "https://twitter.com",
      linkedin: "https://linkedin.com",
      instagram: "https://instagram.com",
    },
  },
  {
    name: "Shuvo",
    role: "CEO & Founder",
    image: team3,
    bio: "Aminul brings over 15 years of expertise in knit garment production and strategic leadership.",
    social: {
      facebook: "https://facebook.com",
      twitter: "https://twitter.com",
      linkedin: "https://linkedin.com",
      instagram: "https://instagram.com",
    },
  },
  {
    name: "Farzana",
    role: "Head of Design",
    image: team4,
    bio: "Leading design innovation, Farzana ensures each product blends aesthetics with market trends.",
    social: {
      facebook: "https://facebook.com",
      twitter: "https://twitter.com",
      linkedin: "https://linkedin.com",
      instagram: "https://instagram.com",
    },
  },
];

export const certifications: Certification[] = [
  {
    name: "Department of textile",
    image: department,
  },
  {
    name: "ERC",
    image: ERC,
  },
  {
    name: "Fire License",
    image: Fire,
  },
  {
    name: "NCCI",
    image: NCCI,
  },
];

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
