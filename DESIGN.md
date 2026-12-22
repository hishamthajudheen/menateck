---
name: Menateck Trading Company
description: A warm, maroon-and-sun catalogue site for a Riyadh foodstuff distributor, built so a buyer finds a product fast.
colors:
  maroon: "#3f001c"
  sun: "#ffc60b"
  cream: "#fff8e6"
  muted: "#6b4556"
  paper: "#ffffff"
typography:
  display:
    fontFamily: "Montserrat, system-ui, sans-serif"
    fontSize: "4.5rem"
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Montserrat, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Montserrat, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 800
    lineHeight: 1.4
  body:
    fontFamily: "Montserrat, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Montserrat, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.4
rounded:
  sm: "4px"
  md: "8px"
  pill: "9999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "20px"
  lg: "40px"
  section: "112px"
components:
  button-primary:
    backgroundColor: "{colors.sun}"
    textColor: "{colors.maroon}"
    typography: "{typography.title}"
    rounded: "{rounded.sm}"
    padding: "0 32px"
    height: "56px"
  button-secondary:
    backgroundColor: "{colors.maroon}"
    textColor: "{colors.paper}"
    typography: "{typography.title}"
    rounded: "{rounded.sm}"
    padding: "0 32px"
    height: "56px"
  chip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.maroon}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 20px"
    height: "44px"
  chip-current:
    backgroundColor: "{colors.maroon}"
    textColor: "{colors.paper}"
  category-card:
    backgroundColor: "{colors.maroon}"
    textColor: "{colors.paper}"
    rounded: "{rounded.md}"
    padding: "24px"
    height: "160px"
  category-card-hover:
    backgroundColor: "{colors.sun}"
    textColor: "{colors.maroon}"
  page-header:
    backgroundColor: "{colors.sun}"
    textColor: "{colors.maroon}"
    padding: "64px 20px"
  product-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.maroon}"
    rounded: "{rounded.md}"
    padding: "20px"
  search-input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.maroon}"
    rounded: "{rounded.md}"
    height: "56px"
  marquee-pill:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.maroon}"
    typography: "{typography.title}"
    rounded: "{rounded.pill}"
    padding: "16px 32px"
  footer:
    backgroundColor: "{colors.maroon}"
    textColor: "{colors.paper}"
    padding: "56px 20px"
---

# Design System: Menateck Trading Company

## Overview

**Creative North Star: "The Desert Market"**

A trading company at the edge of the desert, selling food by the sack and the crate: warm, direct, generous. The page is a stall, not a showroom. A deep maroon ground carries the weight, cream is the cloth on the table, and the yellow of the logo's sun is the one bright thing in the picture. Type is heavy and confident; the layout is plain enough that a buyer with a list can scan it.

The system serves one job: a trade buyer finds a product and contacts the company. The page is built in broad bands of colour (maroon, then white, then cream, then full sun yellow) so the scroll has peaks and rests, like walking between stalls. Headlines are large and heavy, the sun rises off the corner of the hero, and the category tiles are solid maroon blocks that turn yellow under the cursor. It is not a corporate-blue, grey-and-stock-photo B2B site, and nothing in it should drift that way.

**Key Characteristics:**
- Maroon ink on white and cream. Yellow is a full band colour (page headers, the "Why" band) as well as the action colour, but never more than one yellow band in view.
- One heavy geometric sans (Montserrat) carries every voice, from display to label.
- Flat surfaces with hairline borders; depth appears only on hover and on the autocomplete list.
- Product photography carries the catalogue; the spoon-and-sun mark is the only illustration, and the fallback for a product with no photo.
- Motion is a quiet second voice: content eases in as it arrives, nothing bounces, and every effect has a reduced-motion path.
- Search and category filters come first in the catalogue; decoration never competes with them.

## Colors

A three-colour palette taken from the logo: a near-black wine, a saturated sun yellow, and a pale cream, with white as the page.

