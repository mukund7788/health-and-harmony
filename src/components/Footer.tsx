import React from "react";
import Link from "next/link";
import { Mail, Phone, Instagram, MapPin } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { CONTACT_INFO, buildWhatsAppUrl } from "@/data/contact";
import { SITE_CONFIG } from "@/data/seo-config";
import { CONDITIONS } from "@/data/conditions";

export function Footer() {
  return (
    <footer className="border-t border-pine-deep/20 bg-pine-deep text-alabaster">
      <div className="container-page py-14 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand & NAP Column */}
          <div className="space-y-4 lg:col-span-1">
            <BrandMark variant="light" />
            <p className="text-sm leading-relaxed text-alabaster/80">
              {CONTACT_INFO.tagline}
            </p>
            <div className="rounded-lg border border-alabaster/15 bg-pine p-3.5 text-xs text-alabaster/90 space-y-1.5">
              <p className="font-semibold text-alabaster">
                {SITE_CONFIG.brandName} ({SITE_CONFIG.shortName})
              </p>
              <p className="flex items-start gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-amber-bright shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {SITE_CONFIG.fullAddress}, {SITE_CONFIG.city}, {SITE_CONFIG.state}
                </span>
              </p>
              <p>Child brand: {SITE_CONFIG.childBrandName}</p>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-sans text-xs font-semibold text-alabaster/75 mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" prefetch={false} className="text-alabaster/90 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/programs" className="text-alabaster/90 hover:text-white transition-colors">
                  Clinical Nutrition Programs
                </Link>
              </li>
              <li>
                <Link href="/products" prefetch={false} className="text-alabaster/90 hover:text-white transition-colors">
                  Detox Hampers &amp; Infusions
                </Link>
              </li>
              <li>
                <Link href="/progno" prefetch={false} className="text-alabaster/90 hover:text-white transition-colors">
                  Progno Meal Delivery
                </Link>
              </li>
              <li>
                <Link href="/second-opinions" prefetch={false} className="text-alabaster/90 hover:text-white transition-colors">
                  Online Second Opinions
                </Link>
              </li>
              <li>
                <Link href="/blog" prefetch={false} className="text-alabaster/90 hover:text-white transition-colors">
                  Clinical Nutrition Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" prefetch={false} className="text-alabaster/90 hover:text-white transition-colors">
                  Contact &amp; Inquiry
                </Link>
              </li>
            </ul>
          </div>

          {/* Condition Pages */}
          <div>
            <h3 className="font-sans text-xs font-semibold text-alabaster/75 mb-4">
              Conditions We Manage
            </h3>
            <ul className="space-y-2.5 text-sm">
              {CONDITIONS.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/${c.slug}`}
                    prefetch={false}
                    className="text-alabaster/90 hover:text-white transition-colors"
                  >
                    {c.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/meal-delivery/city"
                  prefetch={false}
                  className="text-alabaster/90 hover:text-white transition-colors"
                >
                  Meal Delivery in {SITE_CONFIG.city}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-sans text-xs font-semibold text-alabaster/75 mb-4">
              Get in touch
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={buildWhatsAppUrl("Hello Health & Harmony, I have an inquiry.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-alabaster/90 hover:text-white transition-colors"
                >
                  <Phone className="h-4 w-4 text-amber-bright shrink-0" aria-hidden="true" />
                  <span>{SITE_CONFIG.phoneDisplay} (WhatsApp)</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.fallbackEmail}`}
                  className="inline-flex items-center gap-2.5 text-alabaster/90 hover:text-white transition-colors break-all"
                >
                  <Mail className="h-4 w-4 text-amber-bright shrink-0" aria-hidden="true" />
                  <span>{SITE_CONFIG.businessEmail}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-alabaster/90 hover:text-white transition-colors"
                >
                  <Instagram className="h-4 w-4 text-amber-bright shrink-0" aria-hidden="true" />
                  <span>@{SITE_CONFIG.instagramHandle}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar + Medical Disclaimer + Last Reviewed */}
        <div className="mt-12 border-t border-alabaster/15 pt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between text-xs text-alabaster/80">
          <div className="space-y-1">
            <p>
              © {new Date().getFullYear()} Health &amp; Harmony (HnH) &amp; Progno. All rights reserved.
            </p>
            <p>
              Last reviewed by {SITE_CONFIG.doctor.name} ({SITE_CONFIG.doctor.qualifications}) on{" "}
              {SITE_CONFIG.doctor.lastReviewed}.
            </p>
          </div>
          <p className="max-w-xl leading-relaxed">
            Medical Disclaimer: Information on this website is for educational and wellness program overview purposes and is not a substitute for emergency medical care. All clinical plans follow formal enlistment and doctor review.
          </p>
        </div>
      </div>
    </footer>
  );
}
