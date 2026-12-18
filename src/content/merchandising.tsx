import type { FAQ, MerchandisingAbout, Step } from "@/types";
import {
  FaComments,
  FaDraftingCompass,
  FaIndustry,
  FaShieldAlt,
  FaTruck,
} from "react-icons/fa";

export const faqData: FAQ[] = [
  {
    question: "What is merchandising in the textile industry?",
    answer:
      "Merchandising in the textile industry involves selecting, planning, and promoting products to ensure that they meet consumer demand while maximizing sales and profit. It includes activities such as sourcing raw materials, product design, pricing, and managing inventory.",
  },
  {
    question: "How does product development work in merchandising?",
    answer:
      "Product development in merchandising involves designing and creating new products based on market trends and consumer needs. It includes choosing fabrics, colors, styles, and patterns, and ensuring that the final product aligns with the brand's image and target market.",
  },
  {
    question: "What is the role of fabric sourcing in merchandising?",
    answer:
      "Fabric sourcing is a crucial part of merchandising. It involves finding the right fabrics that fit the product design, budget, and quality standards. This step can involve working with suppliers and manufacturers to ensure fabric availability and timely delivery.",
  },
  {
    question: "How are pricing strategies determined in merchandising?",
    answer:
      "Pricing strategies are determined based on several factors, including production costs, competitive pricing, target market, and perceived value. Merchandisers analyze these factors to set a price that maximizes profit while staying competitive and attractive to customers.",
  },
];

export const merchandisingAbout: MerchandisingAbout[] = [
  {
    icon: "🧶",
    title: "Yarn Sourcing",
    description:
      "We source high-quality yarn from trusted global suppliers to ensure fabric excellence from the start.",
  },
  {
    icon: "🧵",
    title: "Knitting Fabric",
    description:
      "Utilizing advanced knitting techniques to produce a wide range of fabric types as per design requirements.",
  },
  {
    icon: "🎨",
    title: "Product Development",
    description:
      "Collaborating with clients to develop innovative, trend-forward products with technical precision.",
  },
  {
    icon: "💰",
    title: "Costing & Pricing",
    description:
      "We offer transparent and competitive pricing strategies to meet budget goals without compromising quality.",
  },
  {
    icon: "✅",
    title: "Quality Control",
    description:
      "Each stage of production is closely monitored to maintain top-notch quality standards and compliance.",
  },
  {
    icon: "🚚",
    title: "On-Time Shipment",
    description:
      "Strict adherence to timelines with efficient logistics ensures timely deliveries, every time.",
  },
];

export const steps: Step[] = [
  {
    title: "Consultation",
    icon: <FaComments className="text-white text-xl" />,
  },
  {
    title: "Design & Sampling",
    icon: <FaDraftingCompass className="text-white text-xl" />,
  },
  {
    title: "Sourcing & Production",
    icon: <FaIndustry className="text-white text-xl" />,
  },
  {
    title: "Quality Assurance",
    icon: <FaShieldAlt className="text-white text-xl" />,
  },
  {
    title: "Delivery",
    icon: <FaTruck className="text-white text-xl" />,
  },
];
