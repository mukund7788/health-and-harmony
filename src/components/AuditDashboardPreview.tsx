"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  FileSpreadsheet,
  MessageSquare,
  Video,
  CheckCircle2,
  TrendingUp,
} from "lucide-react";

const AUDIT_TABS = [
  {
    id: "sheets",
    label: "Daily Sheet Audit",
    icon: FileSpreadsheet,
    badge: "Google Sheets",
    status: "Approved at 9:30 PM",
    headline: "End-of-day doctor clearance",
    metrics: [
      { name: "Morning Hydration & Infusion", value: "Completed", ok: true },
      { name: "Progno Charted Lunch (Macros)", value: "100% On-Track", ok: true },
      { name: "Evening Recovery Walk", value: "35 min logged", ok: true },
    ],
  },
  {
    id: "chat",
    label: "Doctor Check-in",
    icon: MessageSquare,
    badge: "Google Chat & Meet",
    status: "Direct clinical channel",
    headline: "Real-time guidance without app clutter",
    metrics: [
      { name: "Daily Doubt Resolution", value: "Active on Chat", ok: true },
      { name: "Specialist Roundtable", value: "Scheduled on Meet", ok: true },
      { name: "Lab Reports Vault", value: "Synced to Drive", ok: true },
    ],
  },
  {
    id: "growth",
    label: "Growth Dashboard",
    icon: TrendingUp,
    badge: "Workout & Biomarkers",
    status: "Optimal Zone",
    headline: "Compound progress over weeks",
    metrics: [
      { name: "Energy & Digestive Rest", value: "+32% trend", ok: true },
      { name: "Tailored Workout Adherence", value: "6 / 7 days", ok: true },
      { name: "Metabolic Baseline", value: "Updated via Labs", ok: true },
    ],
  },
];

export function AuditDashboardPreview() {
  const [activeId, setActiveId] = useState(AUDIT_TABS[0].id);
  const shouldReduceMotion = useReducedMotion();
  const active = AUDIT_TABS.find((t) => t.id === activeId) ?? AUDIT_TABS[0];

  return (
    <div className="rounded-2xl border border-hairline bg-white p-5 sm:p-7 shadow-sm">
      {/* Tabs */}
      <div
        role="tablist"
        aria-label="Daily audit system preview"
        className="flex flex-wrap gap-2 border-b border-hairline pb-4 mb-6"
      >
        {AUDIT_TABS.map((tab) => {
          const Icon = tab.icon;
          const isSelected = tab.id === activeId;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveId(tab.id)}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                isSelected
                  ? "bg-pine text-alabaster"
                  : "bg-mist/70 text-muted hover:text-pine"
              }`}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Animated Dashboard Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-xs font-medium text-pine-moss">
                {active.badge}
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-pine">
                {active.headline}
              </h3>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-tint border border-amber-clinical/30 px-3 py-1 text-xs font-semibold text-amber-clinical">
              <Video className="h-3 w-3 hidden" aria-hidden="true" />
              {active.status}
            </span>
          </div>

          <div className="divide-y divide-hairline rounded-xl border border-hairline bg-alabaster">
            {active.metrics.map((m) => (
              <div
                key={m.name}
                className="flex items-center justify-between gap-4 px-4 py-3.5 text-sm"
              >
                <span className="font-medium text-ink">{m.name}</span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-pine">
                  <CheckCircle2 className="h-4 w-4 text-pine-moss" aria-hidden="true" />
                  {m.value}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
