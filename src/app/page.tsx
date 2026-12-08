import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import dynamicImport from "next/dynamic";
import {
  ArrowRight,
  Stethoscope,
  Package,
  Scale,
  Sparkles,
  Clock,
  ShieldCheck,
  UserCheck,
  Award,
} from "lucide-react";
import { CONDITIONS } from "@/data/conditions";
import { FAQS } from "@/data/faq";
import { SITE_CONFIG, buildCanonical } from "@/data/seo-config";
import { HeroSection } from "@/components/HeroSection";
import { PrognoMark } from "@/components/BrandMark";
import { JsonLd, buildBreadcrumbSchema } from "@/components/JsonLd";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const ProgramsAccordion = dynamicImport(() =>
  import("@/components/ProgramsAccordion").then((m) => m.ProgramsAccordion)
);

const ProgramMatcher = dynamicImport(() =>
  import("@/components/ProgramMatcher").then((m) => m.ProgramMatcher)
);
const JourneyExplorer = dynamicImport(() =>
  import("@/components/JourneyExplorer").then((m) => m.JourneyExplorer)
);
const AuditDashboardPreview = dynamicImport(() =>
  import("@/components/AuditDashboardPreview").then(
    (m) => m.AuditDashboardPreview
  )
);
const FaqAccordion = dynamicImport(() =>
  import("@/components/FaqAccordion").then((m) => m.FaqAccordion)
);

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: `Doctor-Led Diet Plans & Meal Delivery in ${SITE_CONFIG.city} | HnH`,
  description:
    "Doctor-supervised nutrition for diabetes, PCOS, thyroid & weight loss, with daily audits and Progno chef-cooked meals delivered. Book a consult on WhatsApp.",
  alternates: { canonical: buildCanonical("/") },
};

const TESTIMONIAL_SLOTS = [
  {
    name: "[PATIENT INITIALS / NAME 1]",
    condition: "Type 2 Diabetes & Metabolic Care",
    result: "[MEASURABLE RESULT, e.g. HbA1c & fasting glucose improvement]",
    quote:
      "[CONSENTED PATIENT TESTIMONIAL: Add verified patient quote on daily Google Sheet audits and Progno diabetic meal delivery.]",
  },
  {
    name: "[PATIENT INITIALS / NAME 2]",
    condition: "PCOS & Hormonal Balance",
    result: "[MEASURABLE RESULT, e.g. cycle regularity & energy]",
    quote:
      "[CONSENTED PATIENT TESTIMONIAL: Add verified patient quote on doctor-supervised PCOS nutrition.]",
  },
  {
    name: "[PATIENT INITIALS / NAME 3]",
    condition: "Weight Loss & Progno Meals",
    result: "[MEASURABLE RESULT, e.g. fat loss & adherence]",
    quote:
      "[CONSENTED PATIENT TESTIMONIAL: Add verified patient quote on calorie-counted Progno meal delivery.]",
  },
];

