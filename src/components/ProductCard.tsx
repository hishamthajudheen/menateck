import Link from "next/link";
import ProductImage from "@/components/ProductImage";
import { getCategory, type Product } from "@/data/products";

export default function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  return (
    // The link stays still; the card inside it lifts, so the pointer never slips off at the bottom edge.
    <Link href={`/catalogue/${product.slug}`} style={{ "--i": index % 4 } as React.CSSProperties} className="reveal group block">
      <div className="overflow-hidden rounded-lg border border-maroon/15 bg-white transition-[border-color,box-shadow,translate] duration-300 ease-out-expo group-hover:border-maroon/40 group-hover:shadow-[0_8px_24px_-12px_rgba(63,0,28,0.35)] motion-safe:group-hover:-translate-y-1 motion-safe:group-active:translate-y-0">
        <ProductImage product={product} />
        <div className="p-5">
          <h3 className="text-lg font-extrabold leading-snug">{product.name}</h3>
          <p className="mt-1.5 text-sm text-muted">{getCategory(product.category)?.name}</p>
          <p className="mt-0.5 text-sm text-muted">{product.packSize}</p>
        </div>
      </div>
    </Link>
  );
}
