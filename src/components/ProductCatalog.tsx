"use client";

import React, { useState } from "react";
import {
  PRODUCTS,
  PRODUCT_CATEGORIES,
  type ProductCategory,
} from "@/data/products";
import { ProductCard } from "./ProductCard";

export function ProductCatalog() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProductCategory>("All");

  const filteredProducts =
    selectedCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCategory);

  return (
    <div>
      <div
        role="group"
        aria-label="Filter products by category"
        className="flex flex-wrap gap-2.5 mb-8"
      >
        {PRODUCT_CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              aria-pressed={isActive}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-pine text-alabaster"
                  : "border border-hairline bg-white text-muted hover:bg-mist hover:text-pine"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
