export type Category = { slug: string; name: string };

export type Product = {
  slug: string;
  name: string;
  category: Category["slug"];
  description: string;
  image?: string; // /public path; the brand placeholder shows when missing
};

export const categories: Category[] = [
  { slug: "beverages", name: "Beverages" },
  { slug: "coating-ingredients", name: "Coating Ingredients" },
  { slug: "cookies-chocolate", name: "Cookies and Chocolate" },
  { slug: "dairy", name: "Dairy" },
  { slug: "dressing-seasoning", name: "Dressing and Seasoning" },
  { slug: "frozen-vegetables-fruits", name: "Frozen Vegetables and Fruits" },
  { slug: "nuts-seeds", name: "Nuts and Seeds" },
  { slug: "oils-fat", name: "Oils and Fat" },
  { slug: "poultry", name: "Poultry" },
  { slug: "spices", name: "Spices" },
  { slug: "spread-toppings", name: "Spread and Toppings" },
];

export const products: Product[] = [
  {
    slug: "butter",
    image: "/products/butter.jpg",
    name: "Butter",
    category: "dairy",
    description:
      "Rich, creamy butter suited for baking, cooking, sauces and everyday food preparation.",
  },
  {
    slug: "cooking-cream",
    image: "/products/cooking-cream.jpg",
    name: "Cooking Cream",
    category: "dairy",
    description:
      "Versatile cooking cream for preparing smooth sauces, soups, pasta dishes and creamy recipes.",
  },
  {
    slug: "cream-cheese",
    image: "/products/cream-cheese.jpg",
    name: "Cream Cheese",
    category: "dairy",
    description:
      "Smooth and creamy cheese ideal for cheesecakes, frostings, spreads, dips and bakery fillings.",
  },
  {
    slug: "long-life-milk",
    image: "/products/long-life-milk.jpg",
    name: "Long Life Milk",
    category: "dairy",
    description:
      "UHT-treated milk with an extended shelf life, convenient for everyday use and food service.",
  },
  {
    slug: "whipping-cream",
    image: "/products/whipping-cream.jpg",
    name: "Whipping Cream",
    category: "dairy",
    description:
      "Cream designed for whipping into light, fluffy textures for cakes, pastries, desserts and decorative toppings.",
  },

  {
    slug: "almond",
    image: "/products/almonds.jpg",
    name: "Almonds",
    category: "nuts-seeds",
    description:
      "Versatile whole almonds for confectionery, baking, desserts, snacks and a variety of culinary applications.",
  },
  {
    slug: "cashew",
    image: "/products/cashews.jpg",
    name: "Cashews",
    category: "nuts-seeds",
    description:
      "Rich, buttery cashews suited for snacking, confectionery, traditional dishes and commercial food preparation.",
  },
  {
    slug: "sunflower-seeds",
    image: "/products/sunflower-seeds.jpg",
    name: "Sunflower Seeds",
    category: "nuts-seeds",
    description:
      "Nutty sunflower seeds for bakery recipes, snack mixes, salads and food preparation.",
  },
  {
    slug: "pecans",
    image: "/products/pecan.jpg",
    name: "Pecans",
    category: "nuts-seeds",
    description:
      "Distinctively rich pecans for pastries, confectionery, desserts, baked goods and snack preparations.",
  },
  {
    slug: "pumpkin-seeds",
    image: "/products/pumpkin-seeds.jpg",
    name: "Pumpkin Seeds",
    category: "nuts-seeds",
    description:
      "Nutrient-rich pumpkin seeds suited for bakery products, granola, salads and assorted snack mixes.",
  },
  {
    slug: "walnuts",
    image: "/products/walnuts.jpg",
    name: "Walnuts",
    category: "nuts-seeds",
    description:
      "Distinctive, earthy walnuts for baking, confectionery, salads, desserts and everyday cooking.",
  },

  {
    slug: "black-pepper",
    image: "/products/blackpepper.jpg",
    name: "Black Pepper",
    category: "spices",
    description:
      "Aromatic black pepper that adds a bold, distinctive heat to marinades, sauces, seasonings and savoury dishes.",
  },
  {
    slug: "coriander",
    image: "/products/coriander.jpg",
    name: "Coriander",
    category: "spices",
    description:
      "Versatile coriander spice with a warm, citrusy aroma, commonly used in curries, spice blends and marinades.",
  },
  {
    slug: "cumin",
    image: "/products/cumin.jpg",
    name: "Cumin",
    category: "spices",
    description:
      "Fragrant cumin seeds with a warm, earthy flavour, widely used in seasoning, curries and traditional dishes.",
  },

  {
    slug: "french-fries",
    image: "/products/french-fries.jpg",
    name: "French Fries",
    category: "frozen-vegetables-fruits",
    description:
      "Convenient frozen potato fries, ready for frying or oven preparation as a side dish or snack.",
  },
  {
    slug: "strawberries",
    image: "/products/strawberry.jpg",
    name: "Strawberries",
    category: "frozen-vegetables-fruits",
    description:
      "Frozen strawberries for smoothies, fruit preparations, desserts, sauces and bakery applications.",
  },
  {
    slug: "raspberries",
    image: "/products/raspberry.jpg",
    name: "Raspberries",
    category: "frozen-vegetables-fruits",
    description:
      "Frozen raspberries with a naturally tangy flavour, ideal for desserts, smoothies, sauces and bakery fillings.",
  },
  {
    slug: "okra",
    image: "/products/okra.jpg",
    name: "Okra",
    category: "frozen-vegetables-fruits",
    description:
      "Convenient frozen okra, ready to use in curries, stews, stir-fries and traditional vegetable dishes.",
  },
  {
    slug: "mixed-vegetables",
    image: "/products/mix-veggies.jpg",
    name: "Mixed Vegetables",
    category: "frozen-vegetables-fruits",
    description:
      "A convenient assortment of frozen vegetables for soups, stir-fries, rice dishes and everyday meal preparation.",
  },

  {
    slug: "dark-chocolate-coins",
    image: "/products/dark-chocolate-coins.jpg",
    name: "Dark Chocolate Coins",
    category: "cookies-chocolate",
    description:
      "Convenient dark chocolate pieces for melting, baking, confectionery, dessert preparation and chocolate decorations.",
  },
  {
    slug: "white-chocolate-coins",
    image: "/products/white-chocolate-coins.jpg",
    name: "White Chocolate Coins",
    category: "cookies-chocolate",
    description:
      "Easy-to-melt white chocolate pieces for baking, dessert making, confectionery and decorative finishes.",
  },
  {
    slug: "cream-biscuits",
    image: "/products/cream-biscuits.jpg",
    name: "Cream Biscuits",
    category: "cookies-chocolate",
    description:
      "Classic sandwich biscuits with a smooth cream filling, suitable for retail, refreshments and everyday snacking.",
  },
  {
    slug: "digestive-biscuits",
    image: "/products/digestive-biscuits.jpg",
    name: "Digestive Biscuits",
    category: "cookies-chocolate",
    description:
      "Versatile biscuits for everyday snacking, tea-time service, dessert bases and bakery preparations.",
  },
  {
    slug: "ladyfinger-biscuits",
    image: "/products/ladyfinger-biscuits.jpg",
    name: "Ladyfinger Biscuits",
    category: "cookies-chocolate",
    description:
      "Light, sponge-style biscuits commonly used in tiramisu, layered desserts and confectionery.",
  },

  {
    slug: "sunflower-oil",
    image: "/products/sunflower-oil.jpg",
    name: "Sunflower Oil",
    category: "oils-fat",
    description:
      "Versatile cooking oil suitable for frying, sautéing, baking and general kitchen use.",
  },
  {
    slug: "soybean-oil",
    image: "/products/soybean-oil.jpg",
    name: "Soybean Oil",
    category: "oils-fat",
    description:
      "Multipurpose vegetable oil suited for commercial kitchens, deep frying, sautéing and food preparation.",
  },
  {
    slug: "olive-oil",
    image: "/products/olive-oil.jpg",
    name: "Olive Oil",
    category: "oils-fat",
    description:
      "Versatile olive oil for salad dressings, marinades, sautéing and a range of Mediterranean-inspired dishes.",
  },
  {
    slug: "ghee",
    image: "/products/ghee.jpg",
    name: "Ghee",
    category: "oils-fat",
    description:
      "Traditional clarified butter with a rich, distinctive aroma, ideal for cooking, frying, baking and traditional recipes.",
  },
  {
    slug: "corn-oil",
    image: "/products/corn-oil.jpg",
    name: "Corn Oil",
    category: "oils-fat",
    description:
      "Light-tasting vegetable oil suitable for frying, sautéing, baking and everyday food preparation.",
  },

  {
    slug: "eggs",
    image: "/products/eggs.jpg",
    name: "Eggs",
    category: "poultry",
    description:
      "Versatile chicken eggs for baking, breakfast preparations, cooking and commercial food service.",
  },
  {
    slug: "chicken-breast",
    image: "/products/chicken-breast.jpg",
    name: "Chicken Breast",
    category: "poultry",
    description:
      "Lean chicken breast suited for grilling, roasting, pan-frying, marinades and a variety of prepared dishes.",
  },
  {
    slug: "whole-chicken",
    image: "/products/whole-chicken.jpg",
    name: "Whole Chicken",
    category: "poultry",
    description:
      "Whole chicken suitable for roasting, grilling, traditional preparations and large-scale food service.",
  },

  {
    slug: "honey",
    image: "/products/honey.jpg",
    name: "Honey",
    category: "spread-toppings",
    description:
      "Naturally sweet honey for breakfast spreads, beverages, baking, desserts and culinary applications.",
  },
  {
    slug: "tahina",
    image: "/products/tahina.jpg",
    name: "Tahina",
    category: "spread-toppings",
    description:
      "Smooth sesame-based tahina, ideal for dips, dressings, sauces and traditional Middle Eastern dishes.",
  },
  {
    slug: "nutella",
    image: "/products/nutella.jpg",
    name: "Nutella",
    category: "spread-toppings",
    description:
      "Chocolate and hazelnut spread suited for breakfast, pastries, dessert fillings and sweet bakery creations",
  },

  {
    slug: "ketchup",
    image: "/products/ketchup.jpg",
    name: "Ketchup",
    category: "dressing-seasoning",
    description:
      "Classic tomato ketchup for dipping, sandwiches, burgers, fries and everyday food service.",
  },
  {
    slug: "mayonnaise",
    image: "/products/mayonnaise.jpg",
    name: "Mayonnaise",
    category: "dressing-seasoning",
    description:
      "Smooth and creamy mayonnaise for sandwiches, burgers, salads, dips and sauce preparations.",
  },
  {
    slug: "yellow-mustard",
    image: "/products/yellow-mustard.jpg",
    name: "Yellow Mustard",
    category: "dressing-seasoning",
    description:
      "Mild, tangy yellow mustard for sandwiches, burgers, dressings, marinades and dipping sauces.",
  },
  {
    slug: "bbq-sauce",
    image: "/products/bbq-sauce.jpg",
    name: "BBQ Sauce",
    category: "dressing-seasoning",
    description:
      "Rich, smoky-style barbecue sauce for glazing, marinating, dipping and complementing grilled dishes.",
  },

  {
    slug: "bread-crumbs",
    image: "/products/bread-crumbs.jpg",
    name: "Bread Crumbs",
    category: "coating-ingredients",
    description:
      "Versatile bread crumbs for coating meats, seafood and vegetables to achieve a crisp finish when cooked.",
  },
  {
    slug: "tempura-flour",
    image: "/products/tempura-flour.jpg",
    name: "Tempura Flour",
    category: "coating-ingredients",
    description:
      "Specialty flour blend for preparing light tempura batter and crisp coatings for vegetables, seafood and other ingredients.",
  },
  {
    slug: "brown-flour",
    image: "/products/brown-flour.jpg",
    name: "Brown Flour",
    category: "coating-ingredients",
    description:
      "Brown flour suited for breads, baked goods and recipes requiring a deeper, more wholesome flour profile.",
  },
  {
    slug: "all-purpose-flour",
    image: "/products/all-purpose-flour.jpg",
    name: "All-Purpose Flour",
    category: "coating-ingredients",
    description:
      "Everyday multipurpose flour for breads, pastries, cakes, sauces and a wide range of cooking applications.",
  },
  {
    slug: "pasta",
    image: "/products/pasta.jpg",
    name: "Pasta",
    category: "coating-ingredients",
    description:
      "Versatile pasta for preparing classic Italian dishes, baked meals, salads and a variety of food service recipes.",
  },

  {
    slug: "water",
    image: "/products/water.jpg",
    name: "Water",
    category: "beverages",
    description:
      "Bottled drinking water for everyday hydration, dining establishments, hospitality and food service.",
  },
  {
    slug: "soft-drinks",
    image: "/products/soft-drinks.jpg",
    name: "Soft Drinks",
    category: "beverages",
    description:
      "A selection of carbonated soft drinks for refreshments, dining establishments, hospitality and retail.",
  },
];

// shortcut: in-memory substring match (every word must appear), no typo tolerance.
// Fine up to a few thousand products; swap in Fuse.js for fuzzy matching, or a search service beyond that.
export function searchProducts(query: string, category?: string): Product[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return products.filter((p) => {
    if (category && p.category !== category) return false;
    const text =
      `${p.name} ${getCategory(p.category)?.name} ${p.description}`.toLowerCase();
    return words.every((w) => text.includes(w));
  });
}

export const getCategory = (slug: string) =>
  categories.find((c) => c.slug === slug);
export const getProduct = (slug: string) =>
  products.find((p) => p.slug === slug);
