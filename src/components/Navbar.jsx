import { useEffect, useState } from "react";

const NAV = [
  { id: "story", label: "الحكاية" },
  { id: "menu", label: "المنيو" },
  { id: "why", label: "ليه دُخان" },
  { id: "booking", label: "الحجز" },
  { id: "footer", label: "تواصل" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const fg = scrolled ? "var(--cream)" : "var(--ink)";

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        backdropFilter: scrolled ? "blur(10px)" : "none",
        background: scrolled ? "rgba(36,31,27,0.92)" : "transparent",
        transition: "background .35s ease",
      }}
    >
      <div
        style={{
          maxWidth: 1180,
          margin: "0 auto",
          padding: "16px 20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <button
          onClick={() => scrollTo("hero")}
          className="display"
          style={{ fontSize: 26, color: fg, background: "none", border: "none", cursor: "pointer" }}
        >
          دُخان
        </button>

        <nav style={{ display: "none", gap: 28 }} className="desktop-nav">
          {NAV.map((n) => (
            <button
              key={n.id}
              onClick={() => scrollTo(n.id)}
              className="nav-link"
              style={{ background: "none", border: "none", cursor: "pointer", fontSize: 15, fontWeight: 500, color: fg }}
            >
              {n.label}
            </button>
          ))}
        </nav>

        <button
          onClick={() => scrollTo("booking")}
          className="desktop-cta"
          style={{
            display: "none",
            padding: "10px 22px",
            borderRadius: 999,
            border: `1px solid ${scrolled ? "var(--brass)" : "var(--ink)"}`,
            background: "transparent",
            color: scrolled ? "var(--brass)" : "var(--ink)",
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          احجز طاولة
        </button>

        <button
          onClick={() => setMenuOpen((v) => !v)}
          className="mobile-toggle"
          style={{ background: "none", border: "none", cursor: "pointer", color: fg, fontSize: 26 }}
          aria-label="القائمة"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {menuOpen && (
        <div style={{ background: "var(--ink)", padding: "10px 20px 22px", display: "flex", flexDirection: "column", gap: 14 }}>
          {NAV.map((n) => (
            <button
              key={n.id}
              onClick={() => scrollTo(n.id)}
              style={{ background: "none", border: "none", color: "var(--cream)", fontSize: 17, textAlign: "right", cursor: "pointer", padding: "6px 0" }}
            >
              {n.label}
            </button>
          ))}
          <button
            onClick={() => scrollTo("booking")}
            style={{ marginTop: 6, padding: "12px 20px", borderRadius: 999, border: "1px solid var(--brass)", background: "transparent", color: "var(--brass)", fontWeight: 700 }}
          >
            احجز طاولة
          </button>
        </div>
      )}
    </header>
  );
}
