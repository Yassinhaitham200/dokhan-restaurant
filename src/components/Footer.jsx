export default function Footer() {
  return (
    <footer id="footer" style={{ padding: "60px 20px 40px", background: "var(--ink-2)", color: "var(--smoke)" }}>
      <div style={{ maxWidth: 1080, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr", gap: 34 }} className="footer-grid">
        <div>
          <div className="display" style={{ fontSize: 26, color: "var(--cream)", marginBottom: 12 }}>دُخان</div>
          <p style={{ fontSize: 14, lineHeight: 1.9, maxWidth: 320 }}>
            مشاوي على الفحم، من قلب البلد. مفتوحين يوميًا من ١ ظهرًا لحد ١ بليل.
          </p>
        </div>
        <div>
          <h4 style={{ color: "var(--cream)", marginBottom: 14, fontSize: 15 }}>الفروع</h4>
          <p style={{ fontSize: 14, lineHeight: 2, margin: 0 }}>
            الإسكندرية — كورنيش الرمل
            <br />
            القاهرة — المعادي
            <br />
            الجيزة — الشيخ زايد
          </p>
        </div>
        <div>
          <h4 style={{ color: "var(--cream)", marginBottom: 14, fontSize: 15 }}>تواصل</h4>
          <p style={{ fontSize: 14, lineHeight: 2, margin: 0 }}>
            info@dokhan-eg.com
            <br />
            ٠١٠ ١٢٣٤ ٥٦٧٨
          </p>
        </div>
      </div>
      <div style={{ textAlign: "center", marginTop: 40, fontSize: 12.5, color: "#6b6155" }}>
        © ٢٠٢٦ دُخان — كل الحقوق محفوظة
      </div>
    </footer>
  );
}
