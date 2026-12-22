const bar = "rounded bg-maroon/10";

export function ProductCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-lg border border-maroon/10">
      <div className="aspect-[4/3] bg-maroon/[0.06]" />
      <div className="space-y-2.5 p-4">
        <div className={`${bar} h-5 w-3/4`} />
        <div className={`${bar} h-4 w-1/2`} />
        <div className={`${bar} h-4 w-1/3`} />
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div role="status" aria-busy="true" className="motion-safe:animate-pulse">
      <span className="sr-only">Loading products</span>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
        {Array.from({ length: count }, (_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}
