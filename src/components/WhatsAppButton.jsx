export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/201012345678"
      target="_blank"
      rel="noreferrer"
      className="wa-float"
      style={{
        position: "fixed",
        bottom: 22,
        left: 22,
        zIndex: 60,
        width: 56,
        height: 56,
        borderRadius: "50%",
        background: "var(--zaatar)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 8px 22px rgba(0,0,0,.28)",
        textDecoration: "none",
      }}
      aria-label="تواصل واتساب"
    >
      <span style={{ fontSize: 26 }}>💬</span>
    </a>
  );
}
