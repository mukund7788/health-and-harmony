import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { CheckCircle2, Clock, ShieldCheck, Utensils, ArrowRight } from "lucide-react";
import { SITE_CONFIG, buildCanonical } from "@/data/seo-config";
import { CONDITIONS } from "@/data/conditions";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { JsonLd, buildBreadcrumbSchema } from "@/components/JsonLd";

interface CityPageProps {
  params: { city: string };
}

function formatCityName(slug: string): string {
  if (slug === "city") return SITE_CONFIG.city;
  return slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export async function generateStaticParams() {
  return SITE_CONFIG.deliveryCitiesSlug.map((city) => ({ city }));
}

export async function generateMetadata({
  params,
}: CityPageProps): Promise<Metadata> {
  const cityName = formatCityName(params.city);
  const title = `Healthy Diet Meal Delivery in ${cityName} | Progno`;
  const description = `Calorie-counted, doctor-prescribed diabetic and high-protein meal delivery in ${cityName} by Progno & Health & Harmony. Zero kitchen mess, strict hygiene.`;
  const url = buildCanonical(`/meal-delivery/${params.city}`);

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      locale: "en_IN",
      type: "website",
    },
  };
}

export default function CityMealDeliveryPage({ params }: CityPageProps) {
  const cityName = formatCityName(params.city);
  const pageUrl = buildCanonical(`/meal-delivery/${params.city}`);

  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", url: buildCanonical("/") },
    { name: "Progno Meal Delivery", url: buildCanonical("/progno") },
    { name: cityName, url: pageUrl },
  ]);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `How does Progno healthy meal delivery in ${cityName} work?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `After your Health & Harmony doctor builds your personalised diet plan, Progno cooks and delivers calorie-counted breakfast, lunch, and dinner boxes directly to your home or office in ${cityName}.`,
        },
      },
      {
        "@type": "Question",
        name: `Are vegetarian, Jain, and diabetic meals available in ${cityName}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Yes. Progno prepares pure vegetarian, Jain, high-protein, and low-glycemic diabetic meals under strictly monitored hygiene standards.`,
        },
      },
    ],
  };

  return (
    <div className="bg-alabaster py-14 sm:py-20">
      <JsonLd data={[breadcrumb, faqSchema]} />
      <div className="container-page space-y-14">
        <header className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold text-amber-clinical">
            Progno Custom Meal Facility · {cityName}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-pine leading-tight">
            Healthy Meal Delivery in {cityName} Synced to Your Doctor&apos;s Chart
          </h1>
          <p className="text-base sm:text-lg text-muted leading-relaxed">
            Skip daily grocery runs, hidden restaurant oils, and kitchen cleanup in {cityName}. Progno delivers calorie-counted, high-protein, and diabetic meal delivery crafted under strict clinical hygiene.
          </p>
          <div className="pt-2">
            <WhatsAppButton
              message={`Hello Progno, I would like to start healthy meal delivery in ${cityName}.`}
              label={`Start Meal Delivery in ${cityName}`}
              variant="primary"
            />
          </div>
        </header>

        <section className="grid gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-hairline bg-white p-6 space-y-2">
            <Utensils className="h-5 w-5 text-pine" aria-hidden="true" />
            <h2 className="font-serif text-xl font-semibold text-pine">
              Doctor-Prescribed Macros
            </h2>
            <p className="text-sm text-muted leading-relaxed">
              Every dish matches your Health &amp; Harmony Metabolic Profiling &amp; Nutritional Blueprint—never a generic tiffin.
            </p>
          </div>
          <div className="rounded-xl border border-hairline bg-white p-6 space-y-2">
            <Clock className="h-5 w-5 text-pine" aria-hidden="true" />
            <h2 className="font-serif text-xl font-semibold text-pine">
              Precision Delivery Windows
            </h2>
            <p className="text-sm text-muted leading-relaxed">
              Fresh meals arrive across {cityName} at dedicated breakfast, lunch, and dinner slots so you never skip a meal.
            </p>
          </div>
          <div className="rounded-xl border border-hairline bg-white p-6 space-y-2">
            <ShieldCheck className="h-5 w-5 text-pine" aria-hidden="true" />
            <h2 className="font-serif text-xl font-semibold text-pine">
              Uncompromised Food Hygiene
            </h2>
            <p className="text-sm text-muted leading-relaxed">
              Prepared in a strictly monitored clinical-grade kitchen with zero ingredient waste at your home.
            </p>
          </div>
        </section>

        <section className="max-w-4xl space-y-6">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-pine">
            Why {cityName} Clients Pair Health &amp; Harmony With Progno
          </h2>
          <p className="text-base leading-relaxed text-muted">
            Even the most accurate doctor-supervised diet plan fails if your workday leaves no time to shop, measure portions, and cook three balanced meals. Progno bridges the gap between clinical nutrition science and everyday convenience in {cityName} and {SITE_CONFIG.serviceAreas.join(", ")}.
          </p>
          <p className="text-base leading-relaxed text-muted">
            Whether your goal is HbA1c stabilization through diabetic meal delivery, lean fat loss with calorie-counted meals, or athletic recovery with high-protein meal delivery, your food arrives ready to eat and pre-logged for your evening Google Sheet audit. Pure vegetarian and Jain options are prepared with dedicated care.
          </p>
          <ul className="space-y-2.5 pt-2">
            {[
              "Zero grocery shopping or raw ingredient wastage",
              "Pure vegetarian, Jain, high-protein, and low-glycemic options",
              "Direct sync with your daily Google Sheet doctor audit",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-sm text-ink">
                <CheckCircle2 className="h-4 w-4 text-pine-moss shrink-0" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border border-hairline bg-mist p-7 sm:p-9 space-y-4">
          <h2 className="font-serif text-2xl font-semibold text-pine">
            Explore Clinical Programs Supported by Progno
          </h2>
          <div className="flex flex-wrap gap-4">
            {CONDITIONS.map((c) => (
              <Link
                key={c.slug}
                href={`/${c.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-pine hover:text-amber-clinical transition-colors"
              >
                <span>{c.title}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
