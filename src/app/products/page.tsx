import type { Metadata } from "next";
import React from "react";
import { ProductCatalog } from "@/components/ProductCatalog";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { JsonLd, buildBreadcrumbSchema } from "@/components/JsonLd";
import { buildCanonical } from "@/data/seo-config";

export const metadata: Metadata = {
  title: "Detox Hampers & Herbal Infusions",
  description:
    "Shop doctor-curated 7-day detox hampers, botanical digestive infusions, daily micronutrient blends, and clean hydration mixes. Pre-order on WhatsApp.",
  alternates: { canonical: buildCanonical("/products") },
  openGraph: {
    title: "Detox Hampers & Herbal Infusions | Health & Harmony",
    description:
      "Shop doctor-curated 7-day detox hampers, botanical digestive infusions, daily micronutrient blends, and clean hydration mixes. Pre-order on WhatsApp.",
    url: buildCanonical("/products"),
    locale: "en_IN",
    type: "website",
  },
};

export default function ProductsPage() {
  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", url: buildCanonical("/") },
    { name: "Detox Hampers & Herbal Infusions", url: buildCanonical("/products") },
  ]);

  return (
    <div className="py-14 sm:py-20 bg-alabaster">
      <JsonLd data={breadcrumb} />
      <div className="container-page">
        <div className="max-w-3xl mb-10 space-y-4">
          <p className="text-xs font-semibold text-amber-clinical">
            Nutrition products
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-pine">
            Detox hampers &amp; herbal infusions, doctor-curated.
          </h1>
          <p className="text-base sm:text-lg text-muted leading-relaxed">
            Formulated to complement your personalised diet plan—from our 7-day detox plan hamper to gut-soothing infusions and clean electrolytes. Pre-order directly via WhatsApp.
          </p>
        </div>

        <ProductCatalog />

        <div className="mt-14 rounded-xl border border-hairline bg-mist p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="font-serif text-2xl font-semibold text-pine mb-1.5">
              Need guidance on what pairs with your chart?
            </h2>
            <p className="text-sm text-muted">
              Our clinical nutritionists can recommend the right kit or supplement for your current wellness program.
            </p>
          </div>
          <WhatsAppButton
            message="Hello Health & Harmony, I would like advice on which nutrition product fits my plan."
            label="Ask a nutritionist"
            variant="primary"
            className="shrink-0"
          />
        </div>
      </div>
    </div>
  );
}
