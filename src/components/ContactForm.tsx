"use client";

import React, { useState } from "react";
import { MessageCircle, Mail, CheckCircle2 } from "lucide-react";
import { CONTACT_INFO, buildWhatsAppUrl } from "@/data/contact";

const INTEREST_OPTIONS = [
  "3 Month Foundation",
  "Single Sitting Insight",
  "Active Sports Program",
  "Specific Condition Programs",
  "Post-Partum Rehab",
  "Second Opinions",
  "7 Days Detox",
  "Progno Custom Meal Facility",
  "Nutrition Products",
];

export function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState(INTEREST_OPTIONS[0]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError("Please enter your full name and phone or WhatsApp number.");
      return;
    }

    setError("");
    const text = [
      `Hello Health & Harmony,`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      email.trim() ? `Email: ${email.trim()}` : null,
      `Interested in: ${interest}`,
      message.trim() ? `Notes: ${message.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const waUrl = buildWhatsAppUrl(text);
    setSubmittedUrl(waUrl);
    if (typeof window !== "undefined") {
      window.open(waUrl, "_blank", "noopener,noreferrer");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-xl border border-hairline bg-white p-6 sm:p-8 space-y-5"
    >
      <div>
        <h2 className="font-serif text-2xl font-semibold text-pine mb-1">
          Send an inquiry
        </h2>
        <p className="text-sm text-muted">
          Enter your details to open a pre-filled WhatsApp message with our care team.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-lg border border-amber-clinical/40 bg-amber-tint px-4 py-3 text-sm font-medium text-amber-hover"
        >
          {error}
        </div>
      )}

      {submittedUrl && (
        <div
          role="status"
          className="rounded-lg border border-pine/25 bg-mist px-4 py-3 text-sm text-pine flex items-start gap-2.5"
        >
          <CheckCircle2 className="h-5 w-5 shrink-0 text-pine mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-semibold">Your inquiry is ready.</p>
            <p className="text-xs text-muted mt-0.5">
              If WhatsApp did not open automatically,{" "}
              <a
                href={submittedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold underline text-pine"
              >
                click here to send on WhatsApp
              </a>
              .
            </p>
          </div>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-semibold text-pine mb-1.5"
          >
            Full name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Aarav Patel"
            className="w-full rounded-lg border border-hairline bg-alabaster px-4 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-pine focus:outline-none focus:ring-2 focus:ring-pine/15"
          />
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="block text-xs font-semibold text-pine mb-1.5"
          >
            Phone or WhatsApp *
          </label>
          <input
            id="contact-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className="w-full rounded-lg border border-hairline bg-alabaster px-4 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-pine focus:outline-none focus:ring-2 focus:ring-pine/15"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-semibold text-pine mb-1.5"
          >
            Email (optional)
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-lg border border-hairline bg-alabaster px-4 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-pine focus:outline-none focus:ring-2 focus:ring-pine/15"
          />
        </div>

        <div>
          <label
            htmlFor="contact-interest"
            className="block text-xs font-semibold text-pine mb-1.5"
          >
            Area of interest
          </label>
          <select
            id="contact-interest"
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
            className="w-full rounded-lg border border-hairline bg-alabaster px-4 py-2.5 text-sm text-ink focus:border-pine focus:outline-none focus:ring-2 focus:ring-pine/15"
          >
            {INTEREST_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-semibold text-pine mb-1.5"
        >
          Health goals or questions (optional)
        </label>
        <textarea
          id="contact-message"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us briefly what you are looking for..."
          className="w-full rounded-lg border border-hairline bg-alabaster px-4 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-pine focus:outline-none focus:ring-2 focus:ring-pine/15"
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-3 pt-1">
        <button
          type="submit"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-amber-clinical px-6 py-3 text-sm font-medium text-white hover:bg-amber-hover transition-colors"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>Continue on WhatsApp</span>
        </button>

        <a
          href={`mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
            `Inquiry: ${interest}`
          )}`}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-pine/25 px-6 py-3 text-sm font-medium text-pine hover:bg-mist transition-colors"
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
          <span>Email instead</span>
        </a>
      </div>
    </form>
  );
}
