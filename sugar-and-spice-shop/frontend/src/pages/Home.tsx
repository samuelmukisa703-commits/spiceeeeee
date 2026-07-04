import { useEffect, useState } from "react";
import { Hero } from "../components/Hero";
import { ProductCard } from "../components/ProductCard";
import { StylistWidget } from "../components/StylistWidget";
import { fetchProducts } from "../api";
import type { Product } from "../types";

export function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    fetchProducts()
      .then((p) => {
        setProducts(p);
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  }, []);

  return (
    <main>
      <Hero />
      <section className="container" style={{ padding: "48px 24px" }}>
        <h2
          style={{
            fontFamily: "var(--display-font)",
            fontSize: 24,
            marginBottom: 20,
          }}
        >
          New in
        </h2>

        {status === "loading" && <p>Loading dresses…</p>}
        {status === "error" && (
          <p>
            Couldn't load the catalog. Make sure the API is running and
            <code> VITE_API_URL</code> is set correctly.
          </p>
        )}

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
            gap: 20,
          }}
        >
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        {products[0] && <StylistWidget productName={products[0].name} />}
      </section>
    </main>
  );
}
