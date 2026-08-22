import Reveal from "./Reveal.jsx";

const FEATURES = [
  ["🔥", "فحم طبيعي فقط", "من غير غاز أو نار كهربا — طعم الدُخان الحقيقي في كل قطمة."],
  ["🌿", "توابل بيتنا", "بنطحن كل خلطة بأنفسنا يوميًا، من غير أي مواد حافظة."],
  ["🥩", "لحمة طازة يوميًا", "بنستلم اللحمة كل صباح من مربّين موثوقين، مفيش تجميد."],
];

export default function WhyUs() {
  return (
    <section id="why" className="section section-inner">
      <Reveal>
        <p className="eyebrow" style={{ color: "var(--zaatar)", textAlign: "center" }}>ليه دُخان</p>
        <h2 className="display section-title" style={{ textAlign: "center" }}>
          تفاصيل بنهتم بيها
        </h2>
      </Reveal>
      <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 24 }} className="why-grid">
        {FEATURES.map(([icon, title, desc], i) => (
          <Reveal key={title} delay={i * 120}>
            <div style={{ textAlign: "center", padding: 30, borderRadius: 20, background: "var(--cream-2)" }}>
              <div style={{ fontSize: 40, marginBottom: 14 }}>{icon}</div>
              <h3 style={{ fontSize: 19, margin: "0 0 10px" }}>{title}</h3>
              <p style={{ color: "var(--text-muted)", fontSize: 14.5, lineHeight: 1.9, margin: 0 }}>{desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
