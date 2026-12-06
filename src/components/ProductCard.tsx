import React from "react";
import { Check, Leaf } from "lucide-react";
import type { Product } from "@/data/products";
import { WhatsAppButton } from "./WhatsAppButton";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="flex flex-col justify-between rounded-xl border border-hairline bg-white p-6">
      <div>
        <div className="mb-5 flex h-44 items-center justify-center rounded-lg bg-mist border border-hairline relative overflow-hidden">
          <div className="flex flex-col items-center gap-2 text-pine/80">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-white border border-hairline">
              <Leaf className="h-5 w-5 text-pine" aria-hidden="true" />
            </div>
            <span className="text-xs font-medium text-pine-moss">
              {product.category}
            </span>
          </div>
          <span className="absolute top-3 right-3 rounded-md bg-white px-2.5 py-1 text-[11px] font-medium text-pine border border-hairline">
            {product.tag}
          </span>
        </div>

        <h3 className="font-serif text-xl font-semibold text-pine mb-2">
          {product.name}
        </h3>

        <p className="text-sm leading-relaxed text-muted mb-4">
          {product.description}
        </p>

        <ul className="space-y-2 mb-6">
          {product.highlights.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2 text-xs font-medium text-ink"
            >
              <Check className="h-3.5 w-3.5 text-pine-moss shrink-0" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-hairline pt-4">
        <WhatsAppButton
          message={`Hello Health & Harmony, I would like to pre-order / inquire about "${product.name}".`}
          label={product.availability}
          variant="outline"
          className="w-full"
        />
      </div>
    </article>
  );
}
