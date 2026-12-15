import Image from "next/image";

export default function Hero() {
  return (
    <section id="home" className="hero brand-dark">
      <div className="container hero-grid">
        <div>
          <h1
            style={{
              fontSize: "clamp(2.5rem, 5.4vw, 5.5rem)",
              fontWeight: 800,
              lineHeight: 1,
              letterSpacing: "-0.05em",
              maxWidth: "12em",
            }}
          >
            Websites and software for growing businesses.
          </h1>

          <div style={{ marginTop: "clamp(22px, 3vw, 38px)" }}>
            <p style={{
              fontSize: "clamp(15px, 1.4vw, 18px)",
              lineHeight: 1.65, color: "var(--muted)",
              letterSpacing: "-0.02em", marginBottom: 28,
              maxWidth: "38ch",
            }}>
              We help small businesses and startups get found online and run their operations with custom websites, apps, and AI automation.
            </p>
            <a href="#contact" style={primaryBtn}>Book a Strategy Call</a>
          </div>
        </div>

        <div className="hero-photo">
          <Image
            src="/Collaborative Office Meeting with Colleagues.png"
            alt="Three colleagues discussing work around a laptop in an office"
            width={1620}
            height={971}
            sizes="(max-width: 767px) 92vw, (max-width: 1400px) 45vw, 630px"
            loading="eager"
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  );
}

const primaryBtn: React.CSSProperties = {
  display: "inline-flex", alignItems: "center",
  padding: "14px 28px", borderRadius: 9999,
  fontSize: 15, fontWeight: 600, letterSpacing: "-0.02em",
  lineHeight: 1, whiteSpace: "nowrap", textDecoration: "none",
  cursor: "pointer",
  color: "var(--white)", background: "var(--royal-blue)",
};
