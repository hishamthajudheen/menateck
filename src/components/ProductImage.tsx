import { ViewTransition } from "react";
import type { Product } from "@/data/products";

// Photo when the product has one, otherwise the brand mark on cream. The shared view-transition
// name lets the image morph from the card into the product page.
// Plain <img>: photos are pre-sized 800x600, and next/image does not optimise the SVG fallback.
export default function ProductImage({ product, className = "" }: { product: Product; className?: string }) {
  return (
    <div className={`aspect-[4/3] overflow-hidden bg-cream ${className}`}>
      <ViewTransition name={`product-${product.slug}`} share="morph" default="none">
        {product.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={product.image}
            alt={product.name}
            width={800}
            height={600}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105 motion-reduce:transition-none"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/logo-mark.svg" alt="" width={168} height={58} className="h-auto w-2/5 opacity-30" />
          </div>
        )}
      </ViewTransition>
    </div>
  );
}
