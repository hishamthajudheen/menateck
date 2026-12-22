import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import ExternalArrow from "@/components/ExternalArrow";
import ProductCard from "@/components/ProductCard";
import ProductImage from "@/components/ProductImage";
import { company, whatsappUrl } from "@/data/company";
import { getCategory, getProduct, products } from "@/data/products";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/catalogue/[slug]">): Promise<Metadata> {
  const product = getProduct((await params).slug);
  return { title: product?.name ?? "Product" };
}

// params is URL data: it is read inside Suspense so the page shell can be prefetched and shared.
export default function ProductPage({ params }: PageProps<"/catalogue/[slug]">) {
  return (
    <Suspense fallback={<ProductSkeleton />}>
      <ProductDetails params={params} />
    </Suspense>
  );
}

function ProductSkeleton() {
  const bar = "rounded bg-maroon/10";
  return (
    <div role="status" aria-busy="true" className="mx-auto max-w-6xl px-5 py-8 motion-safe:animate-pulse md:py-12">
      <span className="sr-only">Loading product</span>
      <div className={`${bar} h-5 w-48`} />
      <div className="mt-6 grid gap-8 md:grid-cols-2 md:gap-14" aria-hidden="true">
        <div className="aspect-[4/3] rounded-lg bg-maroon/[0.06]" />
        <div className="space-y-4">
          <div className={`${bar} h-12 w-3/4`} />
          <div className={`${bar} h-5 w-full`} />
          <div className={`${bar} h-5 w-2/3`} />
          <div className={`${bar} mt-8 h-32 w-full`} />
        </div>
      </div>
    </div>
  );
}

async function ProductDetails({ params }: { params: PageProps<"/catalogue/[slug]">["params"] }) {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  const category = getCategory(product.category);
  const related = products.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl px-5 py-8 md:py-12">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 text-sm text-muted">
        <Link href="/catalogue" className="inline-flex min-h-11 items-center hover:text-maroon hover:underline">Catalogue</Link>
        <span aria-hidden="true">/</span>
        <Link href={`/catalogue?category=${product.category}`} className="inline-flex min-h-11 items-center hover:text-maroon hover:underline">{category?.name}</Link>
      </nav>

      <div className="mt-4 grid gap-8 md:grid-cols-2 md:gap-14">
        <ProductImage product={product} className="rounded-lg" />
        <div className="hero-in">
          <h1 className="text-4xl font-extrabold leading-[1.05] sm:text-5xl">{product.name}</h1>
          <p className="mt-4 max-w-[52ch] text-lg text-muted">{product.description}</p>
          <dl className="mt-8 divide-y divide-maroon/15 border-y border-maroon/15">
            <div className="flex justify-between gap-4 py-4">
              <dt className="font-semibold">Origin</dt>
              <dd className="text-end">{product.origin}</dd>
            </div>
            <div className="flex justify-between gap-4 py-4">
              <dt className="font-semibold">Pack size</dt>
              <dd className="text-end">{product.packSize}</dd>
            </div>
          </dl>
          {/* shortcut: message has no page link (no site URL configured yet); add one once the domain is known. */}
          <a
            href={whatsappUrl(
              `Hello ${company.shortName}, I'd like to enquire about:\n${product.name} (${category?.name})\nPack size: ${product.packSize}\nOrigin: ${product.origin}`,
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-8 inline-flex min-h-14 items-center gap-2 rounded bg-sun px-8 text-lg font-bold transition-[filter,scale] duration-200 hover:brightness-95 motion-safe:active:scale-[0.97]"
          >
            Enquire on WhatsApp<ExternalArrow /><span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16 border-t border-maroon/15 pt-12">
          <h2 className="text-3xl font-extrabold">More in {category?.name}</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
