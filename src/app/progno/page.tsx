import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Clock,
  ShieldCheck,
  Sparkles,
  Utensils,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { PrognoMark } from "@/components/BrandMark";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { JsonLd, buildBreadcrumbSchema } from "@/components/JsonLd";
import { SITE_CONFIG, buildCanonical } from "@/data/seo-config";

export const metadata: Metadata = {
  title: `Healthy Diet Meal Delivery in ${SITE_CONFIG.city} | Progno`,
  description: `Progno delivers doctor-prescribed, calorie-counted, high-protein meals in ${SITE_CONFIG.city} with zero grocery waste and strict hygiene. Pair with your HnH chart.`,
  alternates: { canonical: buildCanonical("/progno") },
  openGraph: {
    title: `Healthy Diet Meal Delivery in ${SITE_CONFIG.city} | Progno`,
    description: `Progno delivers doctor-prescribed, calorie-counted, high-protein meals in ${SITE_CONFIG.city} with zero grocery waste and strict hygiene.`,
    url: buildCanonical("/progno"),
    locale: "en_IN",
    type: "website",
  },
};

const PROGNO_PROBLEMS_SOLVED = [
  {
    icon: Sparkles,
    title: "Eliminating daily fatigue & grocery waste",
    description:
      "Sourcing specific, varied ingredients every day is time-consuming. We take the complete burden of meal planning off your shoulders while reducing home ingredient wastage to zero.",
  },
  {
    icon: Utensils,
    title: "Reclaiming a mess-free kitchen",
    description:
      "Skip chaotic food prep, endless grocery runs, and cleanup duty. Progno relieves you from kitchen mess so you reclaim your time and peace of mind.",
  },
  {
    icon: Clock,
    title: "Precision timing & zero skipped meals",
    description:
      "Your calorie-counted meals are prepared and delivered in sync with your custom meal chart at dedicated times—helping you regulate intake effortlessly.",
  },
];

export default function PrognoPage() {
  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", url: buildCanonical("/") },
    { name: `Progno Meal Delivery in ${SITE_CONFIG.city}`, url: buildCanonical("/progno") },
  ]);

  return (
    <div className="bg-alabaster">
      <JsonLd data={breadcrumb} />
      {/* Hero */}
      <section className="bg-pine-deep text-alabaster py-16 sm:py-24 border-b border-pine/20">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-6">
            <PrognoMark variant="light" />
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold leading-tight">
              Healthy diet meal delivery in {SITE_CONFIG.city}, synced to your doctor&apos;s chart.
            </h1>
            <p className="text-base sm:text-lg text-alabaster/80 leading-relaxed max-w-2xl">
              &ldquo;Because you can&apos;t control every variable in your schedule, we also control the kitchen. Our calorie-counted, high-protein and diabetic meal delivery turns your nutrition into a constant.&rdquo;
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <WhatsAppButton
                message="Hello Progno / Health & Harmony, I would like to inquire about the Custom Meal Facility."
                label="Inquire about Progno meals"
                variant="primary"
              />
              <Link
                href="/programs"
                className="inline-flex items-center gap-2 rounded-full border border-alabaster/30 px-5 py-2.5 text-sm font-medium text-alabaster hover:bg-alabaster/10 transition-colors"
              >
                <span>Explore clinical nutrition programs</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl border border-alabaster/15 bg-pine/70 p-7 space-y-5">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-semibold text-amber-bright">
                Why Progno?
              </p>
              <div className="h-14 w-14 overflow-hidden rounded-xl bg-white p-1">
                <Image
                  src="/images/progno-logo.png"
                  alt="Progno Custom Meal Facility logo"
                  width={56}
                  height={56}
                  className="h-full w-full object-contain"
                />
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-amber-clinical shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h2 className="font-sans text-base font-semibold text-alabaster">
                    Clinical customization &amp; quick service
                  </h2>
                  <p className="text-sm text-alabaster/75 mt-1">
                    Every meal is tailored to fit your complete, doctor-prescribed health chart with fast, reliable delivery across {SITE_CONFIG.city} and {SITE_CONFIG.serviceAreas.join(", ")}.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="h-5 w-5 text-amber-clinical shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h2 className="font-sans text-base font-semibold text-alabaster">
                    Uncompromised food hygiene
                  </h2>
                  <p className="text-sm text-alabaster/75 mt-1">
                    Every dish is crafted under pristine, strictly monitored conditions from our kitchen to your table—including pure vegetarian and Jain options.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Core Benefits */}
      <section className="py-16 sm:py-20">
        <div className="container-page">
          <div className="max-w-2xl mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-pine">
              Nutrition without the daily kitchen friction.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {PROGNO_PROBLEMS_SOLVED.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-hairline bg-white p-7"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-mist text-pine">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-pine mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
