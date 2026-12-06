import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Stethoscope,
  Utensils,
  Package,
  Scale,
  FileSpreadsheet,
  MessageSquare,
  Video,
  FolderLock,
  Sparkles,
  Clock,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import { PROGRAMS } from "@/data/programs";
import { WORKSPACE_ECOSYSTEM } from "@/data/journey";
import { ProgramCard } from "@/components/ProgramCard";
import { JourneyExplorer } from "@/components/JourneyExplorer";
import { FaqAccordion } from "@/components/FaqAccordion";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { PrognoMark } from "@/components/BrandMark";

const WORKSPACE_ICONS = [
  FileSpreadsheet,
  MessageSquare,
  Video,
  FolderLock,
];

const SAMPLE_DAY_TIMELINE = [
  {
    time: "08:00 AM",
    label: "Metabolic chart & hydration check",
    detail: "Follow your personalized morning protocol & botanical infusion.",
    tag: "HnH Protocol",
  },
  {
    time: "01:00 PM",
    label: "Progno precision lunch delivery",
    detail: "Cooked to your doctor-prescribed macros. Zero prep or cleanup.",
    tag: "Progno Kitchen",
  },
  {
    time: "09:30 PM",
    label: "End-of-day doctor audit clearance",
    detail: "Your assigned doctor reviews your Google Sheet & approves daily progress.",
    tag: "Daily Audit",
  },
];

