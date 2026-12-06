"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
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
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-hairline bg-alabaster py-14 sm:py-20 lg:py-24">
      {/* Subtle Living Botanical Motion Backdrop */}
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          animate={{ scale: [1, 1.06, 1], opacity: [0.45, 0.7, 0.45] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -top-36 -right-24 h-[460px] w-[460px] rounded-full bg-mist blur-3xl"
        />
      )}

      <div className="container-page relative grid gap-10 lg:grid-cols-12 lg:items-center">
        {/* Left: Crisp Editorial Typography */}
        <motion.div
          initial={false}
          animate={shouldReduceMotion ? undefined : { y: [8, 0] }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 space-y-6"
        >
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
              className="inline-flex items-center justify-center gap-2 rounded-full bg-pine px-7 py-3.5 text-sm font-semibold text-alabaster transition-colors hover:bg-pine-deep"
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
        </motion.div>

        {/* Right: Visual Photography + Animated Clinical Rhythm */}
        <motion.div
          initial={false}
          animate={shouldReduceMotion ? undefined : { y: [12, 0] }}
          transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 space-y-4"
        >
          {/* Editorial Photo Banner */}
          <div className="relative h-52 sm:h-64 w-full overflow-hidden rounded-2xl border border-hairline bg-mist">
            <Image
              src="/images/detox-hamper.jpg"
              alt="Doctor-curated Health & Harmony clinical nutrition kit and botanical infusions for metabolic wellness"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-pine-deep/75 via-pine-deep/20 to-transparent" />
            <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 flex flex-wrap items-center justify-between gap-2 text-alabaster">
              <span className="text-xs font-medium bg-pine-deep/80 backdrop-blur-sm px-3 py-1.5 rounded-full border border-alabaster/15">
                Clinical science · Nutritional intelligence
              </span>
              <span className="rounded-md bg-amber-clinical px-2.5 py-1 text-xs font-semibold text-white">
                HnH + Progno
              </span>
            </div>
          </div>

          {/* Live Daily Rhythm Strip */}
          <div className="rounded-2xl border border-pine/15 bg-pine-deep p-5 sm:p-6 text-alabaster shadow-md">
            <div className="flex items-center justify-between border-b border-alabaster/15 pb-3 mb-4">
              <h2 className="font-serif text-lg font-semibold text-alabaster">
                A typical client day
              </h2>
              <span className="text-xs text-alabaster/70">Zero guesswork</span>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {SAMPLE_DAY_TIMELINE.map((slot) => (
                <motion.div
                  key={slot.time}
                  initial={false}
                  whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-xl border border-alabaster/10 bg-pine/70 p-3.5"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] font-semibold text-amber-clinical">
                      {slot.time}
                    </span>
                    <CheckCircle2
                      className="h-3.5 w-3.5 text-amber-clinical"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="font-serif text-sm font-medium text-alabaster leading-snug">
                    {slot.label}
                  </p>
                  <p className="text-[11px] text-alabaster/65 mt-1">{slot.tag}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
