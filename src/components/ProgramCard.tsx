import React from "react";
import { CheckCircle2, ChevronDown, Clock } from "lucide-react";
import type { Program } from "@/data/programs";
import { WhatsAppButton } from "./WhatsAppButton";

interface ProgramCardProps {
  program: Program;
}

export function ProgramCard({ program }: ProgramCardProps) {
  return (
    <article
      className={`flex flex-col justify-between rounded-xl border p-6 sm:p-7 ${
        program.featured
          ? "border-pine/30 bg-mist/60"
          : "border-hairline bg-white"
      }`}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <span className="inline-flex items-center rounded-md bg-pine/10 px-2.5 py-1 text-xs font-medium text-pine">
            {program.badge}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted">
            <Clock className="h-3.5 w-3.5 text-pine-moss" aria-hidden="true" />
            {program.duration}
          </span>
        </div>

        <h3 className="font-serif text-2xl font-semibold text-pine mb-2">
          {program.name}
        </h3>

        <p className="text-sm leading-relaxed text-muted mb-5">
          {program.summary}
        </p>

        {/* Zero-JS Native Disclosure */}
        <details className="group border-t border-hairline pt-3.5 mb-5">
          <summary className="flex cursor-pointer list-none items-center justify-between text-xs font-semibold text-pine py-2 min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-pine rounded">
            <span>View clinical inclusions ({program.inclusions.length})</span>
            <ChevronDown
              className="h-4 w-4 text-pine-moss transition-transform duration-150 group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <ul className="space-y-2 pt-2">
            {program.inclusions.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm text-ink"
              >
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-pine-moss mt-0.5"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </details>
      </div>

      <div className="pt-4 border-t border-hairline flex flex-col gap-3">
        <p className="text-xs text-muted">
          Consultation-based pricing · Inquire for details
        </p>
        <WhatsAppButton
          message={`Hello Health & Harmony, I would like to know more about the "${program.name}" program.`}
          label={`Inquire about ${program.name}`}
          variant={program.featured ? "primary" : "secondary"}
          className="w-full min-h-[48px]"
        />
      </div>
    </article>
  );
}
