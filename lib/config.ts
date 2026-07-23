/**
 * Central site configuration for A La Parrilla Kitchen.
 *
 * Everything that changes as the business grows lives in this one file:
 * ordering URLs, contact details, address. Update a value here and it
 * updates everywhere on the page.
 */

export const ORDER_LINKS = {
  /**
   * Our own ordering platform — always the primary CTA (best value for the
   * customer, no marketplace commission baked into prices).
   * TODO: replace with the live direct-ordering URL when it launches.
   */
  ORDER_DIRECT_URL: "https://order.alaparrillakitchen.co.uk",

  /** Live Deliveroo store page. */
  DELIVEROO_URL:
    "https://deliveroo.co.uk/menu/birmingham/vauxhall-duddeston/a-la-parrilla-kitchen-260-windsor-street",

  /** TODO: replace with the real Uber Eats store URL once the listing is live. */
  UBER_EATS_URL: "https://www.ubereats.com/",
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
