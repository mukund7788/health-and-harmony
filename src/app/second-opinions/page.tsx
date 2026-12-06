import type { Metadata } from "next";
import React from "react";
import { CheckCircle2 } from "lucide-react";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { JsonLd, buildBreadcrumbSchema } from "@/components/JsonLd";
import { buildCanonical } from "@/data/seo-config";

export const metadata: Metadata = {
  title: "Second Medical Opinion Online",
  description:
    "Get a multi-system second medical opinion online bridging Allopathy, Ayurveda, Homeopathy, and Dental care with doorstep labs and family doctor sync.",
  alternates: { canonical: buildCanonical("/second-opinions") },
  openGraph: {
    title: "Second Medical Opinion Online | Health & Harmony",
    description:
      "Get a multi-system second medical opinion online bridging Allopathy, Ayurveda, Homeopathy, and Dental care with doorstep labs and family doctor sync.",
    url: buildCanonical("/second-opinions"),
    locale: "en_IN",
    type: "website",
  },
};

const MEDICAL_SYSTEMS = [
  {
    name: "Allopathy",
    focus: "Modern clinical diagnostics, pathology, and evidence-based medical review.",
  },
  {
    name: "Ayurveda",
    focus: "Constitutional balance, digestive strength, and sustainable lifestyle alignment.",
  },
  {
    name: "Homeopathy",
    focus: "Gentle, individualized constitutional support tailored to chronic patterns.",
  },
  {
    name: "Dental",
    focus: "Oral-systemic health evaluation integrated into your overall clinical picture.",
  },
];

const INCLUSIONS = [
  "Comprehensive History Session to map your full medical timeline",
  "Previous medical records review & fresh sample collection at your doorstep",
  "Detailed virtual session with your Assigned Doctor to address specific concerns",
  "End-to-end coordination with your Family Doctors for the best possible outcomes",
];

export default function SecondOpinionsPage() {
  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", url: buildCanonical("/") },
    { name: "Second Medical Opinion Online", url: buildCanonical("/second-opinions") },
  ]);

  return (
    <div className="py-14 sm:py-20 bg-alabaster">
      <JsonLd data={breadcrumb} />
      <div className="container-page">
        <div className="max-w-3xl mb-12 space-y-4">
          <p className="text-xs font-semibold text-amber-clinical">
            Second opinion online · Multi-system clinical review
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-pine">
            Second medical opinion online when health decisions feel overwhelming.
          </h1>
          <p className="text-base sm:text-lg text-muted leading-relaxed">
            When health concerns leave your thoughts tangled, a single perspective isn&apos;t always enough. Our Second Opinions pathway brings four medical systems together so you can move forward with confidence.
          </p>
          <blockquote className="border-l-2 border-amber-clinical pl-4 text-base italic text-pine">
            &ldquo;Many minds focused on one truth reveal what a single glance misses.&rdquo;
          </blockquote>
        </div>

        {/* 4 Systems Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-14">
          {MEDICAL_SYSTEMS.map((sys) => (
            <div
              key={sys.name}
              className="rounded-xl border border-hairline bg-white p-6"
            >
              <span className="inline-block rounded-md bg-mist px-2.5 py-1 text-xs font-medium text-pine mb-3">
                Medical system
              </span>
              <h2 className="font-serif text-2xl font-semibold text-pine mb-2">
                {sys.name}
              </h2>
              <p className="text-sm text-muted leading-relaxed">{sys.focus}</p>
            </div>
          ))}
        </div>

        {/* What's Included + CTA */}
        <div className="rounded-xl border border-pine/20 bg-mist p-8 sm:p-10 grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-pine">
              What&apos;s included in a Second Opinion review
            </h2>
            <ul className="space-y-3">
              {INCLUSIONS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm sm:text-base text-ink"
                >
                  <CheckCircle2
                    className="h-5 w-5 shrink-0 text-pine mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5 flex flex-col items-start lg:items-end justify-center gap-3">
            <p className="text-xs text-muted lg:text-right">
              Consultation-based pricing · Doorstep sample collection available
            </p>
            <WhatsAppButton
              message="Hello Health & Harmony, I would like to book a Second Opinions consultation."
              label="Book second opinion"
              variant="primary"
              className="w-full sm:w-auto"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
