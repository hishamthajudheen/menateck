import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";
import { company } from "@/data/company";

export default function Header() {
  return (
    <header className="border-b border-maroon/10 bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-5 py-3 md:py-4">
        <Link href="/" className="group flex min-h-11 items-center gap-3" aria-label={`${company.name}, home`}>
          <Image src="/brand/logo-mark.svg" alt="" width={84} height={29} priority className="h-auto w-14 transition-transform duration-500 ease-out-expo motion-safe:group-hover:-rotate-6 min-[380px]:w-[84px]" />
          <span className="leading-none">
            <span className="block text-base font-extrabold uppercase tracking-[0.1em] min-[380px]:text-lg min-[380px]:tracking-[0.12em]">{company.shortName}</span>
            <span className="mt-1 block text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-muted min-[380px]:tracking-[0.3em]">Trading Company</span>
          </span>
        </Link>
        <Nav />
      </div>
    </header>
  );
}
