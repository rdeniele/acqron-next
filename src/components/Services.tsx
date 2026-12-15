"use client";
import { useEffect, useRef, useState } from "react";
import { useTyping } from "@/hooks/useTyping";
import { useWordFade } from "@/hooks/useWordFade";
import TypedText from "@/components/TypedText";
import { services } from "@/data/services";

const HEADING = "What we build";
const SUBTITLE = "Websites that help customers find you, and software that helps your team do its work.";

export default function Services() {
  const [open, setOpen] = useState<number | null>(null);
  const { ref: headRef, displayed, done } = useTyping(HEADING, 36);
  const subRef = useWordFade(SUBTITLE, 40);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll<HTMLElement>(".svc-reveal");
    if (!els) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          (e.target as HTMLElement).classList.add("in");
          obs.unobserve(e.target);
        }
      }),
      { threshold: 0.06, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="services" style={{ padding: "var(--section-py) 0", borderTop: "0.9px solid var(--border)" }}>
      <div className="container">

        {/* Typing heading — hook controls visibility */}
        <div style={{ marginBottom: 56 }}>
          <h2
            ref={headRef as React.RefObject<HTMLHeadingElement>}
            className={!done ? "typing-cursor" : ""}
            style={{
              fontSize: "clamp(2rem,3.5vw,3.25rem)",
              fontWeight: 700, lineHeight: 1.0,
              letterSpacing: "-0.04em", maxWidth: 580,
              marginTop: 14, marginBottom: 14, color: "var(--ink)",
            }}
          >
            <TypedText full={HEADING} shown={displayed} />
          </h2>
          <p
            ref={subRef as React.RefObject<HTMLParagraphElement>}
            className="word-fade-up"
            style={{ fontSize: 14, lineHeight: 1.65, color: "var(--muted)", letterSpacing: "-0.02em", maxWidth: 440 }}
          >
            {/* Full text for crawlers; useWordFade replaces it with animated word spans on mount */}
            <span className="sr-only">{SUBTITLE}</span>
          </p>
        </div>

        {/* Accordion rows — each row has its own reveal */}
        <ul style={{ borderTop: "0.9px solid var(--border)", listStyle: "none" }}>
          {services.map((s, i) => (
            <li key={s.slug} id={`service-${s.slug}`} className={`svc-reveal reveal delay-${Math.min(i + 1, 5)}`} style={{ borderBottom: "0.9px solid var(--border)" }}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
                aria-controls={`service-details-${s.slug}`}
                style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  gap: 16, padding: "24px 0", width: "100%", textAlign: "left",
                  cursor: "pointer", background: "none", border: "none", fontFamily: "inherit",
                }}
              >
                <span style={{ fontSize: "clamp(1.125rem,1.8vw,1.75rem)", fontWeight: 700, letterSpacing: "-0.04em", color: "var(--ink)" }}>{s.name}</span>
                <div style={{ width: 28, height: 28, borderRadius: "50%", border: "0.9px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, background: open === i ? "var(--ink-2)" : "transparent", transition: "background 180ms, border-color 180ms" }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={open === i ? "var(--white)" : "var(--ink)"} strokeWidth="2" aria-hidden="true" style={{ transition: "transform 280ms var(--ease)", transform: open === i ? "rotate(45deg)" : "none" }}>
                    <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                </div>
              </button>
              <div id={`service-details-${s.slug}`} aria-hidden={open !== i} className={`svc-panel ${open === i ? "open" : ""}`}>
                <div className="svc-panel-inner">
                  <div style={{ paddingBottom: 28, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }} className="svc-body">
                    <p style={{ fontSize: 14, lineHeight: 1.65, letterSpacing: "-0.01em", color: "var(--muted)" }}>{s.description}</p>
                    <ul style={{ display: "flex", flexDirection: "column", gap: 8, listStyle: "none" }}>
                      {s.bullets.map((b, j) => (
                        <li key={j} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13, fontWeight: 500, color: "var(--muted)", letterSpacing: "-0.01em" }}>
                          <span style={{ width: 4, height: 4, borderRadius: "50%", background: "var(--accent)", flexShrink: 0, display: "inline-block" }} />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <style>{`@media(max-width:640px){ .svc-body { grid-template-columns:1fr !important; gap:16px !important; } }`}</style>
    </section>
  );
}
