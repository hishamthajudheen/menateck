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
```

## Common changes

**Add or edit a product.** Add an entry to `products` in `src/data/products.ts` with `slug`, `name`, `category` (a category slug) and `description`, and save its photo as `public/products/<slug>.jpg` (4:3, about 800x600), then set `image: "/products/<slug>.jpg"`. Categories are in the same file. Search, filters, product pages and autocomplete all pick it up automatically. A product without `image` shows the logo mark instead.

**Company details.** Edit `src/data/company.ts`: `company` (name, address, `foundedYear` from which the "past N years" wording is worked out when the site is built, the main phone which is also the WhatsApp number, and the sales email), plus `salesPhones`, `purchasingPhone` (shown inside Sales) and `companyPhones` for the two sections of the Contact page, and the About page copy. Local Saudi numbers written as `05x...` are dialled as `+966 5x...` automatically.

**WhatsApp enquiries.** The product page's button opens `wa.me/<phone>` with the product name and category prefilled. The message has no link back to the product yet; add one once the site's domain is known.

**Content to confirm with the client.** The 46 products and their descriptions (generic; there is no origin, pack size or price), the email address, and the draft "How it works" steps on the About page. The About copy mentions "dates", which is not a category.

**Printable product list.** `product-list/index.html` is a standalone page, separate from the Next.js site (not routed, not deployed with it). Open the file directly in Chrome or Edge. It starts empty: add your own categories and products (photo, name, pack size, item code; photos can be JPEG, PNG, WebP, AVIF, GIF or BMP, and are stored as JPEG). When a photo is chosen, a blank name, pack size and item code are filled from the file name, for example `000777 Tomato Paste - Rana - 6x4.45Kg.jpg` gives code "000777", name "Tomato Paste - Rana" and pack size "6 x 4.45 kg" (a leading number of 3 or more digits is the code, and leading zeros are kept); fields you already typed are never overwritten, then use Print / Save as PDF. Products sit 3 to a row and 4 rows (12 products) to an A4 page; categories and the products in each are kept in A-Z order automatically, a category always starts on a new row and pages are added as needed. An optional cover, About and Contact page wrap the product pages (tick or untick the box in the toolbar). The company details on those pages are copied into the file from `src/data/company.ts`, so update both if they change. Your work saves automatically in that browser (IndexedDB), so you can close it and carry on later. It is stored only in that browser: clearing site data, a private window or a different browser or computer starts empty. Use Save backup to download a `.json` copy of everything (photos included) and Load backup to restore it. It loads Montserrat from Google Fonts, so it needs an internet connection to look right.

## Notes for developers

- Cache Components is off (`cacheComponents: false` in `next.config.ts`, turned off in commit `9ec354b`). Pages that read `params` or `searchParams` still wrap that read in `<Suspense>` with a skeleton fallback (see `src/app/catalogue/`); keep that pattern.
- Search runs in memory on the server, matching every word against name, category and description, and the autocomplete name list is sent once with the page. This is comfortable up to a few thousand products; it matches substrings with no typo tolerance. For fuzzy matching, add Fuse.js behind `searchProducts()`.
- Every animation has a `prefers-reduced-motion` path, and content is visible without JavaScript or scroll-driven animation support.
- `/catalogue/<unknown slug>` calls `notFound()` inside `<Suspense>`. This was written when Cache Components was on and the status was HTTP 200; it has not been re-checked since the flag was turned off.
- The logo file in the project root (`Menatek_Logo copy.pdf`) has the old "MENATAK" spelling. The site uses only its spoon-and-sun mark, and sets the name in live text.
