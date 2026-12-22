// Company details and page copy. The email address is still a placeholder.
export const company = {
  name: "Menateck Trading Company",
  shortName: "Menateck",
  tagline:
    "Your trusted foodstuff trading and distribution partner in Saudi Arabia",
  address: [
    "Old Al Kharj Road",
    "Ad Dar Al Baida, Riyadh",
    "Kingdom of Saudi Arabia",
  ],
  plusCode: "HRH8+RF8",
  foundedYear: 2020,
  phone: "+966 53 479 6120", // enquiries; also the WhatsApp number
  email: "salesfs@menateck.com",
};

// Worked out from the founding year when the site is built, so it ticks over on the first deploy of each new year.
export const yearsOfService = new Date().getFullYear() - company.foundedYear;

// Phone numbers shown on the Contact page. Sales numbers are for enquiries (the first is also the WhatsApp number above).
export const salesPhones = [company.phone, "+966 57 012 5172"];
// Purchasing line, shown inside the Sales section under its own label.
export const purchasingPhone = "057 246 2376";
// Given by the client as "005 663 7829" and "055 836 4072". The first does not look like a Saudi mobile (those start 05x): confirm it.
export const companyPhones = ["005 663 7829", "055 836 4072"];

// Only valid-looking Saudi mobiles (05xxxxxxxx or +9665xxxxxxxx) become tap-to-call links, dialled in international form.
// Anything else (such as 005 663 7829, where a leading 00 would dial abroad) stays plain text until it is confirmed.
export const telHref = (phone: string) => {
  const d = phone.replace(/[^\d+]/g, "");
  if (/^\+9665\d{8}$/.test(d)) return `tel:${d}`;
  if (/^05\d{8}$/.test(d)) return `tel:+966${d.slice(1)}`;
  return undefined;
};

// wa.me wants the number as digits only, no "+" or spaces.
export const whatsappUrl = (message: string) =>
  `https://wa.me/${company.phone.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;

// Exact pin from the company's Google Maps listing (resolved from https://maps.app.goo.gl/em82wpChtiqRcs3J6).
const coords = "24.5795395,46.8162059";
export const mapUrl = "https://maps.app.goo.gl/em82wpChtiqRcs3J6";
export const mapEmbedUrl = `https://www.google.com/maps?q=${coords}&z=17&output=embed`;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/catalogue", label: "Catalogue" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export const aboutText = [
  `For the past ${yearsOfService} years, Menateck Trading Company has provided quality service to premium hotels, restaurants, caterers and retailers across Riyadh and the wider Kingdom, sourcing and distributing foodstuff they can count on.`,
  "From staples and spices to oils, beverages and dates, we supply it all from a single account, keep stock dependable and deliver on schedule, so our customers can focus on what they do best.",
];

// Draft copy for the About page: describes how an enquiry works on this site (WhatsApp enquiry, then pricing and delivery).
export const steps = [
  {
    title: "Tell us what you need",
    text: "Browse the catalogue and send an enquiry on WhatsApp, or call us.",
  },
  {
    title: "We confirm the details",
    text: "Availability, pack sizes, volumes and pricing, agreed in a straight conversation.",
  },
  {
    title: "We deliver",
    text: "Your order is delivered across Riyadh on schedule.",
  },
];

export const strengths = [
  {
    title: "Wide range",
    text: "Staples, spices, oils, beverages and more from a single supplier.",
  },
  {
    title: "Reliable supply",
    text: "Consistent stock levels and punctual delivery across Riyadh.",
  },
  {
    title: "Business-first service",
    text: "Pricing and volumes tailored to how your business buys.",
  },
];

export const industries = [
  "Hotels & resorts",
  "Restaurants & cafes",
  "Caterers",
  "Grocery stores",
  "Supermarkets",
  "Institutions & contracts",
];
