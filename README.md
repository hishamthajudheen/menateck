# Menateck Trading Company website

Marketing and catalogue site for Menateck Trading Company, a foodstuff trading and distribution company in Riyadh. Buyers browse the range, then enquire by WhatsApp or phone.

Built with Next.js 16 (App Router), TypeScript and Tailwind CSS v4. There is no backend, database, login, cart or payment: all content is static data in the repository.

Product and design context: [PRODUCT.md](PRODUCT.md) (who it is for and what is confirmed) and [DESIGN.md](DESIGN.md) (colours, type, components, motion).

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
npm run lint
```

Next.js 16 differs from older versions. When in doubt, read the docs bundled in `node_modules/next/dist/docs/` (see [AGENTS.md](AGENTS.md)).

### Opening the dev site on a phone

Run `npm run dev`, then open the **Network** address it prints (for example `http://192.168.1.14:3000`) on a phone on the same Wi-Fi. `allowedDevOrigins` in `next.config.ts` already allows the usual home and office address ranges (`192.168.*.*`, `10.*.*.*`, `172.*.*.*`). Without it the page loads but never becomes interactive, so search, the menu and the animations do nothing. If your network uses another range, add it there and restart the dev server.

## Where things live

```
src/
  app/                  routes: / , /catalogue , /catalogue/[slug] , /about , /contact , 404
    globals.css         colour tokens and all animation keyframes
    icon.svg, favicon.ico, apple-icon.png    favicon, from the logo mark
  components/           shared pieces: Header, Nav, Footer, PageHeader, ProductCard,
                        ProductImage, SearchBar, ResultsBoundary, Marquee, skeletons
  data/
    company.ts          name, phone, address, map pin, founding year, nav links, About copy
    products.ts         11 categories, 46 products, and the search function
public/
  brand/                spoon-and-sun logo mark (light and dark versions)
  products/             product photos, named <slug>.jpg (final images; see CREDITS.md there)
  downloads/            product_list.pdf (footer link; also reachable at /download)
product-list/           standalone tool that makes the printable product list PDF (see below)
next.config.ts          also holds the /download rewrite
```

## Common changes

**Add or edit a product.** Add an entry to `products` in `src/data/products.ts` with `slug`, `name`, `category` (a category slug) and `description`, and save its photo as `public/products/<slug>.jpg` (4:3, about 800x600), then set `image: "/products/<slug>.jpg"`. Categories are in the same file. Search, filters, product pages and autocomplete all pick it up automatically. A product without `image` shows the logo mark instead.

**Company details.** Edit `src/data/company.ts`: `company` (name, address, `foundedYear` from which the "past N years" wording is worked out when the site is built, the main phone which is also the WhatsApp number, and the sales email), plus `salesPhones`, `purchasingPhone` (its own Purchasing department section) and `companyPhones` for the sections of the Contact page, and the About page copy. Every number is a tap-to-call link. Local Saudi numbers written as `05x...` are dialled as `+966 5x...` automatically; anything else is dialled exactly as written. The company number `005 663 7829` is unconfirmed, and a leading `00` is the international prefix, so tapping it dials abroad (Chile, +56). Correct it in `companyPhones` once the client confirms.

**WhatsApp enquiries.** The product page's button opens `wa.me/<phone>` with the product name and category prefilled. The message has no link back to the product yet; add one once the site's domain is known.

**Content to confirm with the client.** The 46 products and their descriptions (generic; there is no origin, pack size or price), the email address, the company number `005 663 7829`, the draft "How it works" steps on the About page, and the corrected logo. The About copy mentions "dates", which is not a category. The catalogue still shows the disclaimer "All product images are for representation only" even though the photos are final; remove it from `src/app/catalogue/page.tsx` if the client wants that.

**Downloadable product list.** The footer's "Download product list" link (`src/components/Footer.tsx`) points straight at `/downloads/product_list.pdf` and has the `download` attribute, so clicking it saves the file as `product_list.pdf`. `/download` is a shorter address for the same file (a rewrite in `next.config.ts`, address unchanged); typing it opens the PDF in the browser instead of saving it. To publish a new list, make the PDF with the tool below and replace that file.

