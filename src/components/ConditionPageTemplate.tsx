import React from "react";
import Link from "next/link";
import { CheckCircle2, ArrowRight, FlaskConical, Utensils } from "lucide-react";
import type { ConditionPageData } from "@/data/conditions";
import { CONDITIONS } from "@/data/conditions";
import { WhatsAppButton } from "./WhatsAppButton";
import { JsonLd, buildBreadcrumbSchema } from "./JsonLd";
import { SITE_CONFIG, buildCanonical } from "@/data/seo-config";

interface ConditionPageTemplateProps {
  condition: ConditionPageData;
}

export function ConditionPageTemplate({ condition }: ConditionPageTemplateProps) {
  const pageUrl = buildCanonical(`/${condition.slug}`);

  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", url: buildCanonical("/") },
    { name: "Programs", url: buildCanonical("/programs") },
    { name: condition.title, url: pageUrl },
  ]);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: condition.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };

  const therapySchema = {
    "@context": "https://schema.org",
    "@type": "MedicalTherapy",
    name: condition.h1,
    description: condition.metaDescription,
    provider: {
      "@type": "MedicalBusiness",
      name: SITE_CONFIG.brandName,
      url: SITE_CONFIG.siteUrl,
    },
  };

  const related = CONDITIONS.filter((c) => c.slug !== condition.slug).slice(0, 3);

  return (
    <div className="bg-alabaster py-14 sm:py-20">
      <JsonLd data={[breadcrumb, faqSchema, therapySchema]} />
      <div className="container-page space-y-14">
        {/* Hero */}
        <header className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold text-amber-clinical">
            {condition.eyebrow}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-pine leading-tight">
            {condition.h1}
          </h1>
          <p className="text-base sm:text-lg text-muted leading-relaxed">
            {condition.intro}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <WhatsAppButton
              message={`Hello Health & Harmony, I would like to book a consultation for ${condition.title}.`}
              label={`Consult for ${condition.title}`}
              variant="primary"
            />
            <Link
              href="/progno"
              className="inline-flex items-center gap-2 rounded-full border border-pine/25 px-6 py-2.5 text-sm font-medium text-pine hover:bg-mist transition-colors"
            >
              <Utensils className="h-4 w-4" aria-hidden="true" />
              <span>Pair with Progno meal delivery</span>
            </Link>
          </div>
        </header>

        {/* Biomarkers + Protocol Pillars */}
        <section className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4 rounded-xl border border-hairline bg-white p-6">
            <div className="flex items-center gap-2.5 mb-4">
              <FlaskConical className="h-5 w-5 text-pine" aria-hidden="true" />
              <h2 className="font-serif text-xl font-semibold text-pine">
                Key Biomarkers Reviewed
              </h2>
            </div>
            <ul className="space-y-2.5">
              {condition.biomarkers.map((marker) => (
                <li
                  key={marker}
                  className="flex items-start gap-2.5 text-sm text-ink"
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-pine-moss mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{marker}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-8 grid gap-5 sm:grid-cols-3">
            {condition.protocolPillars.map((pillar) => (
              <div
                key={pillar.heading}
                className="rounded-xl border border-hairline bg-mist/60 p-6"
              >
                <h2 className="font-serif text-xl font-semibold text-pine mb-2">
                  {pillar.heading}
                </h2>
                <p className="text-sm text-muted leading-relaxed">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Sample Day */}
        <section className="rounded-2xl border border-pine/20 bg-pine-deep p-7 sm:p-10 text-alabaster">
          <div className="max-w-2xl mb-6">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold">
              Sample daily clinical meal structure
            </h2>
            <p className="text-sm text-alabaster/75 mt-1">
              Calorie-counted and customized to your lab baseline, including vegetarian and Jain options.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {condition.sampleDay.map((slot) => (
              <div
                key={slot.meal}
                className="rounded-xl border border-alabaster/15 bg-pine/70 p-4"
              >
                <p className="text-xs font-semibold text-amber-clinical mb-1">
                  {slot.meal}
                </p>
                <p className="text-sm text-alabaster/90 leading-relaxed">
                  {slot.focus}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Long-form Medical Nutrition Therapy Sections */}
        <section className="max-w-4xl space-y-8">
          {condition.longFormSections.map((sec) => (
            <div key={sec.heading} className="space-y-3">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-pine">
                {sec.heading}
              </h2>
              {sec.paragraphs.map((p, i) => (
                <p key={i} className="text-base leading-relaxed text-muted">
                  {p}
                </p>
              ))}
            </div>
          ))}
        </section>

        {/* Condition FAQ */}
        <section className="max-w-4xl space-y-4">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-pine">
            Frequently asked questions
          </h2>
          <div className="divide-y divide-hairline rounded-xl border border-hairline bg-white">
            {condition.faqs.map((f) => (
              <div key={f.id} className="p-6 space-y-1.5">
                <h3 className="font-serif text-lg font-semibold text-pine">
                  {f.question}
                </h3>
                <p className="text-sm text-muted leading-relaxed">{f.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Internal Links + Recommended Program CTA */}
        <section className="rounded-xl border border-hairline bg-mist p-7 sm:p-9 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-hairline pb-6">
            <div>
              <p className="text-xs font-semibold text-pine-moss">
                Recommended clinical pathway
              </p>
              <h2 className="font-serif text-2xl font-semibold text-pine mt-1">
                {condition.recommendedProgram}
              </h2>
              <p className="text-sm text-muted mt-1">
                Serving {SITE_CONFIG.city} &amp; {SITE_CONFIG.serviceAreas.join(", ")} — online consultations across India.
              </p>
            </div>
            <WhatsAppButton
              message={`Hello Health & Harmony, I want to enroll in ${condition.recommendedProgram} for ${condition.title}.`}
              label="Book consultation on WhatsApp"
              variant="primary"
              className="shrink-0"
            />
          </div>

          <div>
            <p className="text-xs font-semibold text-pine mb-3">
              Explore related clinical nutrition programs
            </p>
            <div className="flex flex-wrap gap-4">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/${r.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-pine hover:text-amber-clinical transition-colors"
                >
                  <span>{r.title} diet program</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              ))}
              <Link
                href="/programs"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-pine hover:text-amber-clinical transition-colors"
              >
                <span>Compare all 7 clinical nutrition programs</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
