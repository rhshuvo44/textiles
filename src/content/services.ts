import type { ServiceDetail } from "@/types";
import { GiClothes, GiCottonFlower } from "react-icons/gi";
import { FaTruckLoading } from "react-icons/fa";
import { MdDesignServices } from "react-icons/md";

/**
 * Detailed service records used by the `/services/` pages.
 * Descriptions reuse verified copy from the existing site content.
 */
export const serviceDetails: ServiceDetail[] = [
  {
    slug: "knit-garments-manufacturer-exporter",
    title: "Knit Garments Manufacturer & Exporter",
    summary: "Premium quality knitwear tailored for global markets.",
    icon: GiClothes,
    description: [
      "We manufacture and export knit garments across a range of categories, including T-shirts, polo shirts, tank tops, cargo pants, and sweatshirts.",
      "Our merchandising workflow covers yarn sourcing, fabric knitting, product development, costing, quality control, and shipment coordination, giving buyers a single team to work with from development through delivery.",
    ],
    highlights: [
      "Product categories include T-shirt, Polo Shirt, Tank Top, Cargo Pant, and Sweat Shirt ranges.",
      "Fabric options include Single Jersey, Pique, Fleece, Rib, Waffle, Interlock, Mesh, and Thermal knits.",
      "Support from sampling and costing through quality checks and delivery.",
    ],
    process: [
      {
        title: "Brief & consultation",
        description:
          "Share your target styles, quantities, fabric preferences, and timeline so we can scope the requirement.",
      },
      {
        title: "Design & sampling",
        description:
          "We develop patterns and samples for your review before bulk production begins.",
      },
      {
        title: "Sourcing & production",
        description:
          "Yarn and fabric sourcing, knitting, and garment production are coordinated against the approved sample.",
      },
      {
        title: "Quality assurance & delivery",
        description:
          "Production is checked at defined stages before packing and scheduling shipment.",
      },
    ],
    relatedSlugs: [
      "custom-fashion-design-development",
      "wholesale-export",
      "yarn-wholesaler",
    ],
  },
  {
    slug: "custom-fashion-design-development",
    title: "Custom Fashion Design & Development",
    summary: "Create unique fashion lines with our expert designers.",
    icon: MdDesignServices,
    description: [
      "Work with our design and merchandising team to turn product ideas into production-ready knitwear.",
      "From fabric and silhouette selection through sampling, we help shape collections that fit your brand and target market.",
    ],
    highlights: [
      "Product development support across T-shirts, polos, loungewear, and activewear styles.",
      "Fabric and yarn guidance drawn from our existing knit fabric and yarn ranges.",
      "Sampling and review sessions before bulk production.",
    ],
    process: [
      {
        title: "Discovery & brief",
        description:
          "Align on your target customer, style direction, fabric preferences, and commercial requirements.",
      },
      {
        title: "Design & specification",
        description:
          "Develop the garment design, materials, and construction details needed for sampling.",
      },
      {
        title: "Sampling & review",
        description:
          "Review samples with your team and refine fit, fabric, and finishing before approval.",
      },
      {
        title: "Production handover",
        description:
          "Approved samples guide sourcing, production, and quality checks for the bulk order.",
      },
    ],
    relatedSlugs: [
      "knit-garments-manufacturer-exporter",
      "wholesale-export",
      "yarn-wholesaler",
    ],
  },
  {
    slug: "wholesale-export",
    title: "Wholesale & Export",
    summary: "Reliable bulk supply with international shipping.",
    icon: FaTruckLoading,
    description: [
      "We support wholesale and export orders for knit garments, with production planning aligned to your delivery schedule.",
      "Our merchandising team coordinates bulk production, quality checks, packing, and shipping preparation to help orders move smoothly to international markets.",
    ],
    highlights: [
      "Bulk order coordination across multiple garment categories.",
      "Export packing and dispatch planning.",
      "A single point of contact through production and delivery.",
    ],
    process: [
      {
        title: "Order planning",
        description:
          "Confirm styles, quantities, specifications, and delivery timelines before production is scheduled.",
      },
      {
        title: "Production & monitoring",
        description:
          "Track progress across sourcing, knitting, and garment production against the agreed plan.",
      },
      {
        title: "Quality check & packing",
        description:
          "Review finished goods before packing to confirm they match the approved sample and order.",
      },
      {
        title: "Export dispatch",
        description:
          "Coordinate shipping preparation and handover with the agreed logistics partner.",
      },
    ],
    relatedSlugs: [
      "knit-garments-manufacturer-exporter",
      "custom-fashion-design-development",
      "yarn-wholesaler",
    ],
  },
  {
    slug: "yarn-wholesaler",
    title: "Yarn Wholesaler",
    summary: "Supplying top-grade yarn for all textile needs.",
    icon: GiCottonFlower,
    description: [
      "We supply a variety of knitting yarns for apparel and textile production.",
      "Our yarn range includes Card Sub, Combed, Combed Sub, PC, PVC, Grey Melange, Viscose, Spun, Rotor, Spender / Lyera, Polyester, Swing Thread, and Rubber.",
    ],
    highlights: [
      "Carded, combed, and blended yarn options.",
      "Melange, viscose, and polyester selections.",
      "Support matching yarn choices to your fabric and garment requirements.",
    ],
    process: [
      {
        title: "Requirement review",
        description:
          "Share the yarn type, quantity, and intended fabric or garment use.",
      },
      {
        title: "Yarn selection & quotation",
        description:
          "Confirm the most suitable options from our available yarn range and provide pricing.",
      },
      {
        title: "Order preparation",
        description:
          "Prepare the confirmed yarn order and coordinate packing details.",
      },
      {
        title: "Dispatch coordination",
        description:
          "Arrange dispatch and share delivery updates with your team.",
      },
    ],
    relatedSlugs: [
      "knit-garments-manufacturer-exporter",
      "custom-fashion-design-development",
      "wholesale-export",
    ],
  },
];
