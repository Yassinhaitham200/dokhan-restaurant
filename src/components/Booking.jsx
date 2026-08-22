import { useState } from "react";
import Reveal from "./Reveal.jsx";

const inputStyle = {
  padding: "14px 16px",
  borderRadius: 10,
  border: "1px solid #4a4238",
  background: "rgba(255,255,255,.05)",
  color: "var(--cream)",
  fontSize: 15,
};

export default function Booking() {
  const [formSent, setFormSent] = useState(false);

  return (
    <section id="booking" className="section" style={{ background: "var(--ink)", color: "var(--cream)" }}>
      <div style={{ maxWidth: 620, margin: "0 auto", textAlign: "center" }}>
        <Reveal>
          <p className="eyebrow" style={{ color: "var(--brass)" }}>الحجز</p>
          <h2 className="display section-title">احجز طاولتك دلوقتي</h2>
        </Reveal>

        {formSent ? (
          <Reveal>
            <div style={{ padding: 34, borderRadius: 18, background: "rgba(201,161,90,.12)", border: "1px solid var(--brass)" }}>
              <p style={{ fontSize: 18, margin: 0 }}>تم استلام طلب حجزك 🎉 هنتواصل معاك للتأكيد.</p>
            </div>
          </Reveal>
        ) : (
          <Reveal delay={100}>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setFormSent(true);
              }}
              style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, textAlign: "right" }}
              className="booking-form"
            >
              <input required placeholder="الاسم" style={inputStyle} />
              <input required placeholder="رقم الموبايل" style={inputStyle} />
              <input required type="date" style={inputStyle} />
              <input required type="number" min="1" placeholder="عدد الأفراد" style={inputStyle} />
              <button
                type="submit"
                className="ember-btn"
                style={{
                  gridColumn: "1 / -1",
                  padding: "16px 20px",
                  borderRadius: 12,
                  border: "none",
                  background: "var(--sumac)",
                  color: "var(--cream)",
                  fontWeight: 700,
                  fontSize: 16,
                  cursor: "pointer",
                  marginTop: 6,
                }}
              >
                تأكيد الحجز
              </button>
            </form>
          </Reveal>
        )}
      </div>
    </section>
  );
}
