export interface Program {
  id: string;
  name: string;
  duration: string;
  badge: string;
  summary: string;
  inclusions: string[];
  featured?: boolean;
}

export const PROGRAMS: Program[] = [
  {
    id: "3-month-foundation",
    name: "3 Month Foundation",
    duration: "90 Days",
    badge: "Most Popular",
    summary:
      "A comprehensive 90-day journey to build sustainable habits, optimize your metabolic baseline, and lock in lasting transformation.",
    inclusions: [
      "1 comprehensive History Session",
      "Full clinical Reports Review",
      "3 detailed virtual sessions with Assigned Doctor",
      "3 structured follow-up sessions",
      "Nutritionist assistance & custom meal chart (3 updates)",
      "Daily end-of-day audit & review by Doctor",
    ],
    featured: true,
  },
  {
    id: "single-sitting-insight",
    name: "Single Sitting Insight",
    duration: "One-Time Consultation",
    badge: "Quick Clarity",
    summary:
      "A focused, one-time clinical evaluation designed for immediate clarity, expert assessment, and actionable direction without a long-term commitment.",
    inclusions: [
      "1 detailed virtual session with Assigned Doctor",
      "Doorstep sample collection & Reports Review",
      "Nutritionist assistance & custom meal chart",
    ],
  },
  {
    id: "active-sports",
    name: "Active Sports Program",
    duration: "Varies by Focus",
    badge: "Performance",
    summary:
      "Built for athletes and active individuals aiming to boost physical performance, speed up recovery, and prevent training injuries.",
    inclusions: [
      "History Session & baseline mapping",
      "Doorstep sample collection & Reports Review",
      "Virtual sessions with Assigned Doctor & sports Physio",
      "Daily nutrition, workout & activity deadline tracking",
      "Custom meal chart with regular necessary updates",
    ],
    featured: true,
  },
  {
    id: "specific-condition",
    name: "Specific Condition Programs",
    duration: "Varies by Focus",
    badge: "Clinical Care",
    summary:
      "Precision-driven care pathways built around complex or chronic health conditions to manage symptoms, accelerate healing, and restore balance.",
    inclusions: [
      "History Session & diagnostic Reports Review",
      "Doorstep sample collection",
      "Detailed virtual session with Assigned Doctors Team",
      "Daily nutrition, workout & strength-regain tracking",
      "Custom meal chart with regular updates",
      "End-to-end coordination with your Family Doctors",
    ],
  },
  {
    id: "post-partum-rehab",
    name: "Post-Partum Rehab",
    duration: "Varies by Focus",
    badge: "Maternal Care",
    summary:
      "A compassionate recovery pathway supporting new mothers—soothing physical aches, rebuilding core strength, and caring for two heartbeats.",
    inclusions: [
      "Pregnancy history & baseline recovery analysis",
      "Doorstep sample collection & Reports Review",
      "Virtual session with Assigned Doctor for specific needs",
      "Daily nutrition & fitness tracking for mother and baby",
      "Custom meal chart with regular updates",
      "Quick doctor assistance & daily doubt solving",
    ],
  },
  {
    id: "second-opinions",
    name: "Second Opinions",
    duration: "Case-Based",
    badge: "Multi-System",
    summary:
      "Bridges Allopathy, Ayurveda, Homeopathy, and Dental expertise into one clear, multi-system perspective when health decisions feel overwhelming.",
    inclusions: [
      "History Session & previous medical records review",
      "New sample collection at your doorstep",
      "Detailed virtual session with Assigned Doctor",
      "End-to-end coordination with your Family Doctors",
    ],
    featured: true,
  },
  {
    id: "7-days-detox",
    name: "7 Days Detox",
    duration: "7 Days",
    badge: "Metabolic Reset",
    summary:
      "A structured 7-day digestive rest and metabolic reset to clear physical heaviness and mental fog with daily wellness coaching.",
    inclusions: [
      "Daily conversation with Wellness Coach & records review",
      "Curated 7-day detox hamper (teas, clean-eating ingredients & essentials)",
      "Structured 7-day metabolic reset menu tailored to your body",
      "Digestive rest & hydration revitalization protocols",
      "Daily focus support for physical and mental clarity",
    ],
  },
];
