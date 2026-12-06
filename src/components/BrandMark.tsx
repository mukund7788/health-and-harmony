import React from "react";

interface BrandMarkProps {
  variant?: "light" | "dark";
  showSubtext?: boolean;
}

export function BrandMark({
  variant = "dark",
  showSubtext = true,
}: BrandMarkProps) {
  const textColor = variant === "light" ? "text-alabaster" : "text-pine";
  const subColor = variant === "light" ? "text-alabaster/70" : "text-muted";
  const strokeCol = variant === "light" ? "#FCFCFA" : "#0F2E22";
  const accentFill = "#B86B11";

  return (
    <div className="inline-flex items-center gap-3">
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1.5"
          y="1.5"
          width="33"
          height="33"
          rx="8"
          stroke={strokeCol}
          strokeOpacity="0.25"
          strokeWidth="1.2"
        />
        <path
          d="M18 8C13.8 12.2 12 16.5 12 20.5C12 24 14.7 26.8 18 26.8C21.3 26.8 24 24 24 20.5C24 16.5 22.2 12.2 18 8Z"
          stroke={strokeCol}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M18 12V25M18 18.5L21.2 16M18 21.2L14.8 18.5"
          stroke={strokeCol}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <circle cx="18" cy="8" r="2" fill={accentFill} />
      </svg>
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
      className={`inline-flex items-center gap-2 rounded-full border ${borderCol} px-3.5 py-1 text-xs font-medium ${textColor}`}
    >
      <span className="h-2 w-2 rounded-full bg-amber-clinical" aria-hidden="true" />
      Progno custom meal facility
    </span>
  );
}
