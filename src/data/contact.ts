export const CONTACT_INFO = {
  brandName: "Health & Harmony",
  shortName: "HnH",
  childBrandName: "Progno",
  tagline:
    "Curating advanced clinical science and nutritional intelligence to elevate your everyday vitality.",
  phoneDisplay: "+91 81417 10180",
  phoneRaw: "918141710180",
  email: "Hnh.nutrition1@gmail.com",
  instagramHandle: "@hnh_wellness",
  instagramUrl: "https://www.instagram.com/hnh_wellness",
  whatsappBaseUrl: "https://wa.me/918141710180",
} as const;

/**
 * Build a pre-filled WhatsApp inquiry URL for any CTA or form submission.
 */
export function buildWhatsAppUrl(message: string): string {
  return `${CONTACT_INFO.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}
