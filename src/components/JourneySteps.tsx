import React from "react";
import { HEALING_HORIZONS_STEPS } from "@/data/journey";

export function JourneySteps() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {HEALING_HORIZONS_STEPS.map((item) => (
        <div
          key={item.step}
          className="group rounded-2xl border border-hairline bg-white/80 p-6 transition-all duration-200 hover:border-forest/30 hover:shadow-md"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-forest text-sm font-bold text-cream">
              {item.step}
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-sage">
              {item.subtitle}
            </span>
          </div>

          <h3 className="font-serif text-xl font-semibold text-forest mb-2">
            {item.title}
          </h3>

          <p className="text-sm leading-relaxed text-slate mb-4">
            {item.description}
          </p>

          <ul className="space-y-1.5 border-t border-hairline pt-3.5">
            {item.highlights.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2 text-xs text-charcoal"
              >
                <span
                  className="mt-1.5 h-1.5 w-1.5 rounded-full bg-terracotta shrink-0"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
