import { useCart } from "../context/CartContext";

export function Header() {
  const { itemCount } = useCart();

  return (
    <header
      style={{
        borderBottom: "1px solid var(--line)",
        background: "var(--cream)",
        position: "sticky",
        top: 0,
        zIndex: 10,
      }}
    >
      <div
        className="container"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "18px 24px",
        }}
      >
        <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
          <span
            style={{
              fontFamily: "var(--display-font)",
              fontWeight: 700,
              fontSize: 22,
              color: "var(--spice-700)",
            }}
          >
            Sugar
          </span>
          <span style={{ color: "var(--ink)", opacity: 0.4, fontSize: 18 }}>
            &amp;
          </span>
          <span
            style={{
              fontFamily: "var(--display-font)",
              fontStyle: "italic",
              fontWeight: 600,
              fontSize: 22,
              color: "var(--spice-600)",
            }}
          >
            Spice
          </span>
          <span
            style={{
              fontFamily: "var(--body-font)",
              fontSize: 12,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              marginLeft: 8,
              opacity: 0.6,
            }}
          >
            Shop
          </span>
        </div>

        <button
          aria-label={`Cart, ${itemCount} item${itemCount === 1 ? "" : "s"}`}
          style={{
            background: "var(--spice-700)",
            color: "var(--sugar-50)",
            border: "none",
            borderRadius: "var(--radius-sm)",
            padding: "8px 14px",
            fontSize: 14,
            fontWeight: 600,
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          Bag
          <span
            style={{
              background: "var(--sugar-50)",
              color: "var(--spice-700)",
              borderRadius: 999,
              minWidth: 20,
              height: 20,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 12,
              padding: "0 5px",
            }}
          >
            {itemCount}
          </span>
        </button>
      </div>
    </header>
  );
}
