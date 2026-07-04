import type { Product } from "./types";

// In production/Android builds, set VITE_API_URL to your deployed API
// (e.g. https://api.sugarandspiceshop.com). Falls back to localhost for dev.
const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:4000";

export async function fetchProducts(category?: "sugar" | "spice"): Promise<Product[]> {
  const url = new URL("/api/products", API_URL);
  if (category) url.searchParams.set("category", category);
  const res = await fetch(url.toString());
  if (!res.ok) throw new Error(`Failed to load products (${res.status})`);
  const data = await res.json();
  return data.products;
}

export async function fetchStyleTips(productName: string, occasion: string): Promise<string> {
  const res = await fetch(new URL("/api/ai/style", API_URL).toString(), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ productName, occasion }),
  });
  if (!res.ok) throw new Error("Stylist is unavailable right now.");
  const data = await res.json();
  return data.tips;
}
