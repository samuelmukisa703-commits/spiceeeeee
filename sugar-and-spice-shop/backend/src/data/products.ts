export interface Product {
  id: string;
  name: string;
  category: "sugar" | "spice"; // sugar = sweet/pastel line, spice = bold/statement line
  price: number;
  sizes: string[];
  colors: string[];
  description: string;
  image: string;
  stock: number;
}

export const products: Product[] = [
  {
    id: "ss-001",
    name: "Peony Wrap Midi",
    category: "sugar",
    price: 68,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Blush", "Cream"],
    description:
      "A soft wrap midi in breathable cotton-linen, cut for movement with a flattering tie waist.",
    image: "/assets/peony-wrap-midi.jpg",
    stock: 24,
  },
  {
    id: "ss-002",
    name: "Paprika Slip Dress",
    category: "spice",
    price: 74,
    sizes: ["XS", "S", "M", "L"],
    colors: ["Paprika", "Black"],
    description:
      "Bias-cut satin slip with a low back — the going-out dress that needs zero accessories.",
    image: "/assets/paprika-slip-dress.jpg",
    stock: 15,
  },
  {
    id: "ss-003",
    name: "Clove Puff-Sleeve Dress",
    category: "spice",
    price: 82,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Clove", "Charcoal"],
    description:
      "Structured puff sleeves meet a nipped waist — bold shoulders, easy to wear all day.",
    image: "/assets/clove-puff-sleeve.jpg",
    stock: 18,
  },
  {
    id: "ss-004",
    name: "Vanilla Sundress",
    category: "sugar",
    price: 56,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Vanilla", "Sky"],
    description:
      "Lightweight cotton sundress with adjustable straps, made for market mornings and porch evenings.",
    image: "/assets/vanilla-sundress.jpg",
    stock: 30,
  },
];
