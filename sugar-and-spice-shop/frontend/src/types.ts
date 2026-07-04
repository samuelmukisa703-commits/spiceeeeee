export interface Product {
  id: string;
  name: string;
  category: "sugar" | "spice";
  price: number;
  sizes: string[];
  colors: string[];
  description: string;
  image: string;
  stock: number;
}
