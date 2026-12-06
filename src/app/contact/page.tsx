import type { Metadata } from "next";
import React from "react";
import { Phone, Mail, Instagram, MessageCircle, MapPin } from "lucide-react";
import { CONTACT_INFO, buildWhatsAppUrl } from "@/data/contact";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd, buildBreadcrumbSchema } from "@/components/JsonLd";
import { SITE_CONFIG, buildCanonical } from "@/data/seo-config";

export const metadata: Metadata = {
  title: `Contact Clinical Nutritionist in ${SITE_CONFIG.city}`,
  description: `Book a doctor-supervised diet consultation in ${SITE_CONFIG.city} or online across India. Reach Health & Harmony & Progno on WhatsApp (+91 81417 10180) or email.`,
  alternates: { canonical: buildCanonical("/contact") },
  openGraph: {
    title: `Contact Clinical Nutritionist in ${SITE_CONFIG.city} | Health & Harmony`,
    description: `Book a doctor-supervised diet consultation in ${SITE_CONFIG.city} or online across India. Reach Health & Harmony & Progno on WhatsApp (+91 81417 10180).`,
    url: buildCanonical("/contact"),
    locale: "en_IN",
    type: "website",
  },
};

export default function ContactPage() {
  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", url: buildCanonical("/") },
    { name: `Contact Clinical Nutritionist in ${SITE_CONFIG.city}`, url: buildCanonical("/contact") },
  ]);

  return (
    <div className="py-14 sm:py-20 bg-alabaster">
      <JsonLd data={breadcrumb} />
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:items-start">
        {/* Left: Direct Channels */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <p className="text-xs font-semibold text-amber-clinical mb-2">
              Contact us
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-pine mb-3">
              Contact our clinical nutritionist team in {SITE_CONFIG.city}.
            </h1>
            <p className="text-base text-muted leading-relaxed">
              Serving {SITE_CONFIG.city} &amp; {SITE_CONFIG.serviceAreas.join(", ")} — online consultations across India. Reach out for program enlistment, Progno meals, or second opinions.
            </p>
          </div>

          <div className="space-y-4">
            <a
              href={buildWhatsAppUrl("Hello Health & Harmony, I have an inquiry.")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-4 rounded-xl border border-hairline bg-white p-5 transition-colors hover:border-pine/35"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-mist text-pine">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold text-pine-moss">
                  WhatsApp pre-order &amp; inquiry
                </p>
                <p className="font-sans text-base font-semibold text-pine mt-0.5">
                  {CONTACT_INFO.phoneDisplay}
                </p>
                <p className="text-xs text-muted mt-0.5">
                  Fastest way to reach our care team
                </p>
              </div>
            </a>

            <div className="flex items-start gap-4 rounded-xl border border-hairline bg-white p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-mist text-pine">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold text-pine-moss">
                  Clinic address
                </p>
                <p className="font-sans text-sm font-semibold text-pine mt-0.5">
                  {SITE_CONFIG.fullAddress}, {SITE_CONFIG.city}, {SITE_CONFIG.state}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-xl border border-hairline bg-white p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-mist text-pine">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold text-pine-moss">
                  Customer care phone
                </p>
                <p className="font-sans text-base font-semibold text-pine mt-0.5">
                  {CONTACT_INFO.phoneDisplay}
                </p>
              </div>
            </div>

            <a
              href={`mailto:${SITE_CONFIG.fallbackEmail}`}
              className="flex items-start gap-4 rounded-xl border border-hairline bg-white p-5 transition-colors hover:border-pine/35"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-mist text-pine">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold text-pine-moss">
                  Email
                </p>
                <p className="font-sans text-base font-semibold text-pine mt-0.5 break-all">
                  {SITE_CONFIG.businessEmail}
                </p>
              </div>
            </a>

            <a
              href={CONTACT_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-4 rounded-xl border border-hairline bg-white p-5 transition-colors hover:border-pine/35"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-mist text-pine">
                <Instagram className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold text-pine-moss">
                  Instagram
                </p>
                <p className="font-sans text-base font-semibold text-pine mt-0.5">
                  {CONTACT_INFO.instagramHandle}
                </p>
              </div>
            </a>
          </div>
        </div>

        {/* Right: Interactive Inquiry Form */}
        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
