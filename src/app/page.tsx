import Image from "next/image";
import Link from "next/link";
import Marquee from "@/components/Marquee";
import ProductCard from "@/components/ProductCard";
import { company, industries, strengths } from "@/data/company";
import { categories, products } from "@/data/products";

const button =
  "inline-flex min-h-14 items-center rounded px-8 text-lg font-bold transition-[filter,background-color,scale] duration-200 motion-safe:active:scale-[0.97]";
const h2 = "reveal text-3xl font-extrabold sm:text-5xl";

export default function Home() {
  return (
    <>
      <section className="on-dark relative overflow-hidden bg-maroon text-white">
        <div className="relative z-10 mx-auto max-w-6xl px-5 pt-16 md:py-32">
          <div className="hero-in md:w-[62%]">
            <h1 className="text-5xl font-extrabold leading-[1.04] sm:text-6xl lg:text-[4.5rem]">
              {company.tagline}
            </h1>
            <p className="mt-8 max-w-[40ch] text-lg text-white/85 md:text-xl">
              Quality staples, spices, oils and more, supplied to hospitality
              and retail businesses across Riyadh.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href="/catalogue"
                className={`${button} bg-sun text-maroon hover:brightness-95`}
              >
                Browse catalogue
              </Link>
              <Link
                href="/contact"
                className={`${button} border-2 border-white/60 hover:bg-white/10`}
              >
                Contact us
              </Link>
            </div>
          </div>
        </div>
        {/* The sun rises off the edge of the page: flow on phones, anchored bottom-end from tablet up. */}
        <Image
          src="/brand/logo-mark-dark.svg"
          alt=""
          width={642}
          height={221}
          priority
          className="rise pointer-events-none relative -mb-6 mt-12 ms-auto w-[115%] max-w-none translate-x-[8%] md:absolute md:bottom-0 md:end-0 md:m-0 md:w-[54%] md:translate-x-[14%] md:translate-y-[12%]"
        />
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <h2 className={h2}>Product categories</h2>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c, i) => {
            const count = products.filter((p) => p.category === c.slug).length;
            return (
              <li
                key={c.slug}
                className="reveal"
                style={{ "--i": i % 3 } as React.CSSProperties}
              >
                <Link
                  href={`/catalogue?category=${c.slug}`}
                  className="group flex min-h-40 flex-col justify-between gap-6 rounded-lg bg-maroon p-6 text-white transition-colors duration-200 hover:bg-sun hover:text-maroon"
                >
                  <span className="text-2xl font-extrabold leading-tight">
                    {c.name}
                  </span>
                  <span className="flex items-end justify-between gap-4">
                    <span className="text-sm text-white/75 transition-colors duration-200 group-hover:text-maroon">
                      {count} {count === 1 ? "product" : "products"}
                    </span>
                    <svg
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="shrink-0 text-sun transition-[transform,color] duration-200 group-hover:translate-x-1 group-hover:text-maroon rtl:-scale-x-100"
                    >
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {products.length > 0 && (
        <section className="bg-cream">
          <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
            <div className="flex items-end justify-between gap-4">
              <h2 className={h2}>Featured products</h2>
              <Link
                href="/catalogue"
                className="shrink-0 py-2 font-bold underline decoration-sun decoration-[3px] underline-offset-[6px]"
              >
                View all
              </Link>
            </div>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {products.slice(0, 4).map((p, i) => (
                <ProductCard key={p.slug} product={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-sun">
        <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
          <h2 className={h2}>Why Menateck</h2>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {strengths.map((s, i) => (
              <div
                key={s.title}
                className="reveal border-t-4 border-maroon pt-5"
                style={{ "--i": i } as React.CSSProperties}
              >
                <h3 className="text-2xl font-extrabold leading-tight">
                  {s.title}
                </h3>
                <p className="mt-3 text-lg font-medium">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Marquee
        heading={<h2 className={h2}>Who we serve</h2>}
        items={industries}
      />

      <section className="bg-cream">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-20 md:flex-row md:items-center md:justify-between md:py-24">
          <h2 className="reveal max-w-[14ch] text-4xl font-extrabold leading-[1.05] sm:text-6xl">
            Tell us what you need.
          </h2>
          <div className="reveal" style={{ "--i": 1 } as React.CSSProperties}>
            <p className="max-w-[34ch] text-lg text-muted">
              Contact us for pricing, availability and delivery.
            </p>
            <Link
              href="/contact"
              className={`${button} mt-6 bg-maroon text-white hover:bg-maroon-soft`}
            >
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
