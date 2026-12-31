import Link from "next/link";
import {
  company,
  companyPhones,
  navLinks,
  purchasingPhone,
  salesPhones,
  telHref,
} from "@/data/company";

const stagger = (i: number) => ({ "--i": i }) as React.CSSProperties;
// 44px tall for thumbs; a little tighter only on wide screens driven by a mouse (an iPad in landscape is also 1024px wide).
const row =
  "flex min-h-11 items-center transition-colors duration-200 lg:pointer-fine:min-h-9";

function Phone({ number, label }: { number: string; label?: string }) {
  return (
    <a href={telHref(number)} className={`${row} hover:text-sun`}>
      {label && <span className="me-2 text-white/60">{label}</span>}
      {number}
    </a>
  );
}

export default function Footer() {
  return (
    <footer className="on-dark bg-maroon text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_1.1fr_1fr]">
        <div className="reveal">
          {/* eslint-disable-next-line @next/next/no-img-element -- SVG; see ProductImage */}
          <img
            src="/brand/logo-mark-dark.svg"
            alt=""
            width={120}
            height={41}
            loading="lazy"
            decoding="async"
          />
          <p className="mt-5 font-extrabold uppercase tracking-[0.12em] text-sun">
            {company.name}
          </p>
          <p className="mt-2 max-w-[36ch] text-sm text-white/80">
            {company.tagline}
          </p>
        </div>

        {/* One row on phones, a column from tablet up. */}
        <nav
          aria-label="Footer"
          className="reveal flex flex-wrap gap-x-6 text-sm md:flex-col"
          style={stagger(1)}
        >
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`${row} underline-offset-4 hover:text-sun hover:underline`}
            >
              {l.label}
            </Link>
          ))}
          {/* Plain <a>, not <Link>: this is a file, not a page (see the /download rewrite in next.config.ts). */}
          <a
            href="/downloads/product_list.pdf"
            className={`${row} underline-offset-4 hover:text-sun hover:underline`}
            download
          >
            Download product list<span className="sr-only"> (PDF)</span>
          </a>
        </nav>

        {/* Two groups side by side from 640px (a row of their own on tablets); on desktop they join the main grid as columns. */}
        <div className="grid gap-10 sm:grid-cols-2 md:col-span-2 lg:contents">
          <div className="reveal text-sm text-white/80" style={stagger(2)}>
            <h2 className="mb-1 font-bold text-white">Sales</h2>
            {salesPhones.map((n) => (
              <Phone key={n} number={n} />
            ))}
            <Phone number={purchasingPhone} label="Purchasing" />
            <a
              href={`mailto:${company.email}`}
              className={`${row} break-all hover:text-sun lg:break-normal`}
            >
              {company.email}
            </a>
          </div>

          <address
            className="reveal text-sm not-italic text-white/80"
            style={stagger(3)}
          >
            <h2 className="mb-1 font-bold text-white">Company</h2>
            <p className="py-1.5 leading-snug">
              {company.address[0]}
              <br />
              {company.address[1]}
            </p>
            {companyPhones.map((n) => (
              <Phone key={n} number={n} />
            ))}
          </address>
        </div>
      </div>
      <p className="border-t border-white/15 px-5 py-5 text-center text-xs text-white/70">
        © {company.name}. All rights reserved.
      </p>
    </footer>
  );
}
