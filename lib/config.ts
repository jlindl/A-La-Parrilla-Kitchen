/**
 * Central site configuration for A La Parrilla Kitchen.
 *
 * Everything that changes as the business grows lives in this one file:
 * ordering URLs, contact details, address. Update a value here and it
 * updates everywhere on the page.
 */

/** Live Deliveroo store page — the only ordering channel that is live today. */
const DELIVEROO_URL =
  "https://deliveroo.co.uk/menu/birmingham/vauxhall-duddeston/a-la-parrilla-kitchen-260-windsor-street";

export const ORDER_LINKS = {
  /**
   * Single ordering destination — every "order" CTA on the site points here.
   * Swap this value when direct ordering (or another platform) goes live.
   */
  ORDER_URL: DELIVEROO_URL,

  /** Name of the platform ORDER_URL points at, used in button/label copy. */
  ORDER_PLATFORM: "Deliveroo",

  DELIVEROO_URL,
} as const;

export const BUSINESS = {
  name: "A La Parrilla Kitchen",
  tagline: "Colombian & Latin American Smokehouse",
  addressLine: "260 Windsor Street, Birmingham, B7 4DX",
  area: "Vauxhall & Duddeston, Birmingham",

  /** Google Maps search for the kitchen address (collection directions). */
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=260+Windsor+Street+Birmingham+B7+4DX",

  instagramUrl: "https://www.instagram.com/alaparrillakitchen",
  instagramHandle: "@alaparrillakitchen",

  /** TODO: set the production domain before go-live (used for metadata/SEO). */
  siteUrl: "https://alaparrillakitchen.co.uk",

  /** TODO: add a public contact email when one exists — renders only if set. */
  contactEmail: null as string | null,

  /** TODO: add a public phone number when one exists — renders only if set. */
  phone: null as string | null,
} as const;
