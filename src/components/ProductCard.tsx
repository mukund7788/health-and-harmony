import React from "react";
import Image from "next/image";
import { Check, Leaf } from "lucide-react";
import type { Product } from "@/data/products";
import { WhatsAppButton } from "./WhatsAppButton";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const hasPhoto = product.id === "detox-hamper-7day";

  return (
    <article className="group flex flex-col justify-between rounded-xl border border-hairline bg-white p-5 sm:p-6 transition-shadow duration-200 hover:shadow-md">
      <div>
        <div className="mb-5 flex h-44 items-center justify-center rounded-lg bg-mist border border-hairline relative overflow-hidden">
          {hasPhoto ? (
            <Image
              src="/images/detox-hamper.jpg"
              alt={product.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />
          ) : (
            <div className="flex flex-col items-center gap-2 text-pine/80">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-white border border-hairline">
                <Leaf className="h-5 w-5 text-pine" aria-hidden="true" />
              </div>
              <span className="text-xs font-medium text-pine-moss">
                {product.category}
              </span>
            </div>
          )}
          <span className="absolute top-3 right-3 rounded-md bg-white/95 px-2.5 py-1 text-[11px] font-medium text-pine border border-hairline">
            {product.tag}
          </span>
        </div>

        <h3 className="font-serif text-xl font-semibold text-pine mb-2">
          {product.name}
        </h3>

        <p className="text-sm leading-relaxed text-muted mb-4">
          {product.description}
        </p>

        <ul className="space-y-1.5 mb-5">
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
