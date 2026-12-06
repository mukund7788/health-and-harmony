import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Stethoscope,
  Utensils,
  Package,
  Scale,
  Sparkles,
  Clock,
  ShieldCheck,
} from "lucide-react";
import { PROGRAMS } from "@/data/programs";
import { HeroSection } from "@/components/HeroSection";
import { SmoothReveal } from "@/components/MotionPrimitives";
import { ProgramMatcher } from "@/components/ProgramMatcher";
import { ProgramCard } from "@/components/ProgramCard";
import { JourneyExplorer } from "@/components/JourneyExplorer";
import { AuditDashboardPreview } from "@/components/AuditDashboardPreview";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PrognoMark } from "@/components/BrandMark";

export default function HomePage() {
  const featuredPrograms = PROGRAMS.filter((p) => p.featured);

  return (
    <>
      {/* 1. Ambient Motion & Photography Hero */}
      <HeroSection />

      {/* 2. Corporate Architecture (Concise 2-Column Split) */}
      <section className="py-14 sm:py-20 bg-alabaster">
        <div className="container-page">
          <SmoothReveal>
            <div className="max-w-2xl mb-10">
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-pine mb-2.5">
                Two connected companies, one care standard.
              </h2>
              <p className="text-base text-muted">
                Health &amp; Harmony leads your clinical strategy; Progno executes your daily meals.
              </p>
            </div>
          </SmoothReveal>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Parent Company: HnH */}
            <SmoothReveal className="lg:col-span-7">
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
                          Wellness Services &amp; Consulting
                        </h4>
                        <p className="text-sm text-muted">
                          7 clinical programs with diagnostics and daily doctor audits.
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted shrink-0 group-hover:text-pine" aria-hidden="true" />
                  </Link>

                  <Link
                    href="/products"
                    className="group flex items-center justify-between gap-4 py-4"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-mist text-pine">
                        <Package className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h4 className="font-serif text-lg font-semibold text-pine group-hover:text-amber-clinical transition-colors">
                          Nutrition Products
                        </h4>
                        <p className="text-sm text-muted">
                          7-day detox hampers, botanical infusions, and daily support.
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted shrink-0 group-hover:text-pine" aria-hidden="true" />
                  </Link>

                  <Link
                    href="/second-opinions"
                    className="group flex items-center justify-between gap-4 py-4 last:pb-0"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-mist text-pine">
                        <Scale className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h4 className="font-serif text-lg font-semibold text-pine group-hover:text-amber-clinical transition-colors">
                          Second Opinions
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
            </SmoothReveal>

            {/* Child Company: Progno */}
            <SmoothReveal delay={0.08} className="lg:col-span-5">
              <Link
                href="/progno"
                className="group h-full rounded-xl border border-pine/20 bg-pine p-7 sm:p-8 text-alabaster flex flex-col justify-between transition-colors hover:bg-pine-deep"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-6">
                    <span className="rounded-md bg-amber-clinical px-3 py-1 text-xs font-semibold text-white">
                      Child company
                    </span>
                    <Utensils className="h-5 w-5 text-alabaster/70" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-alabaster mb-3">
                    Progno Custom Meal Facility
                  </h3>
                  <p className="text-sm text-alabaster/80 leading-relaxed mb-6">
                    Zero grocery waste, zero kitchen mess, and meals cooked under strict hygiene to match your doctor&apos;s chart.
                  </p>
                </div>
                <div className="pt-4 border-t border-alabaster/15 inline-flex items-center gap-2 text-sm font-semibold text-amber-clinical">
                  <span>Explore Progno Kitchen</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </div>
              </Link>
            </SmoothReveal>
          </div>
        </div>
      </section>

      {/* 3. Interactive Path Finder */}
      <section className="py-12 sm:py-16 bg-mist border-y border-hairline">
        <div className="container-page">
          <SmoothReveal>
            <ProgramMatcher />
          </SmoothReveal>
        </div>
      </section>

      {/* 4. Interactive Healing Horizons Client Journey */}
      <section className="py-14 sm:py-20 bg-alabaster">
        <div className="container-page">
          <SmoothReveal>
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-semibold text-amber-clinical mb-2">
                Healing Horizons
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-pine mb-2.5">
                Six steps from enlistment to protocol.
              </h2>
              <p className="text-base text-muted">
                Click any phase to inspect how we map your baseline and build your plan.
              </p>
            </div>
          </SmoothReveal>

          <JourneyExplorer />
        </div>
      </section>

      {/* 5. Interactive Daily Audit Dashboard Preview */}
      <section className="py-14 sm:py-20 bg-mist border-y border-hairline">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:items-center">
          <SmoothReveal className="lg:col-span-5 space-y-4">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-pine leading-tight">
              Daily doctor audits inside tools you already know.
            </h2>
            <p className="text-base leading-relaxed text-muted">
              Every evening, your doctor reviews your Google Sheet, approves daily clearance, and checks in via Google Chat—no complicated new apps required.
            </p>
          </SmoothReveal>

          <SmoothReveal delay={0.08} className="lg:col-span-7">
            <AuditDashboardPreview />
          </SmoothReveal>
        </div>
      </section>

      {/* 6. Featured Programs */}
      <section className="py-14 sm:py-20 bg-alabaster">
        <div className="container-page">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-xl">
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-pine">
                Featured pathways
              </h2>
            </div>
            <Link
              href="/programs"
              className="inline-flex items-center gap-2 text-sm font-semibold text-pine hover:text-amber-clinical transition-colors"
            >
              <span>View all 7 programs</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredPrograms.map((program) => (
              <ProgramCard key={program.id} program={program} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Progno Spotlight Banner */}
      <section className="py-14 sm:py-20 bg-pine-deep text-alabaster">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-5">
            <PrognoMark variant="light" />
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold leading-tight">
              &ldquo;Because you can&apos;t control every variable in your schedule, we also control the kitchen.&rdquo;
            </h2>
            <p className="text-base text-alabaster/80 leading-relaxed max-w-xl">
              Progno prepares and delivers every meal on schedule, synced to your doctor-prescribed chart.
            </p>
            <div className="pt-2">
              <Link
                href="/progno"
                className="inline-flex items-center gap-2 rounded-full bg-amber-clinical px-6 py-3 text-sm font-medium text-white hover:bg-amber-hover transition-colors"
              >
                <span>Explore Progno</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-3.5">
            <div className="flex items-start gap-3.5 rounded-xl border border-alabaster/15 bg-pine/70 p-4">
              <Sparkles className="h-5 w-5 text-amber-clinical shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="font-sans text-sm font-semibold text-alabaster">
                  Zero Grocery Waste &amp; Mess-Free Kitchen
                </h3>
                <p className="text-xs text-alabaster/75 mt-1">
                  Skip daily sourcing, prep chaos, and cleanup.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3.5 rounded-xl border border-alabaster/15 bg-pine/70 p-4">
              <Clock className="h-5 w-5 text-amber-clinical shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="font-sans text-sm font-semibold text-alabaster">
                  Precision Timing &amp; Zero Skipped Meals
                </h3>
                <p className="text-xs text-alabaster/75 mt-1">
                  Delivered on schedule to match your custom chart.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3.5 rounded-xl border border-alabaster/15 bg-pine/70 p-4">
              <ShieldCheck className="h-5 w-5 text-amber-clinical shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="font-sans text-sm font-semibold text-alabaster">
                  Uncompromised Food Hygiene
                </h3>
                <p className="text-xs text-alabaster/75 mt-1">
                  Crafted under strictly monitored culinary hygiene standards.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FAQ Section */}
      <section className="py-14 sm:py-20 bg-alabaster">
        <div className="container-page max-w-4xl">
          <div className="text-center mb-10">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-pine">
              Common questions
            </h2>
          </div>

          <FaqAccordion />
        </div>
      </section>
    </>
  );
}
