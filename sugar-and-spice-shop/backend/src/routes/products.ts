import { Router, Request, Response } from "express";
import { products } from "../data/products";

const router = Router();

// GET /api/products — list all products, optional ?category=sugar|spice filter
router.get("/", (req: Request, res: Response) => {
  const { category } = req.query;
  if (category && category !== "sugar" && category !== "spice") {
    return res.status(400).json({ error: "category must be 'sugar' or 'spice'" });
  }
  const result = category
    ? products.filter((p) => p.category === category)
    : products;
  res.json({ count: result.length, products: result });
});

// GET /api/products/:id — single product
router.get("/:id", (req: Request, res: Response) => {
  const product = products.find((p) => p.id === req.params.id);
  if (!product) {
    return res.status(404).json({ error: `Product ${req.params.id} not found` });
  }
  res.json(product);
});

export default router;
