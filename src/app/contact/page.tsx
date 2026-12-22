import PageHeader from "@/components/PageHeader";
import { company, mapEmbedUrl, mapUrl } from "@/data/company";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  const rows = [
    { label: "Address", value: company.address.slice(0, 2).join(", ") },
    { label: "Phone", value: company.phone, href: `tel:${company.phone.replace(/\s/g, "")}` },
    { label: "Email", value: company.email, href: `mailto:${company.email}` },
  ];
  return (
    <>
      <PageHeader title="Contact" intro="Get in touch for pricing, availability and delivery." />
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-2 md:gap-14 md:py-20">
        <div>
          <dl className="divide-y divide-maroon/15 border-y border-maroon/15">
            {rows.map((r, i) => (
              <div key={r.label} style={{ "--i": i } as React.CSSProperties} className="reveal flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-6">
                <dt className="font-semibold text-muted">{r.label}</dt>
                <dd className="text-end text-xl font-bold">
                  {r.href ? (
                    <a href={r.href} className="underline decoration-sun decoration-2 underline-offset-4">
                      {r.value}
                    </a>
                  ) : (
                    r.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <a
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-12 items-center font-bold underline decoration-sun decoration-[3px] underline-offset-[6px]"
          >
            Open in Google Maps<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
        <iframe
          title={`Map showing the location of ${company.name}, Ad Dar Al Baida, Riyadh`}
          src={mapEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          style={{ "--i": 1 } as React.CSSProperties}
          className="reveal min-h-80 w-full rounded-lg border border-maroon/15 bg-cream md:min-h-full"
        />
      </div>
    </>
  );
}
