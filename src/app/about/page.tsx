import Link from "next/link";
import ExternalArrow from "@/components/ExternalArrow";
import PageHeader from "@/components/PageHeader";
import { aboutText, company, mapUrl, steps, strengths, whatsappUrl, yearsOfService } from "@/data/company";

export const metadata = { title: "About Us" };

const h2 = "reveal text-3xl font-extrabold sm:text-5xl";
const stagger = (i: number) => ({ "--i": i }) as React.CSSProperties;
const years = Array.from({ length: yearsOfService + 1 }, (_, i) => company.foundedYear + i);

export default function AboutPage() {
  const [lead, ...rest] = aboutText;
  return (
    <>
      <PageHeader title="About Us" intro={`A Riyadh-based foodstuff trading and distribution company, providing quality service for the past ${yearsOfService} years.`} />

      <section className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <p className="reveal max-w-[26ch] text-3xl font-extrabold leading-[1.15] md:text-5xl">{lead}</p>
        <div className="mt-10 max-w-[56ch] space-y-5 text-lg text-muted md:text-xl">
          {rest.map((t, i) => (
            <p key={t} className="reveal" style={stagger(i + 1)}>
              {t}
            </p>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20 md:pb-28">
        <h2 className={h2}>Serving Riyadh since {company.foundedYear}</h2>
        {/* Timeline: the line fills as it scrolls into view. Every year gets a tick; labels thin out on phones. */}
        <div className="mt-14">
          <div className="h-1.5 rounded-full bg-maroon/15" aria-hidden="true">
            <div className="draw-x draw-x-slow h-full rounded-full bg-maroon" />
          </div>
          <ol className="mt-4 flex justify-between text-sm font-bold md:text-base">
            {years.map((y, i) => {
              const edge = i === 0 || i === years.length - 1;
              return (
                <li key={y} className={`${edge ? "" : "hidden md:list-item"} ${i === years.length - 1 ? "text-end" : ""}`}>
                  <span className={edge ? "text-maroon" : "text-muted"}>{y}</span>
                  {i === 0 && <span className="mt-1 block text-xs font-semibold text-muted md:text-sm">Founded</span>}
                  {i === years.length - 1 && <span className="mt-1 block text-xs font-semibold text-muted md:text-sm">Today</span>}
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
          <h2 className={h2}>What you can count on</h2>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {strengths.map((s, i) => (
              <div key={s.title} className="reveal" style={stagger(i)}>
                <div className="draw-x h-1 bg-maroon" aria-hidden="true" />
                <h3 className="mt-5 text-2xl font-extrabold leading-tight">{s.title}</h3>
                <p className="mt-3 text-lg text-muted">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <h2 className={h2}>How it works</h2>
        <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {steps.map((s, i) => (
            <li key={s.title} className="reveal relative" style={stagger(i)}>
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sun text-xl font-extrabold" aria-hidden="true">
                  {i + 1}
                </span>
                {i < steps.length - 1 && <span className="draw-x hidden h-0.5 flex-1 bg-maroon/30 md:block" aria-hidden="true" />}
              </div>
              <h3 className="mt-5 text-2xl font-extrabold leading-tight">{s.title}</h3>
              <p className="mt-3 text-lg text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="on-dark bg-maroon text-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[1.2fr_1fr] md:items-center md:py-28">
          <div className="reveal">
            <h2 className="text-4xl font-extrabold leading-[1.05] sm:text-6xl">Come and talk to us.</h2>
            <p className="mt-6 max-w-[40ch] text-lg text-white/85">
              We are on Old Al Kharj Road in Ad Dar Al Baida, Riyadh. Call, message us on WhatsApp, or visit.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href={whatsappUrl(`Hello ${company.shortName}, I'd like to ask about your products.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-14 items-center gap-2 rounded bg-sun px-8 text-lg font-bold text-maroon transition-[filter,scale] duration-200 hover:brightness-95 motion-safe:active:scale-[0.97]"
              >
                Chat on WhatsApp<ExternalArrow /><span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-14 items-center gap-2 rounded border-2 border-white/60 px-8 text-lg font-bold transition-[background-color,scale] duration-200 hover:bg-white/10 motion-safe:active:scale-[0.97]"
              >
                Get directions<ExternalArrow /><span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
          <address className="reveal text-lg not-italic text-white/85" style={stagger(1)}>
            <div className="draw-x mb-5 h-1 bg-sun" aria-hidden="true" />
            {company.address.map((line) => (
              <div key={line}>{line}</div>
            ))}
            <Link href="/contact" className="mt-4 flex min-h-11 items-center font-bold text-sun underline underline-offset-4">
              All contact details
            </Link>
          </address>
        </div>
      </section>
    </>
  );
}
