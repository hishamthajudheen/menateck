"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/data/company";

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="main-nav"
        className="-me-2 flex h-11 w-11 items-center justify-center md:hidden"
      >
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>
      {/* Mobile: the list opens by animating grid rows 0fr to 1fr; "invisible" keeps closed links out of the tab order. */}
      <nav
        id="main-nav"
        aria-label="Main"
        className={`grid w-full transition-[grid-template-rows,visibility] duration-300 ease-out-expo md:block md:w-auto md:visible ${open ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"}`}
      >
        <div className="flex flex-col overflow-hidden border-t border-maroon/10 md:flex-row md:gap-8 md:overflow-visible md:border-0">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              aria-current={isActive(l.href) ? "page" : undefined}
              className="relative py-3 text-sm font-semibold after:absolute after:inset-x-0 after:bottom-1.5 after:h-[3px] after:origin-left after:scale-x-0 after:bg-sun after:transition-transform after:duration-300 after:ease-out-expo hover:after:scale-x-100 aria-[current=page]:after:scale-x-100 motion-reduce:after:transition-none md:py-1 md:after:-bottom-1.5 md:after:inset-x-0"
            >
              {l.label}
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}
