"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/data/faq";

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);

  return (
    <div className="divide-y divide-hairline rounded-xl border border-hairline bg-white">
      {FAQS.map((faq) => {
        const isOpen = openId === faq.id;
        return (
          <div key={faq.id} className="px-6 py-4">
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : faq.id)}
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${faq.id}`}
              className="flex min-h-[48px] w-full items-center justify-between gap-4 py-1 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-pine rounded-lg"
            >
              <span className="font-serif text-lg font-semibold text-pine">
                {faq.question}
              </span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-pine-moss transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-pine" : ""
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div
                id={`faq-panel-${faq.id}`}
                className="pt-2 pb-1 text-sm leading-relaxed text-muted"
              >
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
