import type { ImageKey } from "./images";

/**
 * The real menu, modelled as data. Prices in GBP.
 * Edit here and every section of the page (highlights, full menu) updates.
 *
 * Names, descriptions and prices mirror the kitchen's Deliveroo listing.
 * Uber Eats prices differ on some dishes, which is why the menu carries a
 * note telling visitors the app is the final word on price.
 */

export type MenuItem = {
  name: string;
  price: number;
  /** Small print after the name, e.g. "330ml". */
  note?: string;
  /** The dish description as it appears on the ordering apps. */
  description?: string;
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
      {
        name: "Crispy Pork Belly",
        price: 17.5,
        description:
          "Crispy smoked pork belly, golden and crunchy on the outside, tender and juicy inside, with a rich BBQ smoky flavour. Served with crispy fries, creamy coleslaw and your choice of up to 2 house sauces. A flavour-packed smokehouse favourite for pork and BBQ lovers.",
      },
      {
        name: "Slow-Smoked Brisket",
        price: 18.95,
        description:
          "Tender slow-smoked beef brisket, cooked low and slow for a rich, deep BBQ flavour and juicy, melt-in-your-mouth texture. Served with crispy fries, creamy coleslaw and your choice of up to 2 house sauces. A smokehouse classic for true BBQ and brisket lovers.",
      },
      {
        name: "Smoked Sausage",
        price: 12.95,
        description:
          "Juicy smoked sausage, grilled to perfection for a bold, smoky BBQ flavour and delicious chargrilled finish. Served with crispy fries, creamy coleslaw and your choice of up to 2 house sauces. A classic smokehouse favourite for grilled meat and BBQ lovers.",
      },
      {
        name: "Smoked Pork Shoulder (Bondiola Style)",
        price: 16.95,
        description:
          "Tender and juicy slow-smoked pork shoulder (bondiola), cooked low and slow for a rich, smoky BBQ flavour. Sliced and served with crispy fries, creamy coleslaw and your choice of up to 2 house sauces. A proper smokehouse favourite for BBQ pork lovers.",
      },
      {
        name: "Pork Ribs (Half Rack)",
        price: 19.95,
        description:
          "Tender slow-smoked pork ribs, cooked low and slow, then glazed with rich BBQ sauce for a smoky, juicy and flavour-packed finish. Served with crispy fries, creamy coleslaw and your choice of up to 2 house sauces. A classic smokehouse favourite for BBQ rib lovers.",
      },
    ],
  },
  {
    id: "burgers",
    name: "Smokehouse Smash Burgers",
    note: "Served with fries",
    items: [
      {
        name: "Classic Smash Burger",
        price: 14.95,
        description:
          "Two juicy smashed beef patties topped with melted American cheese, fresh lettuce, pickles and our house burger sauce, all stacked inside a toasted brioche bun. Served with crispy fries. A classic, juicy double cheeseburger packed with flavour.",
      },
      {
        name: "Brisket Smash Burger",
        price: 16.95,
        description:
          "Two juicy smashed beef patties topped with tender slow-smoked beef brisket, melted cheese, fresh lettuce and our house BBQ sauce, all stacked inside a toasted brioche bun. Served with crispy fries. The ultimate loaded BBQ burger for brisket and smash burger lovers.",
      },
      {
        name: "Pork Shoulder (Bondiola) Smash Burger",
        price: 15.5,
        description:
          "Two juicy smashed beef patties topped with tender slow-smoked pork shoulder (bondiola), melted cheese, fresh lettuce and our smoky house sauce, all stacked inside a toasted brioche bun. Served with crispy fries. A loaded BBQ smash burger packed with smoky pork flavour.",
      },
      {
        name: "A La Parrilla Special Burger",
        price: 17.95,
        description:
          "Our signature BBQ smash burger, loaded with a juicy smashed beef patty, tender slow-smoked brisket, grilled chorizo, melted cheese, fresh lettuce and our homemade A La Parrilla special sauce, all stacked inside a toasted brioche bun. A flavour-packed combination of smoky BBQ meats and grilled flavour.",
      },
    ],
  },
  {
    id: "loaded-fries",
    name: "Smokehouse Loaded Fries",
    items: [
      {
        name: "A la Parrilla Loaded Fries (Mix)",
        price: 18.95,
        description:
          "Golden crispy loaded fries piled high with tender slow-smoked beef brisket, smoked pork shoulder, crispy pork belly and smoked sausage, topped with melted cheese, fresh lettuce and our signature house sauces. The ultimate BBQ meat loaded fries, packed with bold, smoky Parrilla flavour.",
      },
      {
        name: "Brisket Loaded Fries",
        price: 12.95,
        description:
          "Golden crispy loaded fries topped with tender slow-smoked beef brisket, melted cheese, fresh lettuce and our signature house sauces. A bold, smoky and flavour-packed BBQ favourite, loaded with tender brisket in every bite.",
      },
      {
        name: "Pork Belly Loaded Fries",
        price: 12.95,
        description:
          "Golden crispy loaded fries topped with tender crispy smoked pork belly, melted cheese, fresh lettuce and our signature house sauces. Rich, smoky and packed with bold BBQ flavour in every bite.",
      },
    ],
  },
  {
    id: "platters",
    name: "BBQ Platters",
    items: [
      {
        name: "Smokehouse Share (1–2 people)",
        price: 34.95,
        description:
          "The ultimate BBQ smoked meat platter loaded with tender beef brisket, smoked pork shoulder (bondiola), BBQ pork ribs, sausage and crispy pork belly. Served with crispy fries, creamy coleslaw and 2 house BBQ sauces. A proper smokehouse feast, perfect for one hungry meat lover or sharing between two.",
      },
      {
        name: "Smokehouse Share (4 people)",
        price: 54.95,
        description:
          "A generous BBQ smokehouse sharing platter for four, loaded with tender slow-smoked beef brisket, smoked pork shoulder (bondiola), BBQ pork ribs, smoked sausages and crispy pork belly. Served with 2 large portions of crispy fries, 2 creamy coleslaws and 4 house sauces. The ultimate smoked meat feast for sharing with family or friends.",
      },
    ],
  },
  {
    id: "pasta",
    name: "Smokehouse Pasta Bowls",
    items: [
      {
        name: "Brisket Pasta Bowl",
        price: 13.95,
        description:
          "Creamy pasta loaded with tender slow-smoked beef brisket, coated in a rich, velvety sauce and finished with our signature house seasoning. A comforting, flavour-packed combination of creamy pasta and smoky BBQ brisket.",
      },
      {
        name: "Pork Shoulder Pasta Bowl",
        price: 12.95,
        description:
          "Pasta coated in our rich smoky house sauce, topped with tender slow-smoked pork shoulder (bondiola) and finished with fresh herbs. A hearty, flavour-packed combination of creamy pasta and smoky BBQ pork.",
      },
    ],
  },
  {
    id: "empanadas",
    name: "Colombian Empanadas",
    note: "2 pieces, served with house sauce",
    items: [
      {
        name: "Beef Empanadas",
        price: 9.25,
        description:
          "Two handmade Colombian empanadas filled with seasoned minced beef and potato, wrapped in a crispy cornmeal crust and freshly fried. Served with our house sauce.",
      },
      {
        name: "Chicken Empanadas",
        price: 9.25,
        description:
          "Two handmade Colombian empanadas filled with seasoned shredded chicken and potato, wrapped in a crispy cornmeal crust and freshly fried. Served with our house sauce.",
      },
      {
        name: "Cheese Empanadas",
        price: 9.25,
        description:
          "Two handmade Colombian empanadas filled with melted cheese, wrapped in a crispy cornmeal crust and freshly fried until golden. Served with our house sauce.",
      },
      {
        name: "Vegetarian Empanadas",
        price: 9.25,
        description:
          "Two handmade Colombian empanadas filled with seasoned potatoes and mixed vegetables, wrapped in a crispy cornmeal crust and freshly fried. Served with our house sauce.",
      },
    ],
  },
  {
    id: "tacos",
    name: "Mexican Tacos",
    items: [
      {
        name: "Birria Tacos (3)",
        price: 11.0,
        description:
          "Three beef birria tacos made with tender, slow-cooked beef and melted cheese in soft corn tortillas, topped with pickled red onions and fresh coriander. Served with a rich, flavour-packed birria consommé dipping broth on the side. Juicy, cheesy and perfect for dipping.",
      },
      {
        name: "Beef Tacos (3)",
        price: 10.6,
        description:
          "Three soft beef tacos filled with flavourful beef and served with our homemade fresh guacamole. Topped with pickled red onions and fresh herbs for a fresh, tangy finish. A delicious Mexican-inspired favourite packed with bold grilled flavour.",
      },
      {
        name: "Pork Tacos (3)",
        price: 10.6,
        description:
          "Three soft pork tacos filled with tender, flavourful pork and served with our homemade fresh guacamole. Topped with pickled red onions and fresh herbs for a fresh, tangy finish. A delicious Mexican-inspired taco packed with smoky BBQ flavour.",
      },
    ],
  },
  {
    id: "sides",
    name: "Sides",
    items: [
      {
        name: "Fries",
        price: 3.95,
        description:
          "Crispy golden fries, perfectly seasoned.",
      },
      {
        name: "Coleslaw",
        price: 3.5,
        description:
          "Shredded cabbage and carrots in a creamy dressing.",
      },
    ],
  },
  {
    id: "sauces",
    name: "House Sauces",
    items: [
      {
        name: "Chimichurri",
        price: 1.8,
        description:
          "Fresh herb chimichurri with garlic and olive oil. Bright and punchy.",
      },
      {
        name: "Garlic House Sauce",
        price: 1.0,
        description:
          "Creamy house garlic sauce, smooth and full of flavour.",
      },
      {
        name: "Fire Roasted Pepper Sauce",
        price: 1.9,
        description:
          "Smoky and mildly spicy sauce made with roasted peppers and house seasoning.",
      },
      {
        name: "Parrilla Pink Sauce",
        price: 1.5,
        description:
          "Our signature creamy pink sauce with a rich, tangy and slightly sweet flavour. A Colombian classic.",
      },
      {
        name: "Fresh Guacamole",
        price: 2.5,
        description:
          "Freshly prepared avocado guacamole, smooth and vibrant.",
      },
      {
        name: "Signature Burger Sauce",
        price: 1.8,
        description:
          "Creamy house burger sauce with a smoky, tangy finish. Perfect for fries or burgers.",
      },
    ],
  },
  {
    id: "desserts",
    name: "Desserts",
    items: [
      {
        name: "Passion Fruit Delight",
        price: 6.95,
        description:
          "Light sponge layered with smooth cream and finished with a vibrant passion fruit topping and crunchy seeds for a tropical twist.",
      },
      {
        name: "Chocolate Dream Pot",
        price: 6.95,
        description:
          "Layers of rich chocolate mousse and soft chocolate sponge, topped with delicate chocolate shavings for the perfect indulgent treat.",
      },
    ],
  },
  {
    id: "drinks",
    name: "Soft Drinks",
    items: [
      {
        name: "Coca-Cola",
        note: "330ml",
        price: 2.2,
      },
      {
        name: "Coca-Cola Zero",
        note: "330ml",
        price: 1.95,
      },
      {
        name: "Fanta Orange",
        note: "330ml",
        price: 1.95,
      },
      {
        name: "Sprite",
        note: "330ml",
        price: 1.95,
      },
      {
        name: "Dr Pepper",
        note: "330ml",
        price: 1.95,
      },
      {
        name: "Still Water",
        note: "500ml",
        price: 1.5,
      },
      {
        name: "Sparkling Water",
        note: "500ml",
        price: 2.2,
      },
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
