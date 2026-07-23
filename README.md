# A La Parrilla Kitchen — homepage

Conversion-focused homepage for A La Parrilla Kitchen, a Colombian & Latin
American smokehouse in Birmingham (delivery & collection only). Built with
Next.js (App Router), TypeScript and Tailwind CSS v4.

## Run it

```bash
npm run dev    # local dev server
npm run build  # production build
npm start      # serve the production build
```

## Where to change things

| What                             | Where                                                                  |
| -------------------------------- | ---------------------------------------------------------------------- |
| **Ordering URLs** (all three)    | `lib/config.ts` → `ORDER_LINKS` (direct URL + Uber Eats are TODO)      |
| Contact / address / Instagram    | `lib/config.ts` → `BUSINESS`                                            |
| **Images** (all placeholders)    | `lib/images.ts` — one entry per photo, each with a `// TODO` comment    |
| Menu items & prices              | `lib/menu.ts` → `MENU`; homepage cards in `HIGHLIGHTS`                  |
| Brand colours / fonts            | `app/globals.css` (`@theme`) and `app/layout.tsx` (font imports)        |

## Swapping in real photography

Every image on the site is a temporary Unsplash placeholder referenced from
**`lib/images.ts`** only — nothing is inlined in JSX.

1. Drop the real photo in `/public` (or a CDN) and replace that entry's `src`.
2. Keep the `alt` text — it already describes the real dish.
3. When no Unsplash URLs remain, delete the `images.remotePatterns` entry in
   `next.config.ts`.

## Structure

```
app/            layout (fonts, metadata), page (section order), globals.css (theme)
lib/            config.ts (URLs/business facts), menu.ts (menu data), images.ts (image manifest)
components/     Header, Hero, TrustBar, MenuHighlights, MenuSection,
                OrderOptions, About, DeliveryInfo, Footer, MobileOrderBar,
                OrderCTAs (shared buttons), SectionHeading, Icons
```
