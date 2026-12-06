import type { Metadata } from "next";
import React from "react";
import { ProductCatalog } from "@/components/ProductCatalog";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "Nutrition Products",
  description:
    "Explore Health & Harmony's doctor-curated nutrition products, detox hampers, botanical infusions, and daily micronutrient support.",
};

export default function ProductsPage() {
  return (
    <div className="py-14 sm:py-20 bg-alabaster">
      <div className="container-page">
        <div className="max-w-3xl mb-10 space-y-4">
          <p className="text-xs font-semibold text-amber-clinical">
            Nutrition products
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-pine">
            Clean nutritional support, doctor-curated.
          </h1>
          <p className="text-base sm:text-lg text-muted leading-relaxed">
            Formulated to complement your personalized diet chart—from 7-day detox hampers to daily hydration and digestive infusions. Pre-order directly via WhatsApp.
          </p>
        </div>

        <ProductCatalog />

        <div className="mt-14 rounded-xl border border-hairline bg-mist p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="font-serif text-2xl font-semibold text-pine mb-1.5">
              Need guidance on what pairs with your chart?
            </h2>
            <p className="text-sm text-muted">
              Our nutritionists can recommend the right kit or supplement for your current wellness program.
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
