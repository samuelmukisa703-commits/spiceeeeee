import { createContext, useContext, useMemo, useState, ReactNode } from "react";
import type { Product } from "../types";

interface CartLine {
  product: Product;
  size: string;
  qty: number;
}

interface CartContextValue {
  lines: CartLine[];
  addLine: (product: Product, size: string) => void;
  removeLine: (productId: string, size: string) => void;
  total: number;
  itemCount: number;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);

  function addLine(product: Product, size: string) {
    setLines((prev) => {
      const existing = prev.find(
        (l) => l.product.id === product.id && l.size === size
      );
      if (existing) {
        return prev.map((l) =>
          l === existing ? { ...l, qty: l.qty + 1 } : l
        );
      }
      return [...prev, { product, size, qty: 1 }];
    });
  }

  function removeLine(productId: string, size: string) {
    setLines((prev) =>
      prev.filter((l) => !(l.product.id === productId && l.size === size))
    );
  }

  const total = useMemo(
    () => lines.reduce((sum, l) => sum + l.product.price * l.qty, 0),
    [lines]
  );
  const itemCount = useMemo(
    () => lines.reduce((sum, l) => sum + l.qty, 0),
    [lines]
  );

  return (
    <CartContext.Provider
      value={{ lines, addLine, removeLine, total, itemCount }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}
