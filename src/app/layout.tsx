import type { Metadata } from "next";
import Script from "next/script";
import { Fraunces, DM_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SITE_CONFIG } from "@/data/seo-config";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-fraunces",
  display: "swap",
  adjustFontFallback: true,
  preload: true,
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-dm-sans",
  display: "swap",
  adjustFontFallback: true,
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: `Doctor-Led Diet Plans & Meal Delivery in ${SITE_CONFIG.city} | HnH`,
    template: "%s | Health & Harmony",
  },
  description:
    "Doctor-supervised nutrition for diabetes, PCOS, thyroid & weight loss, with daily audits and Progno chef-cooked meals delivered. Book a consult on WhatsApp.",
  openGraph: {
    title: `Doctor-Led Diet Plans & Meal Delivery in ${SITE_CONFIG.city} | HnH`,
    description:
      "Doctor-supervised nutrition for diabetes, PCOS, thyroid & weight loss, with daily audits and Progno chef-cooked meals delivered. Book a consult on WhatsApp.",
    url: SITE_CONFIG.siteUrl,
    siteName: "Health & Harmony (HnH)",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Doctor-Led Diet Plans & Meal Delivery in ${SITE_CONFIG.city} | HnH`,
    description:
      "Doctor-supervised nutrition for diabetes, PCOS, thyroid & weight loss, with daily audits and Progno chef-cooked meals delivered.",
  },
  ...(SITE_CONFIG.gscVerification
    ? { verification: { google: SITE_CONFIG.gscVerification } }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className={`${fraunces.variable} ${dmSans.variable}`}>
      <body className="min-h-screen flex flex-col bg-alabaster text-ink antialiased">
        {SITE_CONFIG.ga4Id && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${SITE_CONFIG.ga4Id}`}
              strategy="lazyOnload"
            />
            <Script id="ga4-init" strategy="lazyOnload">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${SITE_CONFIG.ga4Id}');`}
            </Script>
          </>
        )}
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
