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
    description: "Creamy butter for cooking, baking and table service.",
  },
  {
    slug: "cooking-cream",
    image: "/products/cooking-cream.jpg",
    name: "Cooking Cream",
    category: "dairy",
    description:
      "Heat-stable cream for sauces, soups and savoury dishes that will not split.",
  },
  {
    slug: "cream-cheese",
    image: "/products/cream-cheese.jpg",
    name: "Cream Cheese",
    category: "dairy",
    description:
      "Smooth, spreadable cream cheese for baking, dips and bakery fillings.",
  },
  {
    slug: "long-life-milk",
    image: "/products/long-life-milk.jpg",
    name: "Long Life Milk",
    category: "dairy",
    description: "UHT milk that keeps unopened without refrigeration.",
  },
  {
    slug: "whipping-cream",
    image: "/products/whipping-cream.jpg",
    name: "Whipping Cream",
    category: "dairy",
    description:
      "High-fat cream that whips to stable peaks for desserts, toppings and pastry.",
  },

  {
    slug: "almond",
    image: "/products/almonds.jpg",
    name: "Almonds",
    category: "nuts-seeds",
    description: "Whole almonds for snacking, baking and cooking.",
  },
  {
    slug: "cashew",
    image: "/products/cashews.jpg",
    name: "Cashews",
    category: "nuts-seeds",
    description: "Whole cashews for snacking, baking and cooking.",
  },
  {
    slug: "sunflower-seeds",
    image: "/products/sunflower-seeds.jpg",
    name: "Sunflower Seeds",
    category: "nuts-seeds",
    description: "Roasted sunflower seeds for snacking and baking.",
  },
  {
    slug: "pecans",
    image: "/products/pecan.jpg",
    name: "Pecans",
    category: "nuts-seeds",
    description: "Whole pecans for snacking, baking and cooking.",
  },
  {
    slug: "pumpkin-seeds",
    image: "/products/pumpkin-seeds.jpg",
    name: "Pumpkin Seeds",
    category: "nuts-seeds",
    description: "Roasted pumpkin seeds for snacking and baking.",
  },
  {
    slug: "walnuts",
    image: "/products/walnuts.jpg",
    name: "Walnuts",
    category: "nuts-seeds",
    description: "Whole walnuts for snacking, baking and cooking.",
  },

  {
    slug: "black-pepper",
    image: "/products/blackpepper.jpg",
    name: "Black Pepper",
    category: "spices",
    description: "Whole black pepper for seasoning and cooking.",
  },
  {
    slug: "coriander",
    image: "/products/coriander.jpg",
    name: "Coriander",
    category: "spices",
    description: "Fresh coriander for seasoning and cooking.",
  },
  {
    slug: "cumin",
    image: "/products/cumin.jpg",
    name: "Cumin",
    category: "spices",
    description: "Whole cumin seeds for seasoning and cooking.",
  },

  {
    slug: "french-fries",
    image: "/products/french-fries.jpg",
    name: "French Fries",
    category: "frozen-vegetables-fruits",
    description: "Frozen French fries for cooking and baking.",
  },
  {
    slug: "strawberries",
    image: "/products/strawberry.jpg",
    name: "Strawberries",
    category: "frozen-vegetables-fruits",
    description: "Frozen strawberries for smoothies and desserts.",
  },
  {
    slug: "raspberries",
    image: "/products/raspberry.jpg",
    name: "Raspberries",
    category: "frozen-vegetables-fruits",
    description: "Frozen raspberries for smoothies and desserts.",
  },
  {
    slug: "okra",
    image: "/products/okra.jpg",
    name: "Okra",
    category: "frozen-vegetables-fruits",
    description: "Frozen okra for cooking and baking.",
  },
  {
    slug: "mixed-vegetables",
    image: "/products/mix-veggies.jpg",
    name: "Mixed Vegetables",
    category: "frozen-vegetables-fruits",
    description: "Frozen mixed vegetables for cooking and baking.",
  },

  {
    slug: "dark-chocolate-coins",
    image: "/products/dark-chocolate-coins.jpg",
    name: "Dark Chocolate Coins",
    category: "cookies-chocolate",
    description: "Delicious dark chocolate coins for snacking and cooking.",
  },
  {
    slug: "white-chocolate-coins",
    image: "/products/white-chocolate-coins.jpg",
    name: "White Chocolate Coins",
    category: "cookies-chocolate",
    description: "Delicious white chocolate coins for snacking and cooking.",
  },
  {
    slug: "cream-biscuits",
    image: "/products/cream-biscuits.jpg",
    name: "Cream Biscuits",
    category: "cookies-chocolate",
    description: "Classic creamy biscuits for snacking and baking.",
  },
  {
    slug: "digestive-biscuits",
    image: "/products/digestive-biscuits.jpg",
    name: "Digestive Biscuits",
    category: "cookies-chocolate",
    description: "Classic digestive biscuits for snacking and baking.",
  },
  {
    slug: "ladyfinger-biscuits",
    image: "/products/ladyfinger-biscuits.jpg",
    name: "Ladyfinger Biscuits",
    category: "cookies-chocolate",
    description: "Delicious ladyfinger biscuits for snacking and baking.",
  },

  {
    slug: "sunflower-oil",
    image: "/products/sunflower-oil.jpg",
    name: "Sunflower Oil",
    category: "oils-fat",
    description: "High-quality sunflower oil for cooking and frying.",
  },
  {
    slug: "soybean-oil",
    image: "/products/soybean-oil.jpg",
    name: "Soybean Oil",
    category: "oils-fat",
    description: "Versatile soybean oil for cooking and frying.",
  },
  {
    slug: "olive-oil",
    image: "/products/olive-oil.jpg",
    name: "Olive Oil",
    category: "oils-fat",
    description: "Premium olive oil for cooking and salad dressings.",
  },
  {
    slug: "ghee",
    image: "/products/ghee.jpg",
    name: "Ghee",
    category: "oils-fat",
    description: "Traditional clarified butter(ghee) for cooking and baking.",
  },
  {
    slug: "corn-oil",
    image: "/products/corn-oil.jpg",
    name: "Corn Oil",
    category: "oils-fat",
    description: "Light and versatile corn oil for cooking and frying.",
  },

  {
    slug: "eggs",
    image: "/products/eggs.jpg",
    name: "Eggs",
    category: "poultry",
    description: "Fresh chicken eggs for cooking and baking.",
  },
  {
    slug: "chicken-breast",
    image: "/products/chicken-breast.jpg",
    name: "Chicken Breast",
    category: "poultry",
    description: "Tender and lean chicken breast for healthy cooking.",
  },
  {
    slug: "whole-chicken",
    image: "/products/whole-chicken.jpg",
    name: "Whole Chicken",
    category: "poultry",
    description: "Fresh whole chicken for roasting and other preparations.",
  },

  {
    slug: "honey",
    image: "/products/honey.jpg",
    name: "Honey",
    category: "spread-toppings",
    description: "Pure and natural honey for sweetening and cooking.",
  },
  {
    slug: "tahina",
    image: "/products/tahina.jpg",
    name: "Tahina",
    category: "spread-toppings",
    description: "Creamy tahina for spreading and cooking.",
  },
  {
    slug: "nutella",
    image: "/products/nutella.jpg",
    name: "Nutella",
    category: "spread-toppings",
    description: "Delicious chocolate-hazelnut spread for toast and baking.",
  },

  {
    slug: "ketchup",
    image: "/products/ketchup.jpg",
    name: "Ketchup",
    category: "dressing-seasoning",
    description: "Classic tomato ketchup for sandwiches and fries.",
  },
  {
    slug: "mayonnaise",
    image: "/products/mayonnaise.jpg",
    name: "Mayonnaise",
    category: "dressing-seasoning",
    description: "Creamy mayonnaise for sandwiches and salads.",
  },
  {
    slug: "yellow-mustard",
    image: "/products/yellow-mustard.jpg",
    name: "Yellow Mustard",
    category: "dressing-seasoning",
    description: "Classic yellow mustard for dipping and sandwiches.",
  },
  {
    slug: "bbq-sauce",
    image: "/products/bbq-sauce.jpg",
    name: "BBQ Sauce",
    category: "dressing-seasoning",
    description: "Delicious barbeque sauce for grilling and ribs.",
  },

  {
    slug: "bread-crumbs",
    image: "/products/bread-crumbs.jpg",
    name: "Bread Crumbs",
    category: "coating-ingredients",
    description: "Light and crispy bread crumbs for coating and frying.",
  },
  {
    slug: "tempura-flour",
    image: "/products/tempura-flour.jpg",
    name: "Tempura Flour",
    category: "coating-ingredients",
    description: "Specialty flour for making light and crispy tempura batter.",
  },
  {
    slug: "brown-flour",
    image: "/products/brown-flour.jpg",
    name: "Brown Flour",
    category: "coating-ingredients",
    description: "Nutritious brown flour for baking and cooking.",
  },
  {
    slug: "all-purpose-flour",
    image: "/products/all-purpose-flour.jpg",
    name: "All-Purpose Flour",
    category: "coating-ingredients",
    description:
      "Versatile flour for a wide range of baking and cooking applications.",
  },
  {
    slug: "pasta",
    image: "/products/pasta.jpg",
    name: "Pasta",
    category: "coating-ingredients",
    description: "Delicious pasta for a variety of dishes.",
  },

  {
    slug: "water",
    image: "/products/water.jpg",
    name: "Water",
    category: "beverages",
    description: "Refreshing bottled water.",
  },
  {
    slug: "soft-drinks",
    image: "/products/soft-drinks.jpg",
    name: "Soft Drinks",
    category: "beverages",
    description: "A variety of refreshing soft drinks.",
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