export default function HomePage() {
  const homeUrl = buildCanonical("/");

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": ["MedicalBusiness", "LocalBusiness"],
      name: `${SITE_CONFIG.brandName} (${SITE_CONFIG.shortName})`,
      url: homeUrl,
      logo: `${SITE_CONFIG.siteUrl}/icon`,
      image: `${SITE_CONFIG.siteUrl}/images/detox-hamper.jpg`,
      telephone: SITE_CONFIG.phoneDisplay,
      priceRange: SITE_CONFIG.priceRange,
      openingHours: SITE_CONFIG.openingHours,
      sameAs: [SITE_CONFIG.instagramUrl],
      areaServed: SITE_CONFIG.serviceAreas,
      address: {
        "@type": "PostalAddress",
        streetAddress: SITE_CONFIG.fullAddress,
        addressLocality: SITE_CONFIG.city,
        addressRegion: SITE_CONFIG.state,
        addressCountry: "IN",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: SITE_CONFIG.brandName,
      url: homeUrl,
      sameAs: [SITE_CONFIG.instagramUrl],
      subOrganization: {
        "@type": "Organization",
        name: SITE_CONFIG.childBrandName,
        url: buildCanonical("/progno"),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Physician",
      name: SITE_CONFIG.doctor.name,
      description: `${SITE_CONFIG.doctor.qualifications} · Reg. ${SITE_CONFIG.doctor.regNo}`,
      worksFor: {
        "@type": "MedicalBusiness",
        name: SITE_CONFIG.brandName,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: SITE_CONFIG.brandName,
      url: homeUrl,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: f.answer,
        },
      })),
    },
    buildBreadcrumbSchema([{ name: "Home", url: homeUrl }]),
  ];

  return (
    <>
      <JsonLd data={structuredData} />

      {/* 1. Hero Section (Static Server Component, priority LCP image) */}
      <HeroSection />

      {/* 2. Conditions We Manage */}
      <section className="cv-auto py-14 sm:py-20 bg-alabaster border-b border-hairline">
        <div className="container-page">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-pine mb-2.5">
                Conditions we manage with medical nutrition therapy
              </h2>
              <p className="text-base text-muted">
                Serving {SITE_CONFIG.city} &amp; {SITE_CONFIG.serviceAreas.join(", ")} — online consultations across India.
              </p>
            </div>
            <Link
              href="/programs"
              className="inline-flex items-center gap-2 text-sm font-semibold text-pine hover:text-amber-clinical transition-colors"
            >
              <span>Compare all 7 clinical nutrition programs</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CONDITIONS.map((cond) => (
              <Link
                key={cond.slug}
                href={`/${cond.slug}`}
                prefetch={false}
                className="group rounded-xl border border-hairline bg-white p-5 transition-colors hover:border-pine/35 flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-semibold text-pine-moss">
                    {cond.eyebrow}
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-pine mt-1 mb-2 group-hover:text-amber-clinical transition-colors">
                    {cond.title}
                  </h3>
                  <p className="text-xs text-muted leading-relaxed line-clamp-3">
                    {cond.intro}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-pine">
                  <span>Explore {cond.title} diet plan</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}

            <Link
              href="/products"
              prefetch={false}
              className="group rounded-xl border border-hairline bg-mist/60 p-5 transition-colors hover:border-pine/35 flex flex-col justify-between"
            >
              <div>
                <span className="text-xs font-semibold text-pine-moss">
                  Digestive &amp; Microbiome Support
                </span>
                <h3 className="font-serif text-xl font-semibold text-pine mt-1 mb-2 group-hover:text-amber-clinical transition-colors">
                  Gut Health &amp; 7-Day Detox
                </h3>
                <p className="text-xs text-muted leading-relaxed">
                  Botanical digestive infusions and our 7-day detox plan hamper for metabolic rest.
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-pine">
                <span>Explore detox hampers &amp; infusions</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>

            <Link
              href="/second-opinions"
              prefetch={false}
              className="group rounded-xl border border-hairline bg-mist/60 p-5 transition-colors hover:border-pine/35 flex flex-col justify-between"
            >
              <div>
                <span className="text-xs font-semibold text-pine-moss">
                  Allopathy · Ayurveda · Homeopathy · Dental
                </span>
                <h3 className="font-serif text-xl font-semibold text-pine mt-1 mb-2 group-hover:text-amber-clinical transition-colors">
                  Second Opinion Online
                </h3>
                <p className="text-xs text-muted leading-relaxed">
                  Multi-system specialist roundtable coordinated with your family physician.
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-pine">
                <span>Book a second medical opinion online</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Corporate Architecture */}
      <section className="cv-auto py-14 sm:py-20 bg-alabaster">
        <div className="container-page">
          <div className="max-w-2xl mb-10">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-pine mb-2.5">
              Two connected companies, one care standard.
            </h2>
            <p className="text-base text-muted">
              Health &amp; Harmony leads your doctor-supervised diet plan; Progno executes your daily meals.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="h-full rounded-xl border border-hairline bg-white p-6 sm:p-8">
                <div className="flex items-center justify-between border-b border-hairline pb-4 mb-5">
                  <div>
                    <span className="text-xs font-semibold text-pine-moss">
                      Parent company
                    </span>
                    <h3 className="font-serif text-2xl font-semibold text-pine mt-0.5">
                      Health &amp; Harmony (HnH)
                    </h3>
                  </div>
                  <span className="rounded-md bg-mist px-3 py-1 text-xs font-medium text-pine">
                    3 divisions
                  </span>
                </div>

                <div className="divide-y divide-hairline">
                  <Link
                    href="/programs"
                    className="group flex items-center justify-between gap-4 py-4 first:pt-0"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-mist text-pine">
                        <Stethoscope className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h4 className="font-serif text-lg font-semibold text-pine group-hover:text-amber-clinical transition-colors">
                          Clinical Nutritionist &amp; Consulting
                        </h4>
                        <p className="text-sm text-muted">
                          7 clinical programs with lab diagnostics and daily doctor audits.
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted shrink-0 group-hover:text-pine" aria-hidden="true" />
                  </Link>

                  <Link
                    href="/products"
                    prefetch={false}
                    className="group flex items-center justify-between gap-4 py-4"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-mist text-pine">
                        <Package className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h4 className="font-serif text-lg font-semibold text-pine group-hover:text-amber-clinical transition-colors">
                          Nutrition Products &amp; 7-Day Detox Plan
                        </h4>
                        <p className="text-sm text-muted">
                          Detox hampers, botanical infusions, and daily micronutrient support.
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted shrink-0 group-hover:text-pine" aria-hidden="true" />
                  </Link>

                  <Link
                    href="/second-opinions"
                    prefetch={false}
                    className="group flex items-center justify-between gap-4 py-4 last:pb-0"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-mist text-pine">
                        <Scale className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h4 className="font-serif text-lg font-semibold text-pine group-hover:text-amber-clinical transition-colors">
                          Second Opinions Online
                        </h4>
                        <p className="text-sm text-muted">
                          Allopathy, Ayurveda, Homeopathy, and Dental aligned.
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted shrink-0 group-hover:text-pine" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <Link
                href="/progno"
                prefetch={false}
                className="group h-full rounded-xl border border-pine/20 bg-pine p-7 sm:p-8 text-alabaster flex flex-col justify-between transition-colors hover:bg-pine-deep"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-6">
                    <span className="rounded-md bg-amber-clinical px-3 py-1 text-xs font-semibold text-white">
                      Child company
                    </span>
                    <div className="h-12 w-12 overflow-hidden rounded-xl bg-white p-1">
                      <Image
                        src="/images/progno-logo.png"
                        alt="Progno Custom Meal Facility logo"
                        width={48}
                        height={48}
                        className="h-full w-full object-contain"
                      />
                    </div>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-alabaster mb-3">
                    Progno Healthy Meal Delivery in {SITE_CONFIG.city}
                  </h3>
                  <p className="text-sm text-alabaster/85 leading-relaxed mb-6">
                    Calorie-counted meals, diabetic meal delivery, and high-protein meal delivery cooked under strict hygiene to match your doctor&apos;s chart.
                  </p>
                </div>
                <div className="pt-4 border-t border-alabaster/15 inline-flex items-center gap-2 text-sm font-semibold text-amber-bright">
                  <span>Explore Progno meal delivery</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Interactive Path Finder */}
      <section className="cv-auto py-12 sm:py-16 bg-mist border-y border-hairline">
        <div className="container-page">
          <ProgramMatcher />
        </div>
      </section>

      {/* 5. Interactive Healing Horizons Client Journey */}
      <section className="cv-auto py-14 sm:py-20 bg-alabaster">
        <div className="container-page">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-amber-clinical mb-2">
              Healing Horizons
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-pine mb-2.5">
              Six steps from enlistment to your personalised diet plan.
            </h2>
            <p className="text-base text-muted">
              Click any phase to inspect how our doctors map your baseline and build your protocol.
            </p>
          </div>

          <JourneyExplorer />
        </div>
      </section>

      {/* 6. Meet Your Doctor & Clinical Overview */}
      <section className="cv-auto py-14 sm:py-20 bg-mist border-y border-hairline">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5 rounded-2xl border border-hairline bg-white p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-pine text-alabaster">
                <UserCheck className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold text-amber-clinical">
                  Lead Clinical Director
                </p>
                <h2 className="font-serif text-2xl font-semibold text-pine">
                  Meet your doctor
                </h2>
              </div>
            </div>

            <div className="space-y-1.5 border-t border-hairline pt-4">
              <p className="font-serif text-xl font-semibold text-pine">
                {SITE_CONFIG.doctor.name}
              </p>
              <p className="text-sm font-medium text-pine-moss">
                {SITE_CONFIG.doctor.qualifications}
              </p>
              <p className="text-xs text-muted">
                Medical Registration: {SITE_CONFIG.doctor.regNo} · {SITE_CONFIG.doctor.experience}
              </p>
            </div>

            <p className="text-sm text-muted leading-relaxed">
              Serving {SITE_CONFIG.city} &amp; {SITE_CONFIG.serviceAreas.join(", ")} — online consultations across India.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-pine">
              Why a doctor-supervised diet plan outperforms generic templates
            </h2>
            <p className="text-base text-muted leading-relaxed">
              Whether you are searching for a clinical nutritionist for type 2 diabetes, PCOS, hypothyroidism, or fatty liver—or a sports nutritionist to sharpen athletic recovery—lasting results depend on objective diagnostics and daily follow-through. At Health &amp; Harmony, every personalised diet plan begins with a thorough History Session and Vitality Metrics lab evaluation, with doorstep sample collection available in {SITE_CONFIG.city}.
            </p>
            <p className="text-base text-muted leading-relaxed">
              Our multidisciplinary Specialist Roundtable bridges clinical medicine and nutritional intelligence, while Progno handles healthy meal delivery in {SITE_CONFIG.city}—offering diabetic meal delivery, calorie-counted meals, and high-protein meal delivery tailored to vegetarian, Jain, and regional preferences. Read more in our{" "}
              <Link
                href="/blog"
                prefetch={false}
                className="font-semibold text-pine underline hover:text-amber-clinical"
              >
                doctor-reviewed clinical nutrition blog
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* 7. Interactive Daily Audit Dashboard Preview */}
      <section className="cv-auto py-14 sm:py-20 bg-alabaster">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-pine leading-tight">
              Daily doctor audits inside tools you already know.
            </h2>
            <p className="text-base leading-relaxed text-muted">
              Every evening, your doctor reviews your Google Sheet, approves daily clearance, and checks in via Google Chat—no complicated new apps required.
            </p>
          </div>

          <div className="lg:col-span-7">
            <AuditDashboardPreview />
          </div>
        </div>
      </section>

      {/* 8. Featured Programs */}
      <section className="cv-auto py-14 sm:py-20 bg-mist border-y border-hairline">
        <div className="container-page">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-xl">
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-pine">
                Featured clinical pathways
              </h2>
            </div>
            <Link
              href="/programs"
              className="inline-flex items-center gap-2 text-sm font-semibold text-pine hover:text-amber-clinical transition-colors"
            >
              <span>Compare all 7 clinical nutrition programs</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <ProgramsAccordion />
        </div>
      </section>

      {/* 9. Results Strip & Consented Patient Testimonials */}
      <section className="cv-auto py-14 sm:py-20 bg-alabaster">
        <div className="container-page space-y-10">
          <div className="grid gap-6 sm:grid-cols-3 rounded-2xl border border-hairline bg-white p-6 sm:p-8">
            <div className="flex items-center gap-4">
              <Award className="h-6 w-6 text-amber-clinical shrink-0" aria-hidden="true" />
              <div>
                <p className="font-serif text-2xl font-semibold text-pine">6-Step Flow</p>
                <p className="text-xs text-muted">Healing Horizons clinical onboarding</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Clock className="h-6 w-6 text-amber-clinical shrink-0" aria-hidden="true" />
              <div>
                <p className="font-serif text-2xl font-semibold text-pine">Daily Audits</p>
                <p className="text-xs text-muted">Doctor-reviewed Google Sheets</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <ShieldCheck className="h-6 w-6 text-amber-clinical shrink-0" aria-hidden="true" />
              <div>
                <p className="font-serif text-2xl font-semibold text-pine">4 Systems</p>
                <p className="text-xs text-muted">Allopathy, Ayurveda, Homeopathy &amp; Dental</p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="font-serif text-3xl font-semibold text-pine mb-6">
              Patient outcomes &amp; stories
            </h2>
            <div className="grid gap-6 md:grid-cols-3">
              {TESTIMONIAL_SLOTS.map((t) => (
                <blockquote
                  key={t.name}
                  className="rounded-xl border border-hairline bg-white p-6 flex flex-col justify-between space-y-4"
                >
                  <p className="text-sm text-muted italic leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <footer className="border-t border-hairline pt-3 text-xs">
                    <p className="font-semibold text-pine">{t.name}</p>
                    <p className="text-pine-moss">{t.condition}</p>
                    <p className="text-muted mt-0.5">{t.result}</p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10. Progno Spotlight Banner */}
      <section className="cv-auto py-14 sm:py-20 bg-pine-deep text-alabaster">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-5">
            <PrognoMark variant="light" />
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold leading-tight">
              &ldquo;Because you can&apos;t control every variable in your schedule, we also control the kitchen.&rdquo;
            </h2>
            <p className="text-base text-alabaster/85 leading-relaxed max-w-xl">
              Progno prepares and delivers calorie-counted meals on schedule in {SITE_CONFIG.city}, synced to your doctor-prescribed chart.
            </p>
            <div className="pt-2">
              <Link
                href="/progno"
                prefetch={false}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-amber-clinical px-6 py-3 text-sm font-medium text-white hover:bg-amber-hover transition-colors"
              >
                <span>Explore Progno meal delivery</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-3.5">
            <div className="flex items-start gap-3.5 rounded-xl border border-alabaster/15 bg-pine p-4">
              <Sparkles className="h-5 w-5 text-amber-bright shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="font-sans text-sm font-semibold text-alabaster">
                  Zero Grocery Waste &amp; Mess-Free Kitchen
                </h3>
                <p className="text-xs text-alabaster/80 mt-1">
                  Skip daily sourcing, prep chaos, and cleanup.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3.5 rounded-xl border border-alabaster/15 bg-pine p-4">
              <Clock className="h-5 w-5 text-amber-bright shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="font-sans text-sm font-semibold text-alabaster">
                  Precision Timing &amp; Zero Skipped Meals
                </h3>
                <p className="text-xs text-alabaster/80 mt-1">
                  Delivered on schedule to match your custom chart.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3.5 rounded-xl border border-alabaster/15 bg-pine p-4">
              <ShieldCheck className="h-5 w-5 text-amber-bright shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="font-sans text-sm font-semibold text-alabaster">
                  Uncompromised Food Hygiene
                </h3>
                <p className="text-xs text-alabaster/80 mt-1">
                  Crafted under strictly monitored culinary hygiene standards.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Two-Column Sticky FAQ + Support Section (Almond Hours Pattern) */}
      <section className="cv-auto py-14 sm:py-20 bg-alabaster">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div>
              <p className="text-xs font-semibold text-amber-clinical mb-2">
                Clinical Clarity
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-pine mb-3">
                Frequently asked questions
              </h2>
              <p className="text-base text-muted leading-relaxed">
                Everything you need to know about daily Google Sheet audits, Progno meal delivery, and doctor-supervised nutrition.
              </p>
            </div>

            <div className="rounded-2xl border border-hairline bg-mist p-6 space-y-3">
              <h3 className="font-serif text-xl font-semibold text-pine">
                Still have questions?
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                Speak directly with our care coordinators on WhatsApp for a quick 5-minute goal check.
              </p>
              <WhatsAppButton
                message="Hello Health & Harmony, I have a question before enrolling."
                label="Message our care team"
                variant="secondary"
                className="w-full sm:w-auto min-h-[48px]"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <FaqAccordion />
          </div>
        </div>
      </section>
    </>
  );
}
