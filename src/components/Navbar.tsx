"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { buildWhatsAppUrl } from "@/data/contact";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/programs", label: "Programs" },
  { href: "/products", label: "Products" },
  { href: "/progno", label: "Progno" },
  { href: "/second-opinions", label: "Second Opinions" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-[#FCFCFA]">
      <div className="container-page flex h-20 items-center justify-between gap-4">
        <Link
          href="/"
          prefetch={false}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-pine rounded-lg py-1"
          onClick={() => setMobileOpen(false)}
        >
          <BrandMark variant="dark" />
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname?.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                prefetch={link.href === "/programs" ? undefined : false}
                className={`px-3.5 py-2 text-sm font-medium transition-colors rounded-md ${
                  isActive
                    ? "text-pine font-semibold bg-mist"
                    : "text-muted hover:text-pine hover:bg-mist/60"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center">
          <a
            href={buildWhatsAppUrl(
              "Hello Health & Harmony, I would like to book a consultation."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-pine px-5 py-2.5 text-sm font-medium text-alabaster transition-colors hover:bg-pine-deep"
          >
            Book consultation
          </a>
        </div>

        {/* Mobile Menu Button (>= 48x48px tap target) */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex lg:hidden min-h-[48px] min-w-[48px] items-center justify-center rounded-lg border border-hairline bg-mist p-2.5 text-pine hover:bg-hairline/60 transition-colors"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden border-t border-hairline bg-[#FCFCFA] px-4 pb-6 pt-3 shadow-md"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  prefetch={link.href === "/programs" ? undefined : false}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-4 py-3.5 text-base font-medium transition-colors ${
                    isActive
                      ? "bg-mist text-pine font-semibold"
                      : "text-ink hover:bg-mist/60"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <a
              href={buildWhatsAppUrl(
                "Hello Health & Harmony, I would like to book a consultation."
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-3 inline-flex min-h-[48px] items-center justify-center rounded-full bg-amber-clinical px-5 py-3 text-sm font-medium text-white hover:bg-amber-hover transition-colors"
            >
              Book consultation on WhatsApp
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
