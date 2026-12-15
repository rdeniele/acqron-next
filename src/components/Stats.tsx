import Image from "next/image";

const stats = [
  {
    num: "8wks",
    desc: "Average time from kickoff to working MVP",
    img: "/8-weeks.jpg",
  },
  {
    num: "100%",
    desc: "Client satisfaction on every engagement",
    img: "/client-satisfaction.jpg",
  },
  {
    num: "3+",
    desc: "Products shipped and live in market",
    img: "/shipped.jpg",
  },
  {
    num: "0",
    desc: "Clients who left without results",
    img: "/leaving.jpg",
  },
];

export default function Stats() {
  return (
    <section aria-labelledby="delivery-heading" style={{ background: "var(--cream)", padding: "clamp(52px, 6vw, 88px) 0" }}>
      <div className="container">
        <h2 id="delivery-heading" style={{ fontSize: "clamp(1.8rem, 3vw, 3rem)", fontWeight: 700, lineHeight: 1.1, letterSpacing: "-0.04em" }}>
          From kickoff to working software
        </h2>
        <p style={{ color: "var(--muted)", marginTop: 12, marginBottom: 28, maxWidth: "62ch" }}>
          We build in short sprints so you can try the software and give feedback as it takes shape.
        </p>
        <div
          className="stats-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "var(--card-gap)",
          }}
        >
          {stats.map((s, i) => (
            <div
              key={i}
              className={`stat-card hero-reveal delay-${i + 1}`}
              style={{
                background: "var(--dark-bg)",
                aspectRatio: "1 / 1",
                position: "relative",
                overflow: "hidden",
                borderRadius: 2,
                boxShadow: "0 4px 24px rgba(0,0,0,0.18)",
              }}
            >
              <Image
                src={s.img}
                alt=""
                fill
                sizes="(max-width: 768px) 45vw, (max-width: 1400px) 23vw, 315px"
                style={{
                  objectFit: "cover",
                  opacity: 0.55,
                }}
              />

              {/* Brand gradient over the image */}
              <div style={{
                position: "absolute",
                inset: 0,
                background: "var(--grad)",
                opacity: 0.10,
              }} />

              {/* Dark base layer so cards look good without a photo */}
              <div style={{ position: "absolute", inset: 0, background: "rgba(30,30,30,0.30)" }} />

              {/* Corner gradient square */}
              <div style={{ position: "absolute", top: -0.9, right: -0.9, width: 20, height: 20, background: "var(--grad)", zIndex: 2 }} />

              {/* Content: number top-left, desc bottom-left */}
              <div style={{
                position: "absolute", inset: 0,
                padding: "clamp(14px, 2cqw, 24px)",
                display: "flex", flexDirection: "column",
                justifyContent: "space-between",
                zIndex: 3,
              }}>
                <div style={{
                  fontWeight: 800, color: "#fff",
                  lineHeight: 0.88, letterSpacing: "-0.05em",
                  fontSize: "clamp(1.6rem, 16cqw, 8rem)",
                }}>
                  {s.num}
                </div>
                <div style={{
                  fontWeight: 500, color: "var(--white)",
                  lineHeight: 1.35, letterSpacing: "-0.02em",
                  fontSize: "clamp(11px, 4.6cqw, 15px)",
                  maxWidth: "72cqw",
                }}>
                  {s.desc}
                </div>
              </div>
            </div>
          ))}
        </div>
        <style>{`
          @media (max-width: 768px) {
            .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
          }
        `}</style>
      </div>
    </section>
  );
}
