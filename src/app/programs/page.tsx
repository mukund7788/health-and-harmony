import type { Metadata } from "next";
import React from "react";
import { PROGRAMS } from "@/data/programs";
import { ProgramCard } from "@/components/ProgramCard";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "Wellness Programs",
  description:
    "Explore all 7 Health & Harmony wellness programs—from 3 Month Foundation and Active Sports to Post-Partum Rehab, Second Opinions, and 7 Days Detox.",
};

export default function ProgramsPage() {
  return (
    <div className="py-14 sm:py-20 bg-alabaster">
      <div className="container-page">
        <div className="max-w-3xl mb-12 space-y-4">
          <p className="text-xs font-semibold text-amber-clinical">
            Wellness services &amp; consulting
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-pine">
            Seven clinical pathways built around your pace.
          </h1>
          <p className="text-base sm:text-lg text-muted leading-relaxed">
            &ldquo;Do things at your own pace. Life&apos;s not a race.&rdquo; Choose a focused one-time evaluation, a 7-day metabolic reset, or a structured 90-day transformation with daily doctor audits.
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
              Not sure which program fits your needs?
            </h2>
            <p className="text-sm sm:text-base text-muted">
              Message our care team on WhatsApp for a quick recommendation based on your health goals and schedule.
            </p>
          </div>
          <WhatsAppButton
            message="Hello Health & Harmony, could you help me choose the right wellness program?"
            label="Get program guidance"
            variant="primary"
            className="shrink-0"
          />
        </div>
      </div>
    </div>
  );
}
