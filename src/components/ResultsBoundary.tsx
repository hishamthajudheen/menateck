"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { ProductGridSkeleton } from "@/components/ProductSkeleton";

// Keying Suspense on the query string makes the skeleton show on every search or filter change,
// not only on first load.
export default function ResultsBoundary({ children }: { children: React.ReactNode }) {
  const key = useSearchParams().toString();
  return (
    <Suspense key={key} fallback={<ProductGridSkeleton />}>
      {children}
    </Suspense>
  );
}
