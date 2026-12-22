import Link from "next/link";
import { company, navLinks } from "@/data/company";

export default function Footer() {
  return (
    <footer className="on-dark bg-maroon text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="reveal">
          {/* eslint-disable-next-line @next/next/no-img-element -- SVG; see ProductImage */}
          <img src="/brand/logo-mark-dark.svg" alt="" width={120} height={41} loading="lazy" decoding="async" />
          <p className="mt-5 font-extrabold uppercase tracking-[0.12em] text-sun">{company.name}</p>
          <p className="mt-2 max-w-[36ch] text-sm text-white/80">{company.tagline}</p>
        </div>
        <nav aria-label="Footer" className="reveal flex flex-col text-sm" style={{ "--i": 1 } as React.CSSProperties}>
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="flex min-h-11 items-center underline-offset-4 transition-colors duration-200 hover:text-sun hover:underline">
              {l.label}
            </Link>
          ))}
        </nav>
        <address className="reveal text-sm not-italic text-white/80" style={{ "--i": 2 } as React.CSSProperties}>
          {company.address.map((line) => (
            <div key={line}>{line}</div>
          ))}
          <a href={`tel:${company.phone.replace(/\s/g, "")}`} className="mt-3 flex min-h-11 items-center hover:text-sun">
            {company.phone}
          </a>
          <a href={`mailto:${company.email}`} className="flex min-h-11 items-center hover:text-sun">
            {company.email}
          </a>
        </address>
      </div>
      <p className="border-t border-white/15 px-5 py-5 text-center text-xs text-white/70">
        © {company.name}. All rights reserved.
      </p>
    </footer>
  );
}
