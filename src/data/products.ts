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
  { slug: "dairy", name: "Dairy" },
  { slug: "beverages", name: "Beverages" },
  { slug: "poultry", name: "Poultry" },
  { slug: "dressing-seasoning", name: "Dressing and Seasoning" },
  { slug: "spread-toppings", name: "Spread and Toppings" },
  { slug: "oils-fat", name: "Oils and Fat" },
  { slug: "nuts-seeds", name: "Nuts and Seeds" },
  { slug: "spices", name: "Spices" },
  { slug: "cookies-chocolate", name: "Cookies and Chocolate" },
  { slug: "frozen-vegetables-fruits", name: "Frozen Vegetables and Fruits" },
  { slug: "coating-ingredients", name: "Coating Ingredients" },
];

export const products: Product[] = [];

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
