import type { ImageKey } from "./images";

/**
 * The real menu, modelled as data. Prices in GBP.
 * Edit here and every section of the page (highlights, full menu) updates.
 */

export type MenuItem = {
  name: string;
  price: number;
  /** Small print after the name, e.g. "330ml". */
  note?: string;
};

export type MenuCategory = {
  id: string;
  name: string;
  /** Shown under the category name, e.g. what dishes are served with. */
  note?: string;
  items: MenuItem[];
};

export const formatPrice = (price: number): string => `£${price.toFixed(2)}`;

export const MENU: MenuCategory[] = [
  {
    id: "meats",
    name: "Smokehouse Meats",
    note: "Served with fries, coleslaw & up to 2 house sauces",
    items: [
      { name: "Crispy Pork Belly", price: 17.5 },
      { name: "Slow-Smoked Brisket", price: 18.95 },
      { name: "Smoked Sausage", price: 12.95 },
      { name: "Smoked Pork Shoulder (Bondiola Style)", price: 16.95 },
      { name: "Pork Ribs (Half Rack)", price: 19.95 },
    ],
  },
  {
    id: "burgers",
    name: "Smokehouse Smash Burgers",
    note: "Served with fries",
    items: [
      { name: "Classic Smash Burger", price: 13.95 },
      { name: "Brisket Smash Burger", price: 16.95 },
      { name: "Pork Shoulder (Bondiola) Smash Burger", price: 15.5 },
      { name: "A La Parrilla Special Burger", price: 17.95 },
    ],
  },
  {
    id: "loaded-fries",
    name: "Smokehouse Loaded Fries",
    items: [
      { name: "A la Parrilla Loaded Fries (Mix)", price: 16.95 },
      { name: "Brisket Loaded Fries", price: 12.95 },
      { name: "Pork Belly Loaded Fries", price: 12.95 },
    ],
  },
  {
    id: "platters",
    name: "BBQ Platters",
    items: [
      { name: "Smokehouse Share (1–2 people)", price: 34.95 },
      { name: "Smokehouse Share (4 people)", price: 54.95 },
    ],
  },
  {
    id: "pasta",
    name: "Smokehouse Pasta Bowls",
    items: [
      { name: "Brisket Pasta Bowl", price: 13.95 },
      { name: "Pork Shoulder Pasta Bowl", price: 12.95 },
    ],
  },
  {
    id: "empanadas",
    name: "Colombian Empanadas",
    note: "2 pieces, served with house sauce",
    items: [
      { name: "Beef Empanadas", price: 9.25 },
      { name: "Chicken Empanadas", price: 9.25 },
      { name: "Cheese Empanadas", price: 9.25 },
      { name: "Vegetarian Empanadas", price: 9.25 },
    ],
  },
  {
    id: "tacos",
    name: "Mexican Tacos",
    items: [
      { name: "Birria Tacos (3)", price: 11.0 },
      { name: "Beef Tacos (3)", price: 10.6 },
      { name: "Pork Tacos (3)", price: 10.6 },
    ],
  },
  {
    id: "sides",
    name: "Sides",
    items: [
      { name: "Fries", price: 3.95 },
      { name: "Coleslaw", price: 3.5 },
    ],
  },
  {
    id: "sauces",
    name: "House Sauces",
    items: [
      { name: "Chimichurri", price: 1.8 },
      { name: "Garlic House Sauce", price: 1.0 },
      { name: "Fire Roasted Pepper Sauce", price: 1.9 },
      { name: "Parrilla Pink Sauce", price: 1.5 },
      { name: "Fresh Guacamole", price: 2.5 },
      { name: "Signature Burger Sauce", price: 1.8 },
    ],
  },
  {
    id: "desserts",
    name: "Desserts",
    items: [
      { name: "Passion Fruit Delight", price: 6.95 },
      { name: "Chocolate Dream Pot", price: 6.95 },
    ],
  },
  {
    id: "drinks",
    name: "Soft Drinks",
    items: [
      { name: "Coca-Cola", note: "330ml", price: 2.5 },
      { name: "Coca-Cola Zero", note: "330ml", price: 2.5 },
      { name: "Fanta Orange", note: "330ml", price: 2.5 },
      { name: "Sprite", note: "330ml", price: 2.5 },
      { name: "Dr Pepper", note: "330ml", price: 2.5 },
      { name: "Still Water", note: "500ml", price: 2.0 },
      { name: "Sparkling Water", note: "500ml", price: 2.2 },
    ],
  },
];

/**
 * Looks a dish up in MENU so highlight cards can never drift out of sync
 * with the real menu (name or price typos throw at build time).
 */
function menuItem(categoryId: string, name: string): MenuItem {
  const item = MENU.find((c) => c.id === categoryId)?.items.find(
    (i) => i.name === name,
  );
  if (!item) throw new Error(`Menu item not found: ${categoryId} / ${name}`);
  return item;
}

export type Highlight = MenuItem & {
  blurb: string;
  image: ImageKey;
};

/** The crowd-pleasers featured on the homepage grid. */
export const HIGHLIGHTS: Highlight[] = [
  {
    ...menuItem("meats", "Slow-Smoked Brisket"),
    blurb: "Smoked low and slow until it barely holds together — with fries, slaw and house sauces.",
    image: "brisket",
  },
  {
    ...menuItem("meats", "Pork Ribs (Half Rack)"),
    blurb: "Sticky, smoky and glazed — ribs that pull clean off the bone.",
    image: "ribs",
  },
  {
    ...menuItem("meats", "Crispy Pork Belly"),
    blurb: "Shattering crackling on the outside, melt-in-the-middle smoke underneath.",
    image: "porkBelly",
  },
  {
    ...menuItem("burgers", "A La Parrilla Special Burger"),
    blurb: "Our fully loaded signature smash — the whole parrilla in a bun.",
    image: "specialBurger",
  },
  {
    ...menuItem("tacos", "Birria Tacos (3)"),
    blurb: "Slow-cooked beef birria in griddled tortillas, Latin street-food style.",
    image: "birriaTacos",
  },
  {
    ...menuItem("loaded-fries", "Brisket Loaded Fries"),
    blurb: "Crispy fries buried under chopped smoked brisket and house sauce.",
    image: "loadedFries",
  },
  {
    ...menuItem("empanadas", "Beef Empanadas"),
    blurb: "Golden Colombian pastries — crisp outside, spiced beef inside.",
    image: "empanadas",
  },
  {
    ...menuItem("platters", "Smokehouse Share (1–2 people)"),
    blurb: "The pick of the smoker piled onto one board. Built for two, claimed by one.",
    image: "sharePlatter",
  },
];
