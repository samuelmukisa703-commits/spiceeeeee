import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import dotenv from "dotenv";
import productsRouter from "./routes/products";
import aiRouter from "./routes/ai";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan("tiny"));

app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "sugar-and-spice-backend" });
});

app.use("/api/products", productsRouter);
app.use("/api/ai", aiRouter);

app.use((_req, res) => {
  res.status(404).json({ error: "Not found" });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Sugar & Spice API listening on port ${PORT}`);
  });
}

export default app;
