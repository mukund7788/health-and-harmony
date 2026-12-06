export const SITE_CONFIG = {
  brandName: "Health & Harmony",
  shortName: "HnH",
  childBrandName: "Progno Custom Meal Facility",
  // Replace [FINAL DOMAIN] with your production domain (e.g., https://healthandharmony.in)
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://health-and-harmony-beta.vercel.app",
  finalDomainPlaceholder: "[FINAL DOMAIN]",
  city: "[CITY]",
  state: "[STATE]",
  fullAddress: "[FULL ADDRESS]",
  serviceAreas: ["[CITY]", "[SERVICE AREA 1]", "[SERVICE AREA 2]"],
  deliveryCitiesSlug: ["city", "metro-west", "metro-south"],
  phoneDisplay: "+91 81417 10180",
  phoneRaw: "918141710180",
  whatsappBaseUrl: "https://wa.me/918141710180",
  businessEmail: "care@[FINAL DOMAIN]",
  fallbackEmail: "Hnh.nutrition1@gmail.com",
  instagramHandle: "hnh_wellness",
  instagramUrl: "https://www.instagram.com/hnh_wellness",
  openingHours: "Mo-Sa 09:00-20:00",
  priceRange: "₹₹",
  doctor: {
    name: "[DOCTOR NAME]",
    qualifications: "[QUALIFICATIONS]",
    regNo: "[REG. NO.]",
    experience: "[YEARS] years of clinical practice",
    lastReviewed: "2026-12-06",
  },
  ga4Id: process.env.NEXT_PUBLIC_GA4_ID || "",
  gscVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION || "",
} as const;

export function buildCanonical(path: string): string {
  const base = SITE_CONFIG.siteUrl.replace(/\/$/, "");
  const cleanPath = path === "/" ? "" : path;
  return `${base}${cleanPath}`;
}
