// Sample catalogue data. Replace with the real product list.
export type Category = { slug: string; name: string };

export type Product = {
  slug: string;
  name: string;
  category: Category["slug"];
  description: string;
  origin: string;
  packSize: string;
  image?: string; // /public path; the brand placeholder shows when missing
};

export const categories: Category[] = [
  { slug: "grains-pulses", name: "Grains & Pulses" },
  { slug: "spices-herbs", name: "Spices & Herbs" },
  { slug: "canned-foods", name: "Canned Foods" },
  { slug: "oils-fats", name: "Cooking Oils" },
  { slug: "beverages", name: "Beverages" },
  { slug: "dates-dried-fruit", name: "Dates & Dried Fruit" },
];

export const products: Product[] = [
  { slug: "basmati-rice", image: "/products/basmati-rice.jpg", name: "Basmati Rice", category: "grains-pulses", description: "Long-grain aged basmati rice, ideal for catering and restaurant use.", origin: "India", packSize: "20 kg bag" },
  { slug: "red-lentils", image: "/products/red-lentils.jpg", name: "Red Lentils", category: "grains-pulses", description: "Split red lentils, cleaned and graded.", origin: "Turkey", packSize: "25 kg bag" },
  { slug: "ground-black-pepper", image: "/products/ground-black-pepper.jpg", name: "Ground Black Pepper", category: "spices-herbs", description: "Finely ground black pepper with a strong, clean aroma.", origin: "Vietnam", packSize: "10 kg bag" },
  { slug: "ground-cumin", image: "/products/ground-cumin.jpg", name: "Ground Cumin", category: "spices-herbs", description: "Warm, earthy ground cumin for everyday cooking.", origin: "India", packSize: "10 kg bag" },
  { slug: "chopped-tomatoes", image: "/products/chopped-tomatoes.jpg", name: "Chopped Tomatoes", category: "canned-foods", description: "Vine-ripened tomatoes, chopped and canned in juice.", origin: "Italy", packSize: "6 × 2.5 kg tins" },
  { slug: "chickpeas-canned", image: "/products/chickpeas-canned.jpg", name: "Canned Chickpeas", category: "canned-foods", description: "Ready-to-use cooked chickpeas in brine.", origin: "Spain", packSize: "12 × 800 g tins" },
  { slug: "sunflower-oil", image: "/products/sunflower-oil.jpg", name: "Sunflower Oil", category: "oils-fats", description: "Refined sunflower oil, light in flavour and suited to frying.", origin: "Ukraine", packSize: "4 × 5 L jugs" },
  { slug: "black-tea", image: "/products/black-tea.jpg", name: "Black Tea", category: "beverages", description: "Strong loose-leaf black tea for hospitality service.", origin: "Sri Lanka", packSize: "10 × 400 g packs" },
  { slug: "sukkari-dates", image: "/products/sukkari-dates.jpg", name: "Sukkari Dates", category: "dates-dried-fruit", description: "Soft, sweet Sukkari dates from Saudi farms.", origin: "Saudi Arabia", packSize: "5 kg box" },
];

// shortcut: in-memory substring match (every word must appear), no typo tolerance.
// Fine up to a few thousand products; swap in Fuse.js for fuzzy matching, or a search service beyond that.
export function searchProducts(query: string, category?: string): Product[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return products.filter((p) => {
    if (category && p.category !== category) return false;
    const text = `${p.name} ${getCategory(p.category)?.name} ${p.origin} ${p.description}`.toLowerCase();
    return words.every((w) => text.includes(w));
  });
}

export const getCategory =(slug: string) => categories.find((c) => c.slug === slug);
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
