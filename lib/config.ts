/**
 * Central site configuration for A La Parrilla Kitchen.
 *
 * Everything that changes as the business grows lives in this one file:
 * ordering URLs, contact details, address. Update a value here and it
 * updates everywhere on the page.
 */

/**
 * The two live ordering channels. Both are listed everywhere the site asks
 * for an order — Deliveroo first, as its menu is the one the site mirrors.
 */
export const ORDER_PLATFORMS = [
  {
    id: "deliveroo",
    name: "Deliveroo",
    url: "https://deliveroo.co.uk/menu/birmingham/vauxhall-duddeston/a-la-parrilla-kitchen-260-windsor-street",
    blurb: "Live rider tracking from the kitchen to your door.",
  },
  {
    id: "uber-eats",
    name: "Uber Eats",
    url: "https://www.ubereats.com/gb/store/a-la-parrilla-kitchen/X6dneLGPQPG7qUMVzKBaew",
    blurb: "Same fire, same flavour — straight through the app.",
  },
] as const;

/**
 * Kitchen opening hours, as listed on Deliveroo and Uber Eats (both agree on
 * an 18:00 open). The kitchen trades late — the 03:00 close is the following
 * morning, which is why the schema.org spec below crosses midnight.
 */
export const OPENING_HOURS = {
  /** Rows rendered on the page. */
  display: [
    { days: "Monday – Saturday", hours: "6:00pm – 3:00am" },
    { days: "Sunday", hours: "Closed" },
  ],

  /** One-line version for tight spaces (footer, hero strapline). */
  summary: "Mon–Sat, 6pm – 3am · Closed Sunday",

  /** Machine-readable equivalent for the Restaurant structured data. */
  spec: [
    {
      days: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "18:00",
      closes: "03:00",
    },
  ],
} as const;

export const BUSINESS = {
  name: "A La Parrilla Kitchen",
  tagline: "Smoked and Grilled",
  addressLine: "260 Windsor Street, Birmingham, B7 4DX",
  area: "Vauxhall & Duddeston, Birmingham",

  /** Google Maps search for the kitchen address (collection directions). */
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=260+Windsor+Street+Birmingham+B7+4DX",

  instagramUrl: "https://www.instagram.com/alaparrillakitchen",
  instagramHandle: "@alaparrillakitchen",

  tiktokUrl: "https://www.tiktok.com/@alaparrillakitche",
  tiktokHandle: "@alaparrillakitche",

  /** TODO: set the production domain before go-live (used for metadata/SEO). */
  siteUrl: "https://alaparrillakitchen.co.uk",

  /** TODO: add a public contact email when one exists — renders only if set. */
  contactEmail: null as string | null,

  /** TODO: add a public phone number when one exists — renders only if set. */
  phone: null as string | null,
} as const;
