import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const MODEL = "claude-sonnet-4-5"; // pin/update as needed

/**
 * Generates a polished product description from a short set of raw attributes.
 * Used by the admin panel so staff can type a few keywords instead of writing
 * full marketing copy for every new dress that comes into stock.
 */
export async function generateProductDescription(input: {
  name: string;
  fabric: string;
  fit: string;
  vibe: string; // e.g. "sweet, everyday" or "bold, night-out"
}): Promise<string> {
  const message = await client.messages.create({
    model: MODEL,
    max_tokens: 200,
    messages: [
      {
        role: "user",
        content: `Write one short, warm product description (max 35 words) for a women's dress
sold on "Sugar & Spice Shop". Name: ${input.name}. Fabric: ${input.fabric}.
Fit: ${input.fit}. Vibe: ${input.vibe}.
Return only the description text, no preamble, no quotes.`,
      },
    ],
  });

  const block = message.content.find((c) => c.type === "text");
  return block && block.type === "text" ? block.text.trim() : "";
}

/**
 * Lightweight styling assistant: given a product and an occasion, suggests
 * how to style it. This powers a chat-style "Ask a stylist" widget in the app.
 */
export async function styleAssistant(input: {
  productName: string;
  occasion: string;
}): Promise<string> {
  const message = await client.messages.create({
    model: MODEL,
    max_tokens: 250,
    messages: [
      {
        role: "user",
        content: `A customer is shopping at "Sugar & Spice Shop" for the "${input.productName}" dress
and wants styling advice for: ${input.occasion}.
Give 2-3 concise, practical styling tips (shoes, layers, accessories). Friendly tone, no fluff.`,
      },
    ],
  });

  const block = message.content.find((c) => c.type === "text");
  return block && block.type === "text" ? block.text.trim() : "";
}
