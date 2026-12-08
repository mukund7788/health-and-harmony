import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";

const SAMPLE_DAY_TIMELINE = [
  {
    time: "08:00 AM",
    label: "Metabolic chart & hydration",
    tag: "HnH Protocol",
  },
  {
    time: "01:00 PM",
    label: "Progno precision lunch delivery",
    tag: "Progno Kitchen",
  },
  {
    time: "09:30 PM",
    label: "Doctor Google Sheet clearance",
    tag: "Daily Audit",
  },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-hairline bg-alabaster py-12 sm:py-16 lg:py-20">
      <div className="container-page relative grid gap-10 lg:grid-cols-12 lg:items-center">
        {/* Left: Crisp Editorial Typography (Zero entrance animation) */}
        <div className="lg:col-span-6 space-y-6">
          <p className="inline-flex items-center gap-2 rounded-full border border-hairline bg-mist px-3.5 py-1.5 text-xs font-medium text-pine">
            <span className="h-2 w-2 rounded-full bg-amber-clinical" aria-hidden="true" />
            Health &amp; Harmony and Progno
          </p>

          <h1 className="font-serif text-[2.25rem] sm:text-[3rem] lg:text-[3.5rem] font-semibold tracking-tight text-pine leading-[1.1]">
            Doctor-Led Diet Programs &amp; Custom Meal Delivery for Diabetes, PCOS &amp; Weight Loss
          </h1>

          <p className="max-w-xl text-base sm:text-lg leading-relaxed text-muted">
            Doctor-supervised medical nutrition therapy and daily Google Sheet audits paired with{" "}
            <strong className="font-semibold text-pine">Progno</strong> healthy meal delivery—personalised to your biology.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <Link
              href="/programs"
              className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-pine px-7 py-3 text-sm font-semibold text-alabaster transition-colors hover:bg-pine-deep"
            >
              <span>Explore 7 programs</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:translate-x-1.5"
                aria-hidden="true"
              />
            </Link>
            <WhatsAppButton
              message="Hello Health & Harmony, I would like to learn about your wellness programs."
              label="Consult on WhatsApp"
              variant="outline"
              className="min-h-[48px] px-7 py-3"
            />
          </div>
        </div>

        {/* Right: LCP Hero Image + Clinical Rhythm Card */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative overflow-hidden rounded-2xl border border-hairline bg-mist">
            <Image
              src="/images/detox-hamper.jpg"
              alt="Doctor-curated Health & Harmony clinical nutrition kit and botanical infusions for metabolic wellness"
              width={1200}
              height={896}
              priority
              fetchPriority="high"
              quality={70}
              sizes="(max-width:768px) calc(100vw - 32px), 574px"
              className="h-52 sm:h-64 w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-pine-deep/85 via-pine-deep/15 to-transparent" />
            <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 flex flex-wrap items-center justify-between gap-2 text-alabaster">
              <span className="text-xs font-medium bg-[#091F16]/95 px-3 py-1.5 rounded-full border border-alabaster/20">
                Clinical science · Nutritional intelligence
              </span>
              <span className="rounded-md bg-amber-clinical px-2.5 py-1 text-xs font-semibold text-white">
                HnH + Progno
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-pine/15 bg-pine-deep p-5 sm:p-6 text-alabaster shadow-md">
            <div className="flex items-center justify-between border-b border-alabaster/15 pb-3 mb-4">
              <h2 className="font-serif text-lg font-semibold text-alabaster">
                A typical client day
              </h2>
              <span className="text-xs text-alabaster/80">Zero guesswork</span>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {SAMPLE_DAY_TIMELINE.map((slot) => (
                <div
                  key={slot.time}
                  className="rounded-xl border border-alabaster/15 bg-pine p-3.5"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-semibold text-amber-bright">
                      {slot.time}
                    </span>
                    <CheckCircle2
                      className="h-3.5 w-3.5 text-amber-bright"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="font-serif text-sm font-medium text-alabaster leading-snug">
                    {slot.label}
                  </p>
                  <p className="text-xs text-alabaster/80 mt-1">{slot.tag}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Verdant-style Edge-Faded Clinical Pillars Marquee */}
      <div className="mt-12 border-t border-hairline pt-6 overflow-hidden marquee-mask">
        <div className="animate-marquee gap-8 items-center text-sm font-serif text-pine/80 select-none">
          {[
            "Diabetes & Prediabetes",
            "PCOS & Hormonal Balance",
            "Thyroid Care",
            "Weight Loss & Metabolic Reset",
            "Fatty Liver & Gut Health",
            "Sports Performance",
            "Post-Partum Rehab",
            "Online Second Opinions",
            "Progno Custom Meals",
            "Diabetes & Prediabetes",
            "PCOS & Hormonal Balance",
            "Thyroid Care",
            "Weight Loss & Metabolic Reset",
            "Fatty Liver & Gut Health",
            "Sports Performance",
            "Post-Partum Rehab",
            "Online Second Opinions",
            "Progno Custom Meals",
          ].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span>{item}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-amber-clinical" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
