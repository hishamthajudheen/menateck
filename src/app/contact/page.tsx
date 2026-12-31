import ExternalArrow from "@/components/ExternalArrow";
import PageHeader from "@/components/PageHeader";
import {
  company,
  companyPhones,
  mapEmbedUrl,
  mapUrl,
  purchasingPhone,
  salesPhones,
  telHref,
  whatsappUrl,
} from "@/data/company";

export const metadata = { title: "Contact" };

type Row = { label: string; values: { text: string; href?: string }[] };

const stagger = (i: number) => ({ "--i": i }) as React.CSSProperties;

const phones = (list: string[]) =>
  list.map((text) => ({ text, href: telHref(text) }));

// Company details: who we are, where, and the general numbers. Sales department: how to enquire. Purchasing department: its own line.
const companyRows: Row[] = [
  { label: "Company", values: [{ text: company.name }] },
  { label: "Established", values: [{ text: String(company.foundedYear) }] },
  {
    label: "Address",
    values: [{ text: company.address.slice(0, 2).join(", ") }],
  },
  { label: "Phone", values: phones(companyPhones) },
];
const salesRows: Row[] = [
  { label: "Phone", values: phones(salesPhones) },
  {
    label: "Email",
    values: [{ text: company.email, href: `mailto:${company.email}` }],
  },
];
const purchasingRows: Row[] = [
  { label: "Phone", values: phones([purchasingPhone]) },
];

function Details({ rows, dark = false }: { rows: Row[]; dark?: boolean }) {
  return (
    <dl
      className={`mt-6 divide-y ${dark ? "divide-white/20 border-y border-white/20" : "divide-maroon/15 border-y border-maroon/15"}`}
    >
      {rows.map((r) => (
        <div
          key={r.label}
          className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
        >
          <dt
            className={`font-semibold ${dark ? "text-white/75" : "text-muted"}`}
          >
            {r.label}
          </dt>
          <dd className="flex flex-col break-words text-xl font-bold sm:items-end sm:text-end">
            {r.values.map((v) =>
              v.href ? (
                <a
                  key={v.text}
                  href={v.href}
                  className="inline-flex min-h-11 items-center underline decoration-sun decoration-2 underline-offset-4"
                >
                  {v.text}
                </a>
              ) : (
                <span key={v.text} className="py-1">
                  {v.text}
                </span>
              ),
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact"
        intro="Get in touch for pricing, availability and delivery."
      />

      <div className="mx-auto grid max-w-6xl gap-6 px-5 pt-14 md:grid-cols-2 md:gap-8 md:pt-20">
        <section
          aria-labelledby="company-details"
          className="reveal flex flex-col rounded-lg border border-maroon/15 p-6 md:p-8"
        >
          <h2 id="company-details" className="text-3xl font-extrabold">
            Company details
          </h2>
          <Details rows={companyRows} />
          <a
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-auto inline-flex min-h-12 items-center gap-2 self-start pt-6 font-bold underline decoration-sun decoration-[3px] underline-offset-[6px]"
          >
            Open in Google Maps
            <ExternalArrow />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </section>

        <section
          aria-labelledby="sales-department"
          className="reveal on-dark flex flex-col rounded-lg bg-maroon p-6 text-white md:p-8"
          style={stagger(1)}
        >
          <h2 id="sales-department" className="text-3xl font-extrabold">
            Sales department
          </h2>
          <p className="mt-3 max-w-[40ch] text-white/80">
            Prices, availability, pack sizes and delivery. Call us or message us
            on WhatsApp.
          </p>
          <Details rows={salesRows} dark />
          {/* The wrapper keeps a fixed gap above the button and pushes it to the card's bottom edge when the card is taller. */}
          <div className="mt-auto pt-6">
            <a
              href={whatsappUrl(
                `Hello ${company.shortName}, I'd like to ask about your products.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-14 items-center gap-2 rounded bg-sun px-8 text-lg font-bold text-maroon transition-[filter,scale] duration-200 hover:brightness-95 motion-safe:active:scale-[0.97]"
            >
              Chat on WhatsApp
              <ExternalArrow />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </section>

        <section
          aria-labelledby="purchasing-department"
          className="reveal rounded-lg border border-maroon/15 p-6 md:col-span-2 md:p-8"
          style={stagger(2)}
        >
          <h2 id="purchasing-department" className="text-3xl font-extrabold">
            Purchasing department
          </h2>
          <Details rows={purchasingRows} />
        </section>
      </div>

      <div className="mx-auto max-w-6xl px-5 pb-14 pt-6 md:pb-20 md:pt-8">
        <iframe
          title={`Map showing the location of ${company.name}, Ad Dar Al Baida, Riyadh`}
          src={mapEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          style={stagger(3)}
          className="reveal h-80 w-full rounded-lg border border-maroon/15 bg-cream md:h-[26rem]"
        />
      </div>
    </>
  );
}
