"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Check, Sparkles, Utensils, FlaskConical } from "lucide-react";
import { PROGRAMS } from "@/data/programs";
import { WhatsAppButton } from "./WhatsAppButton";

const GOAL_MAP = [
  {
    id: "3-month-foundation",
    label: "90-Day Habit Reset",
    prognoFit: "Recommended with Progno daily meals",
    doorstepLabs: true,
  },
  {
    id: "single-sitting-insight",
    label: "Quick Doctor Clarity",
    prognoFit: "Optional custom meal chart",
    doorstepLabs: true,
  },
  {
    id: "active-sports",
    label: "Sports & Recovery",
    prognoFit: "High-protein Progno meal sync",
    doorstepLabs: true,
  },
  {
    id: "specific-condition",
    label: "Specific Condition",
    prognoFit: "Condition-tailored Progno meals",
    doorstepLabs: true,
  },
  {
    id: "post-partum-rehab",
    label: "Post-Partum Care",
    prognoFit: "Zero-prep Progno recovery meals",
    doorstepLabs: true,
  },
  {
    id: "second-opinions",
    label: "Second Opinion",
    prognoFit: "4-system medical alignment",
    doorstepLabs: true,
  },
  {
    id: "7-days-detox",
    label: "7-Day Detox",
    prognoFit: "Includes 7-day detox hamper",
    doorstepLabs: false,
  },
];

export function ProgramMatcher() {
  const [selectedId, setSelectedId] = useState(GOAL_MAP[0].id);
  const shouldReduceMotion = useReducedMotion();

  const activeGoal = GOAL_MAP.find((g) => g.id === selectedId) ?? GOAL_MAP[0];
  const matchedProgram =
    PROGRAMS.find((p) => p.id === selectedId) ?? PROGRAMS[0];

  return (
    <div className="rounded-2xl border border-hairline bg-white p-6 sm:p-8 lg:p-10 shadow-sm">
      <div className="mb-7">
        <p className="text-xs font-semibold text-amber-clinical mb-1.5">
          Interactive Path Finder
        </p>
        <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-pine">
          What brings you to Health &amp; Harmony?
        </h2>
      </div>

      {/* Goal Selector Pills */}
      <div
        role="group"
        aria-label="Select your wellness goal"
        className="flex flex-wrap gap-2.5 mb-8"
      >
        {GOAL_MAP.map((goal) => {
          const isSelected = goal.id === selectedId;
          return (
            <button
              key={goal.id}
              type="button"
              onClick={() => setSelectedId(goal.id)}
              aria-pressed={isSelected}
              className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-pine ${
                isSelected
                  ? "text-alabaster"
                  : "border border-hairline bg-alabaster text-muted hover:bg-mist hover:text-pine"
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId={shouldReduceMotion ? undefined : "matcher-pill"}
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-pine"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">{goal.label}</span>
            </button>
          );
        })}
      </div>

      {/* Animated Match Output */}
      <AnimatePresence mode="wait">
        <motion.div
          key={matchedProgram.id}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.22 }}
          className="rounded-xl border border-pine/15 bg-mist/60 p-6 sm:p-7 grid gap-6 lg:grid-cols-12 lg:items-center"
        >
          <div className="lg:col-span-8 space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-md bg-pine px-2.5 py-1 text-xs font-semibold text-alabaster">
                Recommended Match
              </span>
              <span className="text-xs font-medium text-pine-moss">
                {matchedProgram.duration}
              </span>
            </div>

            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-pine">
              {matchedProgram.name}
            </h3>

            <p className="text-sm sm:text-base text-muted leading-relaxed max-w-2xl">
              {matchedProgram.summary}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-medium text-pine border border-hairline">
                <Utensils className="h-3.5 w-3.5 text-amber-clinical" aria-hidden="true" />
                {activeGoal.prognoFit}
              </span>
              {activeGoal.doorstepLabs && (
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-medium text-pine border border-hairline">
                  <FlaskConical className="h-3.5 w-3.5 text-pine-moss" aria-hidden="true" />
                  Doorstep lab sample collection
                </span>
              )}
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-medium text-pine border border-hairline">
                <Sparkles className="h-3.5 w-3.5 text-pine-moss" aria-hidden="true" />
                {matchedProgram.inclusions.length} clinical inclusions
              </span>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-3 lg:items-end">
            <ul className="space-y-1.5 text-xs text-ink w-full lg:text-right mb-1">
              {matchedProgram.inclusions.slice(0, 2).map((inc) => (
                <li
                  key={inc}
                  className="inline-flex items-center gap-1.5 lg:justify-end w-full"
                >
                  <Check className="h-3.5 w-3.5 text-pine-moss shrink-0" aria-hidden="true" />
                  <span className="truncate">{inc}</span>
                </li>
              ))}
            </ul>
            <WhatsAppButton
              message={`Hello Health & Harmony, I used the path finder and would like to start "${matchedProgram.name}".`}
              label={`Start ${matchedProgram.name}`}
              variant="primary"
              className="w-full lg:w-auto"
            />
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
