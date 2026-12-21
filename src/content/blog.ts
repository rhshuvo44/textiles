import companyOverview from "@/assets/image/companyOverView.jpg";
import merchandisingBanner from "@/assets/image/banner/merchandising.jpg";
import sweatProduct from "@/assets/image/product/sweat_shirt/product212.jpg";
import type { BlogPost } from "@/types";

/**
 * Editable demo blog posts. Every entry is marked `isDemo: true` so the UI
 * labels it as sample content until the site owner replaces it.
 */
export const blogPosts: BlogPost[] = [
  {
    slug: "choosing-knit-fabrics-for-your-collection",
    title: "How to Choose the Right Knit Fabric for Your Next Collection",
    excerpt:
      "A practical starting point for buyers comparing common knit structures, from single jersey and pique to fleece and rib.",
    category: "Fabric Guide",
    author: "Editorial Team",
    publishedAt: "2026-02-18",
    readingTime: "5 min read",
    image: companyOverview,
    imageAlt: "Textile manufacturing process",
    isDemo: true,
    content: [
      {
        type: "paragraph",
        text: "Fabric selection shapes how a garment feels, drapes, and performs. For knitwear buyers, the starting point is usually the end use: a lightweight T-shirt, a structured polo, or a warm sweatshirt each point toward a different family of knits.",
      },
      { type: "heading", text: "Start with the garment and season" },
      {
        type: "paragraph",
        text: "Consider how the garment will be worn, the target season, and the wash and care expectations of your customer. A fabric that works well for a summer T-shirt may not be the best choice for a winter hoodie or a fitted activewear piece.",
      },
      { type: "heading", text: "Common knit structures" },
      {
        type: "paragraph",
        text: "Our fabric range covers a wide set of structures that can be matched to different garment types:",
      },
      {
        type: "list",
        items: [
          "Single Jersey and Single Jersey Plain — versatile knits commonly used for T-shirts and lightweight tops.",
          "Pique and Lacoste — textured structures often chosen for polo shirts.",
          "Fleece — a warmer, brushed option suited to sweatshirts and hoodies.",
          "Rib structures including 1x1, 2x2, 2x1, 5x5, and 5x3 — used for trims, cuffs, collars, and body panels.",
          "Waffle, Flat Back Rib, Plain Interlock, Mesh, Thermal, and Drop Needle — additional textures for specific designs.",
        ],
      },
      { type: "heading", text: "Confirm with a sample" },
      {
        type: "paragraph",
        text: "Always review a physical sample before committing to bulk production. Sampling lets you check hand feel, stretch, recovery, colour, and how the fabric behaves once cut and sewn into the finished garment.",
      },
    ],
  },
  {
    slug: "from-sketch-to-shipment-sampling-workflow",
    title: "From Sketch to Shipment: Inside a Knitwear Sampling Workflow",
    excerpt:
      "How a structured development process moves from a first brief to approved samples, production, and delivery.",
    category: "Production",
    author: "Editorial Team",
    publishedAt: "2026-03-10",
    readingTime: "4 min read",
    image: merchandisingBanner,
    imageAlt: "Textile merchandising and fabric selection",
    isDemo: true,
    content: [
      {
        type: "paragraph",
        text: "A clear sampling workflow reduces back-and-forth and helps buyers and manufacturers stay aligned. While every product is different, most knitwear development follows a similar path.",
      },
      { type: "heading", text: "1. Consultation" },
      {
        type: "paragraph",
        text: "The process begins with a conversation about the product idea, target styles, quantities, fabrics, and delivery expectations. Good information at this stage prevents avoidable revisions later.",
      },
      { type: "heading", text: "2. Design and sampling" },
      {
        type: "paragraph",
        text: "Designs and specifications are translated into samples. Reviewing the sample together helps confirm fit, fabric, trims, and finishing before bulk production starts.",
      },
      { type: "heading", text: "3. Sourcing and production" },
      {
        type: "paragraph",
        text: "Once a sample is approved, yarn and fabric sourcing can be planned and production can be scheduled against the agreed specification.",
      },
      { type: "heading", text: "4. Quality assurance and delivery" },
      {
        type: "paragraph",
        text: "Production is checked at defined stages before packing and dispatch. Clear documentation and communication keep the final handover predictable for both sides.",
      },
    ],
  },
  {
    slug: "understanding-yarn-options-for-knit-production",
    title: "Understanding Yarn Options for Knit Garment Production",
    excerpt:
      "A quick reference to the yarn types listed in our range and how they relate to fabric and garment development.",
    category: "Yarn Guide",
    author: "Editorial Team",
    publishedAt: "2026-04-02",
    readingTime: "5 min read",
    image: sweatProduct,
    imageAlt: "Crew neck sweatshirt sample from our knit garment range",
    isDemo: true,
    content: [
      {
        type: "paragraph",
        text: "Yarn choice influences the final fabric's appearance, texture, and performance. Buyers do not always need to specify every technical detail, but understanding the options makes it easier to brief a supplier clearly.",
      },
      { type: "heading", text: "Yarns in our range" },
      {
        type: "paragraph",
        text: "Our yarn list includes options used across different knit structures and garment types:",
      },
      {
        type: "list",
        items: [
          "Carded and combed yarns, including Card Sub and Combed Sub.",
          "Blended options such as PC and PVC.",
          "Colour and texture options such as Grey Melange.",
          "Viscose, Spun, and Rotor yarns.",
          "Spender / Lyera, Polyester, Swing Thread, and Rubber.",
        ],
      },
      { type: "heading", text: "Match yarn to fabric and end use" },
      {
        type: "paragraph",
        text: "The same garment can be developed with different yarns depending on your priorities for softness, structure, sheen, or durability. Share your target fabric and garment type when requesting a quote so the most suitable options can be proposed.",
      },
      { type: "heading", text: "Ask before you specify" },
      {
        type: "paragraph",
        text: "If you are unsure which yarn fits your design, start with your reference sample or target look. Reviewing options together is usually faster than guessing and re-sampling.",
      },
    ],
  },
];
