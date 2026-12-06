import type { Metadata } from "next";
import React from "react";
import { Phone, Mail, Instagram, MessageCircle } from "lucide-react";
import { CONTACT_INFO, buildWhatsAppUrl } from "@/data/contact";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact & Inquiry",
  description:
    "Reach Health & Harmony and Progno via WhatsApp (+91 81417 10180), email, or Instagram to start your wellness program or custom meal plan.",
};

export default function ContactPage() {
  return (
    <div className="py-14 sm:py-20 bg-alabaster">
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:items-start">
        {/* Left: Direct Channels */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <p className="text-xs font-semibold text-amber-clinical mb-2">
              Contact us
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-pine mb-3">
              Start your wellness journey.
            </h1>
            <p className="text-base text-muted leading-relaxed">
              Reach out directly for program enlistment, nutrition product pre-orders, Progno custom meals, or second-opinion consultations.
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
              href={`mailto:${CONTACT_INFO.email}`}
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
                  {CONTACT_INFO.email}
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
