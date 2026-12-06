"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";
import { HEALING_HORIZONS_STEPS } from "@/data/journey";
import { WhatsAppButton } from "./WhatsAppButton";

export function JourneyExplorer() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = HEALING_HORIZONS_STEPS[activeIndex];

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
      {/* Left: Interactive 6-Step Vertical Index */}
      <div
        role="tablist"
        aria-label="Healing Horizons Client Journey Steps"
        className="lg:col-span-5 flex flex-col divide-y divide-hairline rounded-xl border border-hairline bg-white overflow-hidden"
      >
        {HEALING_HORIZONS_STEPS.map((item, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={item.step}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`journey-panel-${item.step}`}
              onClick={() => setActiveIndex(idx)}
              className={`flex items-center justify-between gap-4 px-5 py-4 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-pine ${
                isSelected
                  ? "bg-pine text-alabaster"
                  : "bg-transparent text-ink hover:bg-mist/70"
              }`}
            >
              <div className="flex items-center gap-4 min-w-0">
                <span
                  className={`font-sans text-xs font-semibold px-2.5 py-1 rounded-md shrink-0 ${
                    isSelected
                      ? "bg-amber-clinical text-white"
                      : "bg-mist text-pine"
                  }`}
                >
                  {item.step}
                </span>
                <div className="min-w-0">
                  <p
                    className={`font-serif text-lg font-semibold truncate ${
                      isSelected ? "text-alabaster" : "text-pine"
                    }`}
                  >
                    {item.title}
                  </p>
                  <p
                    className={`text-xs truncate ${
                      isSelected ? "text-alabaster/75" : "text-muted"
                    }`}
                  >
                    {item.subtitle}
                  </p>
                </div>
              </div>
              <ArrowRight
                className={`h-4 w-4 shrink-0 ${
                  isSelected ? "text-amber-clinical" : "text-muted/50"
                }`}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>

      {/* Right: Active Step Clinical Dossier Panel */}
      <div
        id={`journey-panel-${current.step}`}
        role="tabpanel"
        className="lg:col-span-7 rounded-xl border border-hairline bg-white p-7 sm:p-10 flex flex-col justify-between min-h-[380px]"
      >
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-5 mb-6">
            <div>
              <span className="text-xs font-semibold text-amber-clinical">
                Phase {current.step} of 06 — {current.subtitle}
              </span>
              <h3 className="font-serif text-3xl font-semibold text-pine mt-1">
                {current.title}
              </h3>
            </div>
            <span className="font-serif text-5xl font-semibold text-pine/10 select-none">
              {current.step}
            </span>
          </div>

          <p className="text-base leading-relaxed text-muted mb-7">
            {current.description}
          </p>

          <div className="rounded-lg bg-mist/70 border border-hairline p-5 mb-8">
            <p className="text-xs font-semibold text-pine mb-3">
              Key deliverables in this phase
            </p>
            <ul className="space-y-3">
              {current.highlights.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-sm text-ink"
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-pine-moss mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
              disabled={activeIndex === 0}
              aria-label="Previous journey step"
              className="inline-flex min-h-[48px] items-center gap-1 rounded-full border border-hairline px-4 py-2 text-xs font-medium text-pine hover:bg-mist disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>Previous</span>
            </button>
            <button
              type="button"
              onClick={() =>
                setActiveIndex((prev) =>
                  Math.min(HEALING_HORIZONS_STEPS.length - 1, prev + 1)
                )
              }
              disabled={activeIndex === HEALING_HORIZONS_STEPS.length - 1}
              aria-label="Next journey step"
              className="inline-flex min-h-[48px] items-center gap-1 rounded-full border border-hairline px-4 py-2 text-xs font-medium text-pine hover:bg-mist disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <span>Next</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <WhatsAppButton
            message={`Hello Health & Harmony, I would like to start Phase ${current.step} (${current.title}) and learn about enlistment.`}
            label="Start enlistment"
            variant="primary"
          />
        </div>
      </div>
    </div>
  );
}
