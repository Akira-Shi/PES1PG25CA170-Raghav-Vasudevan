export type Product = {
  id: string;
  name: string;
  description: string;
  price: number; // in INR
  image: string;
};

// Synthetic sample data
export const products: Product[] = [
  { id: "1", name: "Classic Wrist Watch", description: "Minimal analog watch with a leather strap and water resistance up to 30m.", price: 2499, image: "/images/p1.svg" },
  { id: "2", name: "Wireless Headphones", description: "Over-ear Bluetooth headphones with 30-hour battery life and a built-in mic.", price: 3999, image: "/images/p2.svg" },
  { id: "3", name: "Running Shoes", description: "Lightweight breathable running shoes with cushioned sole for daily training.", price: 2999, image: "/images/p3.svg" },
  { id: "4", name: "Travel Backpack", description: "25L backpack with laptop sleeve, USB charging port and rain cover.", price: 1799, image: "/images/p4.svg" },
  { id: "5", name: "Ceramic Coffee Mug", description: "350ml handmade ceramic mug, microwave and dishwasher safe.", price: 399, image: "/images/p5.svg" },
  { id: "6", name: "LED Desk Lamp", description: "Adjustable desk lamp with three colour temperatures and touch dimmer.", price: 1299, image: "/images/p6.svg" },
  { id: "7", name: "Hardcover Notebook", description: "A5 dotted notebook, 200 pages of thick acid-free paper.", price: 299, image: "/images/p7.svg" },
  { id: "8", name: "Mechanical Keyboard", description: "Compact 75% mechanical keyboard with tactile switches and backlight.", price: 4499, image: "/images/p8.svg" },
];

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function formatPrice(n: number): string {
  return "₹" + n.toLocaleString("en-IN");
}
