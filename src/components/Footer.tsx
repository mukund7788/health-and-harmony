import React from "react";
import Link from "next/link";
import { Mail, Phone, Instagram } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { CONTACT_INFO, buildWhatsAppUrl } from "@/data/contact";

export function Footer() {
  return (
    <footer className="border-t border-pine-deep/20 bg-pine-deep text-alabaster">
      <div className="container-page py-14 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4 lg:col-span-1">
            <BrandMark variant="light" />
            <p className="text-sm leading-relaxed text-alabaster/75">
              {CONTACT_INFO.tagline}
            </p>
            <div className="rounded-lg border border-alabaster/15 bg-pine/50 p-3.5 text-xs text-alabaster/80 space-y-1">
              <p className="font-semibold text-alabaster">Corporate structure</p>
              <p>Parent: Health &amp; Harmony (Wellness, Products, Second Opinions)</p>
              <p>Child: Progno (Custom Meal Facility)</p>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-sans text-xs font-semibold text-alabaster/60 mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="text-alabaster/85 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/programs" className="text-alabaster/85 hover:text-white transition-colors">
                  Wellness Programs
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-alabaster/85 hover:text-white transition-colors">
                  Nutrition Products
                </Link>
              </li>
              <li>
                <Link href="/progno" className="text-alabaster/85 hover:text-white transition-colors">
                  Progno Meal Facility
                </Link>
              </li>
              <li>
                <Link href="/second-opinions" className="text-alabaster/85 hover:text-white transition-colors">
                  Second Opinions
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-alabaster/85 hover:text-white transition-colors">
                  Contact &amp; Inquiry
                </Link>
              </li>
            </ul>
          </div>

          {/* Programs Quick Links */}
          <div>
            <h3 className="font-sans text-xs font-semibold text-alabaster/60 mb-4">
              Core Pathways
            </h3>
            <ul className="space-y-2.5 text-sm text-alabaster/80">
              <li>3 Month Foundation (90 Days)</li>
              <li>Single Sitting Insight</li>
              <li>Active Sports Program</li>
              <li>Specific Condition Programs</li>
              <li>Post-Partum Rehab</li>
              <li>7 Days Detox</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-sans text-xs font-semibold text-alabaster/60 mb-4">
              Get in touch
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={buildWhatsAppUrl("Hello Health & Harmony, I have an inquiry.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-alabaster/85 hover:text-white transition-colors"
                >
                  <Phone className="h-4 w-4 text-amber-clinical shrink-0" aria-hidden="true" />
                  <span>{CONTACT_INFO.phoneDisplay} (WhatsApp)</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="inline-flex items-center gap-2.5 text-alabaster/85 hover:text-white transition-colors break-all"
                >
                  <Mail className="h-4 w-4 text-amber-clinical shrink-0" aria-hidden="true" />
                  <span>{CONTACT_INFO.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-alabaster/85 hover:text-white transition-colors"
                >
                  <Instagram className="h-4 w-4 text-amber-clinical shrink-0" aria-hidden="true" />
                  <span>{CONTACT_INFO.instagramHandle}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar + Medical Disclaimer */}
        <div className="mt-12 border-t border-alabaster/15 pt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between text-xs text-alabaster/65">
          <p>
            © {new Date().getFullYear()} Health &amp; Harmony (HnH) &amp; Progno. All rights reserved.
          </p>
          <p className="max-w-xl leading-relaxed">
            Disclaimer: Information on this website is for educational and wellness program overview purposes and is not a substitute for emergency medical care. All clinical plans follow formal enlistment and doctor review.
          </p>
        </div>
      </div>
    </footer>
  );
}