**Product list maker.** `product-list/index.html` is a standalone page, separate from the Next.js site (not routed, not built or deployed with it). Open the file directly in Chrome or Edge, build the list, then Print / Save as PDF and save the result over `public/downloads/product_list.pdf`.

- Starts empty. Add categories in the toolbar, then products under each: photo, name, pack size and item code.
- Layout is A4, 3 products to a row and 4 rows (12 products) to a page. A category always starts on a new row, and pages are added as needed. Products inside each category are kept in A-Z order automatically (a new blank product sits last until it has a name). Categories are not sorted: they stay in the order you give them with the up and down arrows beside each category name, and a new category is added at the end.
- Photos can be JPEG, PNG, WebP, AVIF, GIF or BMP. They are shrunk to 800 px wide JPEGs (transparent areas turn white, animated GIFs keep their first frame). HEIC, TIFF and SVG are not supported.
- Choosing a photo fills a blank name, pack size and item code from the file name, for example `000777 Tomato Paste - Rana - 6x4.45Kg.jpg` gives code `000777`, name `Tomato Paste - Rana`, pack size `6 x 4.45 kg`. A leading number of 3 or more digits is the code (leading zeros kept). Without a code the older `Basmati Rice Alwalimah 4x10 kg.jpg` form still works. Fields you already filled are never overwritten. Camera names such as `IMG_4521.jpg` fill nothing.
- An optional cover, About and Contact page wrap the product pages (checkbox in the toolbar). Their company details are copied into the file from `src/data/company.ts` (the `CO` block), so update both if they change. The company number 005 663 7829 is deliberately left out because it is unconfirmed.
- Work saves automatically in that browser (IndexedDB), so you can close it and carry on. It stays in that browser only: clearing site data, a private window, or another browser or computer starts empty. Use Save backup to download a `.json` copy of everything (photos included) and Load backup to restore it.
- Print warns instead of making a blank file when there is nothing to print (only empty categories, and the wrapper pages off).
- It loads Montserrat from Google Fonts, so it needs an internet connection to look right.

## Notes for developers

- Cache Components is off (`cacheComponents: false` in `next.config.ts`, turned off in commit `9ec354b`). Pages that read `params` or `searchParams` still wrap that read in `<Suspense>` with a skeleton fallback (see `src/app/catalogue/`); keep that pattern.
- Search runs in memory on the server, matching every word against name, category and description, and the autocomplete name list is sent once with the page. This is comfortable up to a few thousand products; it matches substrings with no typo tolerance. For fuzzy matching, add Fuse.js behind `searchProducts()`.
- Every animation has a `prefers-reduced-motion` path, and content is visible without JavaScript or scroll-driven animation support.
- `/catalogue/<unknown slug>` calls `notFound()` inside `<Suspense>`. In a production build (`next build` then `next start`) it returns HTTP 404. In `next dev` it returns 200 with the not-found page, which is normal for dev and not a bug.
- 17 files in `public/products/` have a `.jpg` name but are not JPEGs. 9 are WebP (almonds, coriander, ghee, honey, okra, raspberry, soft-drinks, sunflower-oil, tahina), 6 are AVIF (cashews, cream-biscuits, strawberry, tempura-flour, water, white-chocolate-coins) and 2 are JPEG XL (blackpepper, french-fries). Browsers read the content, not the name, and all 17 displayed in Chrome. JPEG XL is the risk: Firefox does not support it by default, so those two photos may be broken there. Re-export them as real JPEGs to be safe. Check a file with `head -c 12 <file> | xxd`.
- `public/downloads/product_list.pdf` is about 14 MB and every download serves all of it. It and `reference.pdf` (a competitor's brochure, kept as a layout reference only) are committed to git, so both stay in the repository history.
- The logo file in the project root (`Menatek_Logo copy.pdf`) has the old "MENATAK" spelling. The site uses only its spoon-and-sun mark, and sets the name in live text.