export default function HomePage() {
  const featuredPrograms = PROGRAMS.filter((p) => p.featured);

  return (
    <>
      {/* 1. Hero Section */}
      <section className="border-b border-hairline bg-alabaster py-16 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-hairline bg-mist px-3.5 py-1 text-xs font-medium text-pine">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-clinical" aria-hidden="true" />
              Health &amp; Harmony and Progno
            </p>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold tracking-tight text-pine leading-[1.1]">
              Doctor-led nutrition, daily audits, and meals cooked to your chart.
            </h1>

            <p className="max-w-xl text-base sm:text-lg leading-relaxed text-muted">
              Health &amp; Harmony pairs clinical diagnostics and daily doctor reviews with{" "}
              <strong className="font-semibold text-pine">Progno</strong>, our custom meal kitchen—removing guesswork and kitchen fatigue from your health routine.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/programs"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-pine px-7 py-3.5 text-sm font-medium text-alabaster transition-colors hover:bg-pine-deep"
              >
                <span>Explore 7 programs</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <WhatsAppButton
                message="Hello Health & Harmony, I would like to learn about your wellness programs."
                label="Consult on WhatsApp"
                variant="outline"
                className="px-7 py-3.5"
              />
            </div>
          </div>

          {/* Right: Live Sample Day Protocol Card (Memorable Anchor) */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-pine/20 bg-pine-deep p-6 sm:p-8 text-alabaster shadow-lg">
              <div className="flex items-center justify-between border-b border-alabaster/15 pb-4 mb-6">
                <div>
                  <p className="text-xs font-medium text-alabaster/65">
                    How a client day works
                  </p>
                  <h2 className="font-serif text-xl font-semibold text-alabaster mt-0.5">
                    Clinical rhythm in practice
                  </h2>
                </div>
                <span className="rounded-md bg-amber-clinical px-2.5 py-1 text-xs font-semibold text-white">
                  HnH + Progno
                </span>
              </div>

              <div className="space-y-4">
                {SAMPLE_DAY_TIMELINE.map((slot) => (
                  <div
                    key={slot.time}
                    className="rounded-xl border border-alabaster/10 bg-pine/70 p-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2.5">
                        <span className="text-xs font-semibold text-amber-clinical">
                          {slot.time}
                        </span>
                        <span className="text-xs text-alabaster/60">
                          {slot.tag}
                        </span>
                      </div>
                      <p className="font-serif text-base font-medium text-alabaster">
                        {slot.label}
                      </p>
                      <p className="text-xs text-alabaster/75 leading-relaxed">
                        {slot.detail}
                      </p>
                    </div>
                    <CheckCircle2
                      className="h-4 w-4 text-amber-clinical shrink-0 mt-1 hidden sm:block"
                      aria-hidden="true"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Corporate Architecture (2-Column Architectural Split) */}
      <section className="py-16 sm:py-24 bg-alabaster">
        <div className="container-page">
          <div className="max-w-2xl mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-pine mb-3">
              Two connected companies, one unified care standard.
            </h2>
            <p className="text-base text-muted leading-relaxed">
              Health &amp; Harmony leads your clinical strategy, nutrition products, and multi-system reviews, while Progno executes your daily meals.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Parent Company: HnH */}
            <div className="lg:col-span-7 rounded-xl border border-hairline bg-white p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-hairline pb-4 mb-6">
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
                  className="group flex items-start justify-between gap-4 py-4 first:pt-0"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-mist text-pine">
                      <Stethoscope className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h4 className="font-serif text-lg font-semibold text-pine group-hover:text-amber-clinical transition-colors">
                        Wellness Services &amp; Consulting
                      </h4>
                      <p className="text-sm text-muted mt-0.5">
                        Seven structured clinical programs with lab diagnostics, custom meal charts, and daily doctor audits.
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted shrink-0 mt-1 group-hover:text-pine" aria-hidden="true" />
                </Link>

                <Link
                  href="/products"
                  className="group flex items-start justify-between gap-4 py-4"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-mist text-pine">
                      <Package className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h4 className="font-serif text-lg font-semibold text-pine group-hover:text-amber-clinical transition-colors">
                        Nutrition Products
                      </h4>
                      <p className="text-sm text-muted mt-0.5">
                        Curated 7-day detox hampers, botanical digestive infusions, and clean daily micronutrient support.
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted shrink-0 mt-1 group-hover:text-pine" aria-hidden="true" />
                </Link>

                <Link
                  href="/second-opinions"
                  className="group flex items-start justify-between gap-4 py-4 last:pb-0"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-mist text-pine">
                      <Scale className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h4 className="font-serif text-lg font-semibold text-pine group-hover:text-amber-clinical transition-colors">
                        Second Opinions
                      </h4>
                      <p className="text-sm text-muted mt-0.5">
                        Multi-system clinical reviews bridging Allopathy, Ayurveda, Homeopathy, and Dental expertise.
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted shrink-0 mt-1 group-hover:text-pine" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Child Company: Progno */}
            <Link
              href="/progno"
              className="group lg:col-span-5 rounded-xl border border-pine/20 bg-pine p-7 sm:p-8 text-alabaster flex flex-col justify-between transition-colors hover:bg-pine-deep"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-6">
                  <span className="rounded-md bg-amber-clinical px-3 py-1 text-xs font-semibold text-white">
                    Child company
                  </span>
                  <Utensils className="h-5 w-5 text-alabaster/70" aria-hidden="true" />
                </div>
                <h3 className="font-serif text-3xl font-semibold text-alabaster mb-3">
                  Progno Custom Meal Facility
                </h3>
                <p className="text-sm text-alabaster/80 leading-relaxed mb-6">
                  Eliminate daily grocery runs, ingredient waste, and kitchen cleanup. Progno prepares and delivers every meal under strict hygiene standards, synced to your doctor-prescribed chart.
                </p>
              </div>
              <div className="pt-4 border-t border-alabaster/15 inline-flex items-center gap-2 text-sm font-semibold text-amber-clinical">
                <span>Explore Progno Kitchen</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Interactive Healing Horizons Client Journey */}
      <section className="py-16 sm:py-24 bg-mist border-y border-hairline">
        <div className="container-page">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-amber-clinical mb-2">
              Healing Horizons
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-pine mb-3">
              Six steps from enlistment to your personalized protocol.
            </h2>
            <p className="text-base text-muted">
              Select any phase below to see how our clinical team builds and delivers your roadmap.
            </p>
          </div>

          <JourneyExplorer />
        </div>
      </section>

      {/* 4. Daily Audits & Google Workspace Ecosystem (Specification List) */}
      <section className="py-16 sm:py-24 bg-alabaster">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5 space-y-5">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-pine leading-tight">
              Consistency backed by daily doctor audits.
            </h2>
            <p className="text-base leading-relaxed text-muted">
              At the close of each day, your assigned doctor reviews your progress, approves daily task clearance, and confirms your nutrition goals—giving you steady course correction without complicated apps.
            </p>
            <p className="text-sm leading-relaxed text-muted">
              Alongside nutrition audits, we provide tailored workout suggestions scaled to your fitness level and recovery capacity, tracked in a dedicated growth dashboard.
            </p>
          </div>

          <div className="lg:col-span-7 divide-y divide-hairline rounded-xl border border-hairline bg-white">
            {WORKSPACE_ECOSYSTEM.map((tool, index) => {
              const Icon = WORKSPACE_ICONS[index] ?? FileSpreadsheet;
              return (
                <div
                  key={tool.name}
                  className="flex flex-col sm:flex-row sm:items-center gap-4 p-5 sm:p-6"
                >
                  <div className="flex items-center gap-3.5 sm:w-56 shrink-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-mist text-pine">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-sans text-sm font-bold text-pine">
                        {tool.name}
                      </h3>
                      <p className="text-xs font-medium text-pine-moss">{tool.role}</p>
                    </div>
                  </div>
                  <p className="text-sm text-muted leading-relaxed">{tool.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Featured Programs */}
      <section className="py-16 sm:py-24 bg-mist border-y border-hairline">
        <div className="container-page">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div className="max-w-xl">
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-pine">
                Structured pathways for every pace.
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

          <div className="grid gap-6 lg:grid-cols-3">
            {featuredPrograms.map((program) => (
              <ProgramCard key={program.id} program={program} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Progno Spotlight Banner */}
      <section className="py-16 sm:py-24 bg-pine-deep text-alabaster">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-5">
            <PrognoMark variant="light" />
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold leading-tight">
              &ldquo;Because you can&apos;t control every variable in your schedule, we also control the kitchen.&rdquo;
            </h2>
            <p className="text-base text-alabaster/80 leading-relaxed max-w-2xl">
              Progno turns your nutritional intake into a predictable, high-performance constant—preparing and delivering every meal in sync with your doctor-prescribed health chart.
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

          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-start gap-3.5 rounded-xl border border-alabaster/15 bg-pine/70 p-4">
              <Sparkles className="h-5 w-5 text-amber-clinical shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="font-sans text-sm font-semibold text-alabaster">
                  Zero Grocery Waste &amp; Mess-Free Kitchen
                </h3>
                <p className="text-xs text-alabaster/75 mt-1">
                  Skip daily ingredient sourcing, prep chaos, and cleanup duty.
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
                  Delivered at dedicated times aligned to your custom meal chart.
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
                  Crafted under strictly monitored clinical and culinary hygiene standards.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQ Section */}
      <section className="py-16 sm:py-24 bg-alabaster">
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