### Primary
- **Wine Maroon** (#3f001c): All text and ink, the hero and footer ground, the current filter chip, and every border at reduced opacity (10 to 30 percent).

### Secondary
- **Sun Yellow** (#ffc60b): Full-width page-header bands and the home "Why Menateck" band, the How-it-works step numbers, the primary button fill, the hover fill on category tiles and product images, the underline marking the current nav item and links, and the focus ring on maroon surfaces. A 25 percent tint is the hover wash on chips. Text on yellow is always Wine Maroon (10.9 to 1); never white, grey or Muted Plum.

### Neutral
- **Market Cream** (#fff8e6): The "Featured products" and closing call-to-action bands, the About page's "What you can count on" band, and the fallback image field.
- **Muted Plum** (#6b4556): Secondary text, captions, placeholders. 8.0 to 1 on white and 7.6 to 1 on cream, so it passes for body text at any size.
- **Paper White** (#ffffff): The page and the header.

### Named Rules
**The One Sun Rule.** One yellow band in view at a time. A page header or the "Why" band may be full sun, but two yellow bands never share a screen, and a yellow button never sits on a yellow band.

**The Tinted Neutral Rule.** Secondary text is Muted Plum, never a neutral grey. On maroon, secondary text is white at 70 to 80 percent opacity.

## Typography

**Display, Headline, Title, Body and Label Font:** Montserrat (Google Fonts via `next/font`, weights 400 to 800), falling back to the system sans. Montserrat is a free stand-in for the geometric sans in the logo file, whose typeface is outlined and could not be identified. Replace it if the original face is supplied.

**Character:** Wide, round, heavy. Headings at weight 800 with slightly tightened tracking (-0.02em) and balanced wrapping; body at 400, generously leaded.

### Hierarchy
- **Display** (800, 3rem rising to 4.5rem at large screens, line-height 1.04): The home hero headline.
- **Page title** (800, 2.25rem rising to 4.5rem, line-height 1.05, balanced): The H1 of every inner page, set on a yellow band.
- **Headline** (800, 1.875rem rising to 3rem): Section headings (H2).
- **Title** (800, 1.125rem to 1.5rem): Card names, feature headings. Button labels are 700 at 1.125rem.
- **Body** (400, 1rem, line-height 1.5, measure capped at 65 to 70ch): Running copy; lead paragraphs step up to 1.125rem.
- **Label** (600, 0.875rem): Nav links, chips, captions.
- **Wordmark** (800, 1.125rem, uppercase, 0.12em tracking) over **Descriptor** (600, 0.625rem, uppercase, 0.3em tracking, Muted Plum): the header lockup, set in live text because the logo file has the old spelling.

## Layout

A single centred column, 72rem wide (`max-w-6xl`) with a 20px gutter on every screen. Sections stack with 80px of vertical padding on phones and 112px from 768px up; a heading sits 40px above its content. Inner-page header bands are tighter (40px, then 64px) so search and content stay near the top. Grids use a 12 to 20px gap: categories in 1, 2, then 3 columns; products in 1, 2, then 3 or 4. Breakpoints are Tailwind's defaults (640, 768, 1024). The navigation is a hamburger below 768px and an inline row above it. Inline-start and inline-end spacing utilities are used throughout so right-to-left layout can be added later.

Rhythm: tight inside a group (4 to 8px), generous between groups (32 to 48px), larger again between sections (64 to 80px). A section is separated from the next by background change (white, cream, yellow, maroon) before it is separated by a rule.

## Elevation & Depth

Flat by default. Surfaces are told apart by a cream or maroon fill and a hairline border (1px, maroon at 10 to 30 percent opacity), not by shadow. Shadows appear in exactly two places, both tinted with the maroon so they read warm, not grey.

### Shadow Vocabulary
- **Card lift** (`0 8px 24px -12px rgba(63, 0, 28, 0.35)`): Product card on hover and focus, together with a darker border.
- **Popover** (`0 12px 28px -12px rgba(63, 0, 28, 0.35)`): The search autocomplete list.

### Named Rules
**The Hairline Rule.** Resting surfaces never carry a shadow. If something needs to stand apart, give it a border or a cream fill first.

## Shapes

Small, practical radii. Cards, panels, the map and the search field use 8px; buttons use 4px; filter chips and the "Who we serve" pills are full pills. Product photos crop to a 4:3 box (`object-cover`). Selection and focus are drawn with the yellow and maroon, never with a glow. The hero mark is allowed to bleed off the bottom and trailing edge of the maroon band.

## Components

### Buttons
Blunt and tall. **Primary:** Sun Yellow fill, Wine Maroon bold text, 4px radius, 56px minimum height, 32px horizontal padding, 1.125rem label. **Solid maroon** (used on cream, e.g. the closing "Tell us what you need" band): maroon fill, white text. Hover darkens with a brightness filter (95 percent) over 200ms. **Secondary (on maroon):** transparent with a white 50 percent border; hover adds a white 10 percent wash. Keyboard focus draws a 3px outline with 3px offset: maroon on light surfaces, yellow on maroon.

### Filter Chips
Pill shape, 44px minimum height, 20px horizontal padding, label weight 600. Resting: white with a 25 percent maroon border. Hover: maroon border and a 25 percent yellow wash. Current: maroon fill, white text, `aria-current="page"`.

### Category Cards
A solid maroon block, 8px radius, 160px minimum height, 24px padding. The category name in white at 1.5rem and weight 800 sits at the top; the product count in white at 75 percent and a yellow arrow sit at the bottom. On hover the whole tile turns Sun Yellow, the text and arrow turn maroon, and the arrow moves 4px.

### Product Cards
White card, 1px 15 percent maroon border, 8px radius, clipped. A 4:3 product photo (the spoon-and-sun mark at 30 percent opacity on cream if a product has none), then the name (800, 1.125rem), the category and pack size in Muted Plum, in 20px padding. On hover the card lifts 4px, the photo zooms to 105 percent, the Card lift shadow appears and the border darkens. The link itself stays still and the card inside it moves, so the pointer never slips off the bottom edge. Cards ease in as they scroll into view, staggered by column. The photo morphs into the product page's photo on navigation.

### Search
A 56px tall field, 8px radius, 30 percent maroon border, search icon at the leading edge and a clear button at the trailing edge. The autocomplete is an ARIA combobox: a popover listbox of up to six name matches with the category in Muted Plum; the active row takes a 30 percent yellow wash. The suggestion list drops in from its top edge (180ms) and the clear button fades in. Escape closes the suggestions and keeps what was typed. Results below show a skeleton grid of pulsing cards while loading, and an empty state with a "clear the search" link.

### Navigation
Header on white with a hairline bottom border: the mark and wordmark lockup at the start, links at the end. The current page carries a 3px yellow underline below the text; on hover the underline draws in from the leading edge. The logo mark tilts 6 degrees on hover. Below 768px the links collapse into a 44px menu button that expands the list full width. The footer is maroon with the dark-ground mark in yellow, link list, and tappable phone and email.

### Page Header Band
Every inner page opens on a full-width Sun Yellow band: the page title at up to 4.5rem in Wine Maroon with a 1.25rem medium-weight intro beneath. It is the site's loudest repeating device and the reason the Catalogue, About and Contact pages read as the same place as the home hero.

### Signature Component: The Rising Sun
On the home hero the yellow spoon-and-sun mark is oversized and bleeds off the bottom and trailing corner of the maroon band. It rises into place once (1.1 seconds, exponential ease-out) while the headline, intro and buttons arrive in reading order. It is the site's one authored entrance and is disabled under `prefers-reduced-motion`.

### Who We Serve Marquee
A full-bleed strip of outlined pills (maroon 2px border, full radius, 1.125 to 1.25rem bold) that drifts leftward, one list-width in 45 seconds. Drag or swipe it and it follows the pointer; a quick swipe adds speed that eases back to the resting pace within about two seconds, and swiping the other way reverses it. Hovering with a mouse brings it to rest. A 44px round button at the heading's trailing edge pauses it: the strip collapses into a single wrapping list with no repeated items, the pills gliding to their new places (650ms), and pressing again glides them back into the strip. Four identical copies make the loop seamless; only the first is exposed to screen readers. With reduced motion the strip is the plain list and the button is hidden.

### About Timeline and Process Steps
Lines draw themselves from the leading edge as they scroll into view: a thick maroon timeline from the founding year to today (one tick per year on desktop, first and last on phones) that fills in step with the scroll, short maroon rules over the "What you can count on" columns, and a hairline joining the numbered yellow discs of "How it works". The page closes on a full maroon band with the WhatsApp and directions buttons; their trailing arrows nudge up and right on hover.

### Motion

Motion explains arrival and acknowledges touch; it never decorates. All easing is exponential ease-out (`cubic-bezier(0.16, 1, 0.3, 1)`). Content is visible by default, so a failed script or an older browser shows a finished page.

- **Arrival:** hero and page-header text rise in sequence (800ms, 90ms apart). Grids, headings, footer columns and About sections ease up 20px as they scroll into view, staggered by `--i` (0 to 3, 7 percent apart), using scroll-driven animation where supported.
- **Navigation:** routes crossfade in 220ms; a product photo morphs from its card into the product page (450ms).
- **Feedback:** hover changes take 200 to 300ms; buttons and chips scale to 97 and 95 percent while pressed; the mobile menu opens by animating its height (300ms).
- **Reduced motion:** movement and scroll-driven effects are removed and content shows at once. Opening states stay as short fades. The marquee becomes a static list.

## Do's and Don'ts

### Do:
- **Do** use Wine Maroon (#3f001c) as the text colour everywhere and Muted Plum (#6b4556) for anything secondary.
- **Do** keep to one Sun Yellow band in view (page header or the "Why" band), and set all text on yellow in Wine Maroon (#3f001c).
- **Do** put maroon-tinted hairline borders (maroon at 10 to 30 percent) on resting surfaces instead of shadows.
- **Do** set every interactive target at 44px or taller (buttons 56px, chips 44px, search 56px).
- **Do** keep body copy to a 65 to 70 character measure and use balanced wrapping on headings.
- **Do** show the focus ring on every interactive element: 3px maroon, or yellow on maroon surfaces.
- **Do** respect `prefers-reduced-motion` on every animation, and keep content visible by default so motion is only ever an enhancement.
- **Do** move the inner element on hover (a card inside its link), never the element under the pointer.

### Don't:
- **Don't** drift toward generic corporate blue and grey, stock-photo B2B styling, or neutral grey text. This site is warm.
- **Don't** put a shadow on a resting card, or use a glow or zero-offset coloured halo anywhere.
- **Don't** use yellow for text or thin lines on white, or put a yellow button on a yellow band.
- **Don't** put gradient text, glass or blur effects, or a stripe down the side of a rounded box.
- **Don't** add eyebrow labels, numbered sections, or a row of identical icon-and-heading cards as page structure.
- **Don't** set the full logo lockup from the PDF on the site until the spelling is corrected to Menateck.
- **Don't** bounce, overshoot or loop decorative motion; the marquee is the only continuous movement and it can be paused.
- **Don't** invent claims, counts, dates or client names in copy; PRODUCT.md lists what is confirmed.
