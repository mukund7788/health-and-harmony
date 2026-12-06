export type ProductCategory =
  | "All"
  | "Detox & Hampers"
  | "Infusions & Teas"
  | "Daily Support";

export interface Product {
  id: string;
  name: string;
  category: Exclude<ProductCategory, "All">;
  tag: string;
  image: string;
  description: string;
  highlights: string[];
  availability: string;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  "All",
  "Detox & Hampers",
  "Infusions & Teas",
  "Daily Support",
];

export const PRODUCTS: Product[] = [
  {
    id: "detox-hamper-7day",
    name: "7-Day Metabolic Detox Hamper",
    category: "Detox & Hampers",
    tag: "Doctor-Curated Kit",
    image: "/images/detox-hamper.jpg",
    description:
      "A complete 7-day box of specialized herbal teas, clean-eating pantry staples, and daily digestive rest essentials.",
    highlights: [
      "Pre-portioned for a 7-day reset",
      "Zero artificial preservatives",
      "Paired with hydration guidelines",
    ],
    availability: "Pre-order via WhatsApp",
  },
  {
    id: "digestive-rest-infusion",
    name: "Botanical Digestive Infusion",
    category: "Infusions & Teas",
    tag: "Gut Balance",
    image: "/images/botanical-infusion.jpg",
    description:
      "Gentle, caffeine-free botanical blend formulated to soothe bloating, support digestive rest, and improve morning vitality.",
    highlights: [
      "Whole-leaf herbal ingredients",
      "Supports post-meal comfort",
      "30-day supply pouch",
    ],
    availability: "Pre-order via WhatsApp",
  },
  {
    id: "metabolic-vitality-blend",
    name: "Daily Micronutrient & Vitality Blend",
    category: "Daily Support",
    tag: "Everyday Baseline",
    image: "/images/micronutrient-blend.jpg",
    description:
      "Balanced daily nutritional support designed to complement doctor-prescribed meal charts and bridge common micronutrient gaps.",
    highlights: [
      "Clean, bioavailable formulation",
      "Easy daily scoop integration",
      "Clinician-reviewed ingredients",
    ],
    availability: "Pre-order via WhatsApp",
  },
  {
    id: "active-recovery-electrolytes",
    name: "Clean Hydration & Recovery Mix",
    category: "Daily Support",
    tag: "Sports & Recovery",
    image: "/images/hydration-mix.jpg",
    description:
      "Mineral-rich hydration formula crafted for active individuals and sports programs to restore electrolyte balance without excess sugar.",
    highlights: [
      "Zero refined sugars or dyes",
      "Supports muscle & nerve recovery",
      "Ideal for training days",
    ],
    availability: "Pre-order via WhatsApp",
  },
];
