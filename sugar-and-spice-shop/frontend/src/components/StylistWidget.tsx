import { useState } from "react";
import { fetchStyleTips } from "../api";

export function StylistWidget({ productName }: { productName: string }) {
  const [occasion, setOccasion] = useState("");
  const [tips, setTips] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleAsk() {
    if (!occasion.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const result = await fetchStyleTips(productName, occasion);
      setTips(result);
    } catch {
      setError("Couldn't reach the stylist. Try again in a moment.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      style={{
        border: "1px dashed var(--line)",
        borderRadius: "var(--radius-md)",
        padding: 16,
        marginTop: 24,
      }}
    >
      <p style={{ fontWeight: 600, marginBottom: 8 }}>Ask a stylist</p>
      <div style={{ display: "flex", gap: 8 }}>
        <input
          value={occasion}
          onChange={(e) => setOccasion(e.target.value)}
          placeholder="e.g. brunch with friends, first date"
          style={{
            flex: 1,
            padding: "8px 10px",
            borderRadius: "var(--radius-sm)",
            border: "1px solid var(--line)",
          }}
        />
        <button
          onClick={handleAsk}
          disabled={loading}
          style={{
            background: "var(--spice-700)",
            color: "#fff",
            border: "none",
            borderRadius: "var(--radius-sm)",
            padding: "8px 16px",
          }}
        >
          {loading ? "Thinking…" : "Ask"}
        </button>
      </div>
      {error && <p style={{ color: "var(--spice-600)", fontSize: 13, marginTop: 8 }}>{error}</p>}
      {tips && <p style={{ fontSize: 14, marginTop: 12, whiteSpace: "pre-wrap" }}>{tips}</p>}
    </div>
  );
}
