import React from "react";
import Image from "next/image";

interface BrandMarkProps {
  variant?: "light" | "dark";
  showSubtext?: boolean;
}

export function BrandMark({
  variant = "dark",
  showSubtext = true,
}: BrandMarkProps) {
  const textColor = variant === "light" ? "text-alabaster" : "text-pine";
  const subColor = variant === "light" ? "text-alabaster/80" : "text-muted";

  return (
    <div className="inline-flex items-center gap-3">
      <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-white border border-hairline p-0.5">
        <Image
          src="/images/hnh-logo.png"
          alt="Health & Harmony official logo"
          width={40}
          height={40}
          className="h-full w-full object-contain"
        />
      </div>
      <div className="flex flex-col leading-tight">
        <span className={`font-serif text-lg font-semibold tracking-tight ${textColor}`}>
          Health &amp; Harmony
        </span>
        {showSubtext && (
          <span className={`text-[11px] font-medium ${subColor}`}>
            Clinical wellness &amp; Progno
          </span>
        )}
      </div>
    </div>
  );
}

export function PrognoMark({ variant = "dark" }: { variant?: "light" | "dark" }) {
  const textColor = variant === "light" ? "text-alabaster" : "text-pine";
  const borderCol = variant === "light" ? "border-alabaster/25" : "border-pine/20";

  return (
    <span
      className={`inline-flex items-center gap-2.5 rounded-full border ${borderCol} px-3.5 py-1.5 text-xs font-medium ${textColor}`}
    >
      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-0.5">
        <Image
          src="/images/progno-logo.png"
          alt="Progno official logo"
          width={24}
          height={24}
          className="h-full w-full object-contain"
        />
      </span>
      <span>Progno custom meal facility</span>
    </span>
  );
}
