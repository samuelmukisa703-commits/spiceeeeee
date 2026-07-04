import { Router, Request, Response } from "express";
import { z } from "zod";
import { generateProductDescription, styleAssistant } from "../services/aiService";

const router = Router();

const descriptionSchema = z.object({
  name: z.string().min(1),
  fabric: z.string().min(1),
  fit: z.string().min(1),
  vibe: z.string().min(1),
});

// POST /api/ai/describe — staff tool: auto-generate marketing copy for a new dress
router.post("/describe", async (req: Request, res: Response) => {
  const parsed = descriptionSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.flatten() });
  }
  try {
    const description = await generateProductDescription(parsed.data);
    res.json({ description });
  } catch (err) {
    console.error("AI description generation failed:", err);
    res.status(502).json({ error: "AI service unavailable, try again shortly." });
  }
});

const styleSchema = z.object({
  productName: z.string().min(1),
  occasion: z.string().min(1),
});

// POST /api/ai/style — customer-facing "Ask a stylist" feature
router.post("/style", async (req: Request, res: Response) => {
  const parsed = styleSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.flatten() });
  }
  try {
    const tips = await styleAssistant(parsed.data);
    res.json({ tips });
  } catch (err) {
    console.error("AI style assistant failed:", err);
    res.status(502).json({ error: "AI service unavailable, try again shortly." });
  }
});

export default router;
