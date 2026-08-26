/**
 * Central image manifest — the ONLY place images are referenced.
 *
 * Every photo below is a real A La Parrilla Kitchen product shot, taken from
 * the kitchen's own Deliveroo listing and stored locally in /public/menu.
 * To swap one, drop the new file into /public/menu, point `src` at it and
 * update `alt` to describe what the new photo actually shows.
 */

export type SiteImage = {
  src: string;
  alt: string;
};

export const IMAGES = {
  /** Full-bleed hero — the four-person BBQ platter, our biggest spread. */
  hero: {
    src: "/menu/hero.jpg",
    alt: "A BBQ smokehouse platter loaded with sliced brisket, ribs, pork belly, smoked sausage, fries, coleslaw and house sauces",
  },

  brisket: {
    src: "/menu/brisket.jpg",
    alt: "Slow-Smoked Brisket sliced thick in a takeaway box with fries, coleslaw and two house sauces",
  },

  ribs: {
    src: "/menu/ribs.jpg",
    alt: "Half rack of glazed smoked pork ribs served with fries, coleslaw and house sauces",
  },

  porkBelly: {
    src: "/menu/pork-belly.jpg",
    alt: "Crispy Pork Belly with crackled skin, boxed up with fries, coleslaw and house sauces",
  },

  specialBurger: {
    src: "/menu/special-burger.jpg",
    alt: "The A La Parrilla Special Burger, stacked with smoked meat, melted cheese and sauce",
  },

  birriaTacos: {
    src: "/menu/birria-tacos.jpg",
    alt: "Three birria tacos topped with pickled red onion and coriander, with a pot of consommé",
  },

  loadedFries: {
    src: "/menu/loaded-fries.jpg",
    alt: "Brisket Loaded Fries — fries buried under chopped smoked brisket and house sauce",
  },

  empanadas: {
    src: "/menu/empanadas.jpg",
    alt: "Golden Colombian beef empanadas served with house dipping sauce",
  },

  sharePlatter: {
    src: "/menu/share-platter.jpg",
    alt: "The Smokehouse Share platter for one to two, piled with fire-cooked meats, fries, coleslaw and sauces",
  },

  /** About section — smoked pork shoulder (bondiola), the dish behind the story. */
  story: {
    src: "/menu/pork-shoulder.jpg",
    alt: "Smoked pork shoulder, bondiola style, sliced over fries with coleslaw and house sauces",
  },
} satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof IMAGES;
