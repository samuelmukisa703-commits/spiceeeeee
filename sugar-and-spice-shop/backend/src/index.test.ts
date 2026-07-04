import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "./index";

describe("health check", () => {
  it("returns ok status", async () => {
    const res = await request(app).get("/health");
    expect(res.status).toBe(200);
    expect(res.body.status).toBe("ok");
  });
});

describe("products API", () => {
  it("lists all products", async () => {
    const res = await request(app).get("/api/products");
    expect(res.status).toBe(200);
    expect(res.body.count).toBeGreaterThan(0);
  });

  it("filters by category", async () => {
    const res = await request(app).get("/api/products?category=spice");
    expect(res.status).toBe(200);
    res.body.products.forEach((p: { category: string }) => {
      expect(p.category).toBe("spice");
    });
  });

  it("404s for unknown product", async () => {
    const res = await request(app).get("/api/products/does-not-exist");
    expect(res.status).toBe(404);
  });
});
