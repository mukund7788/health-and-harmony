"use client";

import React, { useState } from "react";
import { CheckCircle2, Clock } from "lucide-react";
import { PROGRAMS } from "@/data/programs";
import { WhatsAppButton } from "./WhatsAppButton";

export function ProgramsAccordion() {
  const featured = PROGRAMS.filter((p) => p.featured);
  const [activeId, setActiveId] = useState(featured[0]?.id ?? "");

  return (
    <div className="rounded-2xl border border-hairline bg-white p-4 sm:p-6">
      <div className="flex flex-col lg:flex-row gap-4">
        {featured.map((program, idx) => {
          const isActive = program.id === activeId;
          return (
            <div
              key={program.id}
              onMouseEnter={() => setActiveId(program.id)}
              className={`rounded-xl border transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col justify-between overflow-hidden ${
                isActive
                  ? "lg:flex-[2.2] border-pine/30 bg-mist/80 p-6 sm:p-7"
                  : "lg:flex-1 border-hairline bg-alabaster p-5 sm:p-6 hover:border-pine/25"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-sans text-xs font-semibold text-amber-clinical">
                    0{idx + 1} · {program.badge}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-muted">
                    <Clock className="h-3.5 w-3.5 text-pine-moss" aria-hidden="true" />
                    {program.duration}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveId(program.id)}
                  aria-expanded={isActive}
                  className="text-left w-full min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-pine rounded"
                >
                  <h3 className="font-serif text-2xl font-semibold text-pine mb-2">
                    {program.name}
                  </h3>
                </button>

                <p className="text-sm text-muted leading-relaxed mb-4">
                  {program.summary}
                </p>

                {isActive && (
                  <ul className="space-y-2 border-t border-hairline pt-4 mb-5">
                    {program.inclusions.slice(0, 4).map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-ink"
                      >
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-pine-moss mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="pt-3 border-t border-hairline">
                {isActive ? (
                  <WhatsAppButton
                    message={`Hello Health & Harmony, I would like to enroll in "${program.name}".`}
                    label={`Inquire about ${program.name}`}
                    variant="primary"
                    className="w-full min-h-[48px]"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setActiveId(program.id)}
                    className="w-full min-h-[44px] rounded-full border border-pine/20 px-4 py-2 text-xs font-semibold text-pine hover:bg-mist transition-colors"
                  >
                    Inspect pathway
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
