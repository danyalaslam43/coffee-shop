export const CATEGORIES = ["Coffee", "Cold Drinks", "Tea", "Bakery"] as const;
export type Category = (typeof CATEGORIES)[number];

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  category: Category;
  price: number;
  available: boolean;
};

// Change the currency here.
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
export const formatPrice = (price: number) => money.format(price);

/** Shown on the landing page before Supabase is connected. */
export const SAMPLE_MENU: MenuItem[] = (
  [
    ["Espresso", "A short, syrupy shot with notes of dark chocolate.", "Coffee", 3],
    ["Flat White", "Double ristretto under silky steamed milk.", "Coffee", 4.5],
    ["Cinnamon Latte", "House cinnamon syrup, espresso and oat milk.", "Coffee", 5],
    ["Cold Brew", "Steeped for 18 hours. Smooth and naturally sweet.", "Cold Drinks", 4.75],
    ["Masala Chai", "Black tea simmered with cardamom and ginger.", "Tea", 4],
    ["Butter Croissant", "Laminated by hand, baked every morning.", "Bakery", 3.75],
  ] as const
).map(([name, description, category, price], i) => ({
  id: `sample-${i}`,
  name,
  description,
  category,
  price,
  available: true,
}));
