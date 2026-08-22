import SmokeSVG from "./SmokeSVG.jsx";

export default function Hero() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="hero"
      style={{
        position: "relative",
        minHeight: "88vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(180deg, var(--ink) 0%, #2E2620 60%, var(--ink) 100%)",
        color: "var(--cream)",
        textAlign: "center",
        padding: "120px 20px 80px",
      }}
    >
      <SmokeSVG />
      <div style={{ position: "relative", zIndex: 2, maxWidth: 720 }}>
        <p style={{ letterSpacing: 4, color: "var(--brass)", fontSize: 14, marginBottom: 18, fontWeight: 700 }}>
          مشاوي على الفحم منذ ٢٠٠٩
        </p>
        <h1 className="display" style={{ fontSize: "clamp(48px, 9vw, 96px)", lineHeight: 1.05, margin: 0 }}>
          دُخان
        </h1>
        <div className="underline-flame" style={{ marginInline: "auto" }} />
        <p style={{ fontSize: "clamp(17px, 2.4vw, 22px)", color: "var(--smoke)", lineHeight: 1.9, marginBottom: 40 }}>
          نار حقيقية، فحم طبيعي، ولحمة بتتحكي. كل طبق في دُخان بيتعمل قدامك على نار هادية، زي ما
          اتربّينا نطبخ من زمان.
        </p>
        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <button
            onClick={() => scrollTo("booking")}
            className="ember-btn"
            style={{ padding: "16px 34px", borderRadius: 999, border: "none", background: "var(--sumac)", color: "var(--cream)", fontSize: 16, fontWeight: 700, cursor: "pointer" }}
          >
            احجز طاولتك
          </button>
          <button
            onClick={() => scrollTo("menu")}
            style={{ padding: "16px 34px", borderRadius: 999, border: "1px solid var(--brass)", background: "transparent", color: "var(--brass)", fontSize: 16, fontWeight: 700, cursor: "pointer" }}
          >
            شوف المنيو
          </button>
        </div>
      </div>
    </section>
  );
}
