# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Business buyers in and around Riyadh: hotels and resorts, restaurants and cafes, caterers, grocery stores, supermarkets, and institutional or government contracts. They browse the range to see whether Menateck stocks what they need, then contact the company to ask about pricing, volumes and delivery. They are trade buyers, not individual shoppers.

## Product Purpose
The public website of Menateck Trading Company, a foodstuff trading and distribution company based in Riyadh, Saudi Arabia. It presents the product range and the company, and turns a browsing buyer into an enquiry by WhatsApp or phone. Success is a buyer finding a product quickly and contacting the company.

## Positioning
Three confirmed claims: a wide range from a single supplier, reliable supply and delivery, and quality service since 2022 (founding year confirmed by the client; the site works out the number of years from it, so say "the past N years" and let `foundedYear` in `src/data/company.ts` drive N). Nothing further (client counts, item counts, sourcing model, certifications) has been confirmed, so none may be stated.

## Operating Context
Buyers evaluate the site on desktop and on phones, often in a working context. The final catalogue will hold close to 200 products, so finding a specific product quickly (search, category filter) matters more than browsing.

## Capabilities and Constraints
- Next.js (App Router) with TypeScript and Tailwind CSS. Content is static; there is no backend, database, authentication, cart or payments.
- Pages: Home, Catalogue (search, category filter), individual Product, About Us, Contact, and a 404 page, plus `/download`, a short address for the product list PDF.
- Product and company data live in `src/data/` (`products.ts`, `company.ts`), separate from page components. Page copy that is still draft (the About page's "How it works" steps) lives in `company.ts` too and needs client sign-off.
- Catalogue search, filtering and autocomplete run in memory over the local product list (no database). Eleven categories: beverages, coating ingredients, cookies and chocolate, dairy, dressing and seasoning, frozen vegetables and fruits, nuts and seeds, oils and fat, poultry, spices, spread and toppings. The search term and category live in the URL (`/catalogue?q=rice&category=spices-herbs`), so results can be shared. Matching is plain substring, with no typo tolerance. Past a few thousand products, or if non-developers need to edit the catalogue, this needs revisiting.
- Product photos are in `public/products/<slug>.jpg` (4:3, about 800x600). These are the final product photos, and the catalogue still shows a disclaimer that images are for representation only. `public/products/CREDITS.md` records the source of only 5 of the 46. A product without an `image` falls back to the brand mark.
- The home page's "Who we serve" strip is a draggable marquee that collapses to a plain list when paused, and is a plain list when the visitor prefers reduced motion.
- Next.js 16 with Cache Components off (`cacheComponents: false`). Pages that read `params` or `searchParams` still keep that read inside `<Suspense>` with a skeleton fallback. The dev server only serves other devices (such as a phone) because `allowedDevOrigins` in `next.config.ts` lists the local address ranges.
- Opening hours are deliberately not shown anywhere.
- A printable product list (cover, About, product pages 3 across and 12 to an A4 page, contact page) is made offline with the standalone tool in `product-list/index.html` and published as `public/downloads/product_list.pdf`, which the site footer links to ("Download product list", saved on click) and `/download` also serves (opens in the browser). Its About and Contact pages repeat details from `company.ts`, so they must be kept in step.
- Pricing is not shown; the call to action is an enquiry. Sales enquiries go to +966 53 479 6120 (also the WhatsApp number) and +966 57 012 5172, or salesfs@menateck.com. The Purchasing line, 057 246 2376, has its own Purchasing department section on the Contact page, separate from Sales. The Contact page has three sections: Company details (name, founding year, address, and the company numbers 005 663 7829 and 055 836 4072 as given, the first of which does not look like a valid Saudi mobile and is unconfirmed; it is still shown as a tap-to-call link, and a leading 00 would dial abroad, so correct it once confirmed) Sales department, and Purchasing department. The product page's enquire button opens a WhatsApp chat to that number with the product name and category prefilled.
- Language is English only for now. Whether to add Arabic and right-to-left layout is undecided; layout uses logical CSS properties where practical.
- The brand name is spelled **Menateck**. This replaces the "MENATAK" spelling in the logo file.

## Brand Commitments
- Name: Menateck Trading Company (short form: Menateck).
- Address: Old Al Kharj Road, Ad Dar Al Baida, Riyadh (Google Maps plus code HRH8+RF8; exact pin 24.5795395, 46.8162059 from https://maps.app.goo.gl/em82wpChtiqRcs3J6, where Google lists the business under the old spelling "MENATEK"). Enquiry phone and WhatsApp: +966 53 479 6120.
- Colours and mark come from the logo file: deep maroon `#3f001c`, sun yellow `#ffc60b`, and a mark of a spoon with a sun and palm trees.
- The logo file's lettering is the old "MENATAK" spelling and its typeface is drawn as outlines (no font embedded). The site therefore uses only the spoon-and-sun mark from the logo, with the name set in live text. A corrected logo lockup is still needed.

## Evidence on Hand
- Logo file: `Menatek_Logo copy.pdf` (old spelling). Extracted mark: `public/brand/logo-mark.svg` and `public/brand/logo-mark-dark.svg`.
- Competitor references reviewed: bashayiraljod.com and jawharalrabea.com, used for page structure only.
- Real and confirmed: sales phone numbers, purchasing number, WhatsApp number, sales email, address and map pin, founding year (2022). Company number 005 663 7829 is as supplied but unverified.
- Not yet available, and not to be fabricated: the real product list and descriptions (the 46 products in 11 categories have generic descriptions with no origin, pack size or price; confirm against the client's range), client names, certifications, testimonials, and a corrected logo.

## Product Principles
- Help a buyer find a product fast: search and categories lead, decoration does not.
- Claim only what is confirmed. Placeholder copy is marked as placeholder until replaced.
- Every page ends in a clear way to contact the company, and a product page leads straight to a prefilled WhatsApp enquiry.
- Keep data separate from presentation so the catalogue can grow from the current 46 products to about 200 without touching components.
