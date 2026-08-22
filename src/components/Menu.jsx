import { useState } from "react";
import Reveal from "./Reveal.jsx";
import { MENU } from "../data/menu.js";

export default function Menu() {
  const [activeCat, setActiveCat] = useState("المشاوي");

  return (
    <section id="menu" className="section" style={{ background: "var(--cream-2)" }}>
      <div className="section-inner">
        <Reveal>
          <p className="eyebrow" style={{ color: "var(--sumac)", textAlign: "center" }}>المنيو</p>
          <h2 className="display section-title" style={{ textAlign: "center" }}>
            أطباق بتتعمل على الفحم
          </h2>
        </Reveal>

        <div style={{ display: "flex", justifyContent: "center", gap: 10, marginBottom: 44, flexWrap: "wrap" }}>
          {Object.keys(MENU).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCat(cat)}
              className="tab-btn"
              style={{
                padding: "10px 24px",
                borderRadius: 999,
                border: `1px solid ${activeCat === cat ? "var(--sumac)" : "#d8cdb6"}`,
                background: activeCat === cat ? "var(--sumac)" : "transparent",
                color: activeCat === cat ? "var(--cream)" : "var(--ink)",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 20 }} className="menu-grid">
          {MENU[activeCat].map((dish, i) => (
            <Reveal key={dish.name} delay={i * 90}>
              <div
                className="card-dish"
                style={{
                  background: "var(--cream)",
                  border: "1px solid var(--border)",
                  borderRadius: 18,
                  padding: "26px 28px",
                  display: "flex",
                  justifyContent: "space-between",
                  gap: 18,
                  alignItems: "flex-start",
                }}
              >
                <div>
                  <h3 className="display" style={{ fontSize: 22, margin: "0 0 8px" }}>{dish.name}</h3>
                  <p style={{ margin: 0, color: "var(--text-muted)", fontSize: 14.5, lineHeight: 1.8 }}>{dish.desc}</p>
                </div>
                <div style={{ color: "var(--sumac)", fontWeight: 900, fontSize: 19, whiteSpace: "nowrap" }}>
                  {dish.price} <span style={{ fontSize: 12, fontWeight: 500 }}>ج.م</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
