export function Hero() {
  return (
    <section
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        minHeight: 360,
      }}
    >
      <div
        style={{
          background: `linear-gradient(160deg, var(--sugar-50), var(--sugar-100))`,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "56px 48px",
        }}
      >
        <p
          style={{
            fontFamily: "var(--body-font)",
            fontSize: 12,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: "var(--spice-700)",
            marginBottom: 12,
          }}
        >
          The Sugar line
        </p>
        <h1
          style={{
            fontFamily: "var(--display-font)",
            fontWeight: 600,
            fontSize: "clamp(28px, 4vw, 44px)",
            lineHeight: 1.05,
            margin: 0,
            color: "var(--ink)",
          }}
        >
          Soft dresses
          <br />
          for everyday
        </h1>
      </div>

      <div
        style={{
          background: `linear-gradient(160deg, var(--spice-700), var(--spice-900))`,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "56px 48px",
        }}
      >
        <p
          style={{
            fontFamily: "var(--body-font)",
            fontSize: 12,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: "var(--sugar-300)",
            marginBottom: 12,
          }}
        >
          The Spice line
        </p>
        <h1
          style={{
            fontFamily: "var(--display-font)",
            fontStyle: "italic",
            fontWeight: 600,
            fontSize: "clamp(28px, 4vw, 44px)",
            lineHeight: 1.05,
            margin: 0,
            color: "var(--sugar-50)",
          }}
        >
          Bold dresses
          <br />
          for the night
        </h1>
      </div>
    </section>
  );
}
