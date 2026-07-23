/**
 * Central image manifest — the ONLY place images are referenced.
 *
 * All photography below is temporary Unsplash placeholder imagery, chosen to
 * match each dish as closely as possible. Swapping in real product photos is
 * a one-file job:
 *
 *   1. Drop the real photo into /public (or a CDN) and replace `src` below.
 *   2. Keep the `alt` text — it already describes the real dish.
 *   3. If you stop using Unsplash entirely, remove the images.remotePatterns
 *      entry in next.config.ts.
 */

export type SiteImage = {
  src: string;
  alt: string;
};

export const IMAGES = {
  // TODO: replace with real product photo — full-bleed hero (signature smoked meats)
  hero: {
    src: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=2400&q=80",
    alt: "Slow-smoked meats with a deep, charred bark, fresh off the smoker",
  },

  // TODO: replace with real product photo — Slow-Smoked Brisket
  brisket: {
    src: "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=1200&q=80",
    alt: "Slow-Smoked Brisket, sliced thick on a wooden board",
  },

  // TODO: replace with real product photo — Pork Ribs (Half Rack)
  ribs: {
    src: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80",
    alt: "Half rack of smoked pork ribs with sticky glaze, sauce and sides",
  },

  // TODO: replace with real product photo — Crispy Pork Belly
  porkBelly: {
    src: "https://images.unsplash.com/photo-1529694157872-4e0c0f3b238b?auto=format&fit=crop&w=1200&q=80",
    alt: "Crispy Pork Belly being carved, juicy layers under a crackled crust",
  },

  // TODO: replace with real product photo — A La Parrilla Special Burger
  specialBurger: {
    src: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=1200&q=80",
    alt: "A La Parrilla Special Burger stacked with smoked meat and melted cheese",
  },

  // TODO: replace with real product photo — Birria Tacos
  birriaTacos: {
    src: "https://images.unsplash.com/photo-1613514785940-daed07799d9b?auto=format&fit=crop&w=1200&q=80",
    alt: "Three Birria Tacos topped with salsa, coriander and fresh lime",
  },

  // TODO: replace with real product photo — Brisket Loaded Fries
  loadedFries: {
    src: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=1200&q=80",
    alt: "Brisket Loaded Fries — crispy fries piled high with toppings",
  },

  // TODO: replace with real product photo — Beef Empanadas
  empanadas: {
    src: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1200&q=80",
    alt: "Golden Colombian Beef Empanadas served with house dipping sauces",
  },

  // TODO: replace with real product photo — Smokehouse Share platter
  sharePlatter: {
    src: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=80",
    alt: "Smokehouse Share platter piled with fire-cooked meats, sides and sauces",
  },

  // TODO: replace with real photo — the fire / smoker (About section)
  fire: {
    src: "https://images.unsplash.com/photo-1475738972911-5b44ce984c42?auto=format&fit=crop&w=1600&q=80",
    alt: "Real wood fire burning with embers rising into the dark",
  },
} satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof IMAGES;
