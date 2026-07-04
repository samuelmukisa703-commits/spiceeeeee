import { useState } from "react";
import type { Product } from "../types";
import { useCart } from "../context/CartContext";

export function ProductCard({ product }: { product: Product }) {
  const [size, setSize] = useState(product.sizes[Math.floor(product.sizes.length / 2)]);
  const { addLine } = useCart();
  const accent = product.category === "spice" ? "var(--spice-600)" : "var(--spice-700)";

  return (
    <article
      style={{
        border: "1px solid var(--line)",
        borderRadius: "var(--radius-md)",
        overflow: "hidden",
        background: "#fff",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          aspectRatio: "4 / 5",
          background:
            product.category === "spice"
              ? "linear-gradient(160deg, var(--spice-700), var(--spice-900))"
              : "linear-gradient(160deg, var(--sugar-100), var(--sugar-300))",
        }}
        aria-hidden
      />
      <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
        <p
          style={{
            fontSize: 11,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: accent,
            margin: 0,
          }}
        >
          {product.category}
        </p>
        <h3
          style={{
            fontFamily: "var(--display-font)",
            fontSize: 18,
            margin: 0,
          }}
        >
          {product.name}
        </h3>
        <p style={{ fontSize: 13, color: "var(--ink)", opacity: 0.75, margin: 0, flex: 1 }}>
          {product.description}
        </p>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8 }}>
          <span style={{ fontWeight: 700 }}>${product.price}</span>
          <select
            aria-label={`Size for ${product.name}`}
            value={size}
            onChange={(e) => setSize(e.target.value)}
            style={{
              border: "1px solid var(--line)",
              borderRadius: "var(--radius-sm)",
              padding: "4px 8px",
              fontSize: 13,
              background: "transparent",
            }}
          >
            {product.sizes.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
        <button
          onClick={() => addLine(product, size)}
          style={{
            marginTop: 8,
            background: accent,
            color: "#fff",
            border: "none",
            borderRadius: "var(--radius-sm)",
            padding: "10px 0",
            fontWeight: 600,
            fontSize: 14,
          }}
        >
          Add to bag
        </button>
      </div>
    </article>
  );
}
