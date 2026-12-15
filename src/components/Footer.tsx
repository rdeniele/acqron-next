import Image from "next/image";
import { services } from "@/data/services";

export default function Footer() {
  return (
    <footer className="brand-dark" style={{ padding: "52px 0 36px" }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr 1fr", gap: 44, marginBottom: 48 }} className="foot-grid">
          <div>
            <a href="#home" style={{ display: "inline-block", marginBottom: 16 }}>
              <Image src="/brand/acqron-wordmark.png" alt="Acqron" width={512} height={168} className="brand-logo" />
            </a>
            <p style={{ fontSize: 13, lineHeight: 1.6, color: "var(--muted)", maxWidth: 240 }}>
              Web design, custom software, and AI automation for growing businesses. Based in Bacolod City, Philippines.
            </p>
          </div>
          {[
            { title: "Services", links: services.map(({ slug, name }) => [`#service-${slug}`, name]) },
            { title: "Company",  links: [["#about","About"],["#work","Work"],["#testimonials","Testimonials"],["#contact","Contact"]] },
            { title: "Contact",  links: [["mailto:info@acqron.com","info@acqron.com"],["#contact","Book a Strategy Call"]] },
          ].map((col) => (
            <div key={col.title}>
              <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: ".08em", textTransform: "uppercase", color: "var(--muted-2)", marginBottom: 14 }}>{col.title}</div>
              <ul style={{ display: "flex", flexDirection: "column", gap: 10, listStyle: "none" }}>
                {col.links.map(([href, label]) => (
                  <li key={label}>
                    <a href={href} style={{ fontSize: 13, fontWeight: 400, letterSpacing: "-0.01em", color: "var(--muted)", textDecoration: "none" }}>{label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12, paddingTop: 24, borderTop: "0.9px solid var(--border)" }}>
          <p style={{ fontSize: 12, color: "var(--muted-2)" }}>© {new Date().getFullYear()} Acqron. All rights reserved.</p>
        </div>
      </div>
      <style>{`
        @media(max-width:900px){ .foot-grid{grid-template-columns:1fr 1fr!important;gap:32px!important} }
        @media(max-width:480px){ .foot-grid{grid-template-columns:1fr!important} }
      `}</style>
    </footer>
  );
}
