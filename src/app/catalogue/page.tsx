import { Suspense } from "react";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import ProductCard from "@/components/ProductCard";
import ResultsBoundary from "@/components/ResultsBoundary";
import SearchBar from "@/components/SearchBar";
import { ProductGridSkeleton } from "@/components/ProductSkeleton";
import {
  categories,
  getCategory,
  products,
  searchProducts,
} from "@/data/products";

export const metadata = { title: "Catalogue" };

type Props = PageProps<"/catalogue">;

// Autocomplete data is the full name list, sent once with the page (about 10 KB for 200 products).
const suggestions = products.map((p) => ({
  slug: p.slug,
  name: p.name,
  category: getCategory(p.category)?.name ?? "",
}));

export default function CataloguePage({ searchParams }: Props) {
  return (
    <>
      <PageHeader
        title="Catalogue"
        intro="Browse our range of foodstuff. Contact us for pricing and volumes."
      />
      <p className="mx-auto max-w-6xl px-5 pt-4 text-sm text-muted">
        Disclaimer: All product images are for representation purposes only.
      </p>
      <div className="mx-auto min-h-[60vh] max-w-6xl px-5 py-10 md:py-14">
        <Suspense
          fallback={<div className="h-14 rounded-lg border border-maroon/15" />}
        >
          <SearchBar items={suggestions} />
        </Suspense>
        {/* searchParams is request-time data, so everything that reads it sits inside Suspense. */}
        <Suspense fallback={null}>
          <Filters searchParams={searchParams} />
        </Suspense>
        <Suspense fallback={<ProductGridSkeleton />}>
          <ResultsBoundary>
            <Results searchParams={searchParams} />
          </ResultsBoundary>
        </Suspense>
      </div>
    </>
  );
}

async function parse(searchParams: Props["searchParams"]) {
  const { category, q } = await searchParams;
  return {
    category: typeof category === "string" ? category : undefined,
    q: typeof q === "string" ? q.trim().slice(0, 100) : "",
  };
}

const href = (category?: string, q?: string) => {
  const params = new URLSearchParams();
  if (q) params.set("q", q);
  if (category) params.set("category", category);
  const qs = params.toString();
  return qs ? `/catalogue?${qs}` : "/catalogue";
};

async function Filters({
  searchParams,
}: {
  searchParams: Props["searchParams"];
}) {
  const { category, q } = await parse(searchParams);
  return (
    <nav
      aria-label="Categories"
      className="mt-6 flex flex-wrap gap-2 text-sm font-semibold"
    >
      <FilterLink href={href(undefined, q)} label="All" current={!category} />
      {categories.map((c) => (
        <FilterLink
          key={c.slug}
          href={href(c.slug, q)}
          label={c.name}
          current={category === c.slug}
        />
      ))}
    </nav>
  );
}

async function Results({
  searchParams,
}: {
  searchParams: Props["searchParams"];
}) {
  const { category, q } = await parse(searchParams);
  const list = searchProducts(q, category);

  return (
    <>
      <p className="fade-in mt-6 text-sm text-muted" aria-live="polite">
        {list.length} {list.length === 1 ? "product" : "products"}
        {q && <> for “{q}”</>}
      </p>
      {list.length ? (
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>
      ) : (
        <p className="mt-4">
          Nothing matches that search. Try a shorter word, or{" "}
          <Link
            href={href(category)}
            className="font-semibold underline decoration-sun decoration-2 underline-offset-4"
          >
            clear the search
          </Link>
          .
        </p>
      )}
    </>
  );
}

function FilterLink({
  href,
  label,
  current,
}: {
  href: string;
  label: string;
  current: boolean;
}) {
  return (
    <Link
      href={href}
      replace
      scroll={false}
      aria-current={current ? "page" : undefined}
      className={`inline-flex min-h-11 items-center rounded-full border px-5 transition-[color,background-color,border-color,scale] duration-200 motion-safe:active:scale-95 ${current ? "border-maroon bg-maroon text-white" : "border-maroon/25 hover:border-maroon hover:bg-sun/25"}`}
    >
      {label}
    </Link>
  );
}
