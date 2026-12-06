import type { Metadata } from "next";
import React from "react";
import { PROGRAMS } from "@/data/programs";
import { ProgramCard } from "@/components/ProgramCard";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { JsonLd, buildBreadcrumbSchema } from "@/components/JsonLd";
import { SITE_CONFIG, buildCanonical } from "@/data/seo-config";

export const metadata: Metadata = {
  title: "Clinical Nutrition Programs & Daily Audits",
  description:
    "Explore 7 doctor-supervised clinical nutrition programs for metabolic health, sports, post-partum rehab, and 7-day detox with daily Google Sheet audits.",
  alternates: { canonical: buildCanonical("/programs") },
  openGraph: {
    title: "Clinical Nutrition Programs & Daily Audits | Health & Harmony",
    description:
      "Explore 7 doctor-supervised clinical nutrition programs for metabolic health, sports, post-partum rehab, and 7-day detox with daily Google Sheet audits.",
    url: buildCanonical("/programs"),
    locale: "en_IN",
    type: "website",
  },
};

export default function ProgramsPage() {
  const url = buildCanonical("/programs");
  const serviceSchema = PROGRAMS.map((p) => ({
    "@context": "https://schema.org",
    "@type": "MedicalTherapy",
    name: p.name,
    description: p.summary,
    provider: {
      "@type": "MedicalBusiness",
      name: SITE_CONFIG.brandName,
      url: SITE_CONFIG.siteUrl,
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      url,
    },
  }));

  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", url: buildCanonical("/") },
    { name: "Clinical Nutrition Programs", url },
  ]);

  return (
    <div className="py-14 sm:py-20 bg-alabaster">
      <JsonLd data={[breadcrumb, ...serviceSchema]} />
      <div className="container-page">
        <div className="max-w-3xl mb-12 space-y-4">
          <p className="text-xs font-semibold text-amber-clinical">
            Clinical nutritionist &amp; medical nutrition therapy
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-pine">
            Seven clinical nutrition programs built around your pace.
          </h1>
          <p className="text-base sm:text-lg text-muted leading-relaxed">
            &ldquo;Do things at your own pace. Life&apos;s not a race.&rdquo; Choose a doctor-supervised diet plan—from a 7-day detox plan or Single Sitting Insight to our 90-day 3 Month Foundation.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROGRAMS.map((program) => (
            <ProgramCard key={program.id} program={program} />
          ))}
        </div>

        <div className="mt-14 rounded-xl border border-pine/20 bg-mist p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-pine mb-2">
              Not sure which personalised diet plan fits your needs?
            </h2>
            <p className="text-sm sm:text-base text-muted">
              Message our clinical care team on WhatsApp for a quick recommendation based on your health goals and lab history.
            </p>
          </div>
          <WhatsAppButton
            message="Hello Health & Harmony, could you help me choose the right clinical nutrition program?"
            label="Get program guidance"
            variant="primary"
            className="shrink-0"
          />
        </div>
      </div>
    </div>
  );
}
