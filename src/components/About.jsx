import Reveal from "./Reveal.jsx";

const STATS = [
  ["١٥+", "سنة خبرة"],
  ["١٠٠٪", "فحم طبيعي"],
  ["٤٠", "طبق بالمنيو"],
  ["٣", "فروع"],
];

export default function About() {
  return (
    <section id="story" className="section section-inner">
      <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 50 }} className="story-grid">
        <Reveal>
          <p className="eyebrow" style={{ color: "var(--sumac)" }}>الحكاية</p>
          <h2 className="display section-title" style={{ marginBottom: 20 }}>
            بدأنا بفرن واحد وطاولتين
          </h2>
          <p style={{ lineHeight: 2, fontSize: 17, color: "var(--text-muted)" }}>
            دُخان بدأت عربية مشاوي صغيرة على ناصية الحي، قبل ما تبقى مطعم بيستقبل الناس كل يوم.
            اللي ما اتغيرش هو الفحم الطبيعي، والتوابل اللي بنطحنها بنفسنا، والاحترام لكل قطعة
            لحمة بتيجي المطبخ. مفيش اختصارات، ومفيش نار كهربا — دُخان حقيقي بس.
          </p>
        </Reveal>
        <Reveal delay={150}>
          <div
            style={{
              background: "var(--ink)",
              borderRadius: 24,
              padding: 40,
              color: "var(--cream)",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 28,
              textAlign: "center",
            }}
          >
            {STATS.map(([num, label]) => (
              <div key={label}>
                <div className="display" style={{ fontSize: 34, color: "var(--brass)" }}>{num}</div>
                <div style={{ fontSize: 13, color: "var(--smoke)", marginTop: 6 }}>{label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
