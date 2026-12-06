"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/contact";

interface WhatsAppButtonProps {
  message: string;
  label: string;
  variant?: "primary" | "secondary" | "outline";
  className?: string;
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function WhatsAppButton({
  message,
  label,
  variant = "primary",
  className = "",
}: WhatsAppButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-pine focus-visible:ring-offset-2";

  const variants = {
    primary: "bg-amber-clinical text-white hover:bg-amber-hover",
    secondary: "bg-pine text-alabaster hover:bg-pine-deep",
    outline: "border border-pine/25 bg-transparent text-pine hover:bg-mist",
  };

  function handleTrackClick() {
    if (typeof window !== "undefined" && typeof window.gtag === "function") {
      window.gtag("event", "generate_lead", {
        event_category: "WhatsApp",
        event_label: label,
      });
    }
  }

  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleTrackClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
