"use client";

export default function ContactSection() {
  return (
    <section
      id="contact"
      style={{
        backgroundColor: "oklch(0.97 0.012 80)",
        padding: "96px 24px",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "64px",
            alignItems: "start",
          }}
          className="contact-grid"
        >
          {/* Left: Info */}
          <div>
            <p
              style={{
                fontSize: "0.8rem",
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "oklch(0.68 0.14 72)",
                marginBottom: "12px",
              }}
            >
              Get In Touch
            </p>
            <h2
              style={{
                fontFamily: "var(--font-display, Enriqueta, Georgia, serif)",
                fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)",
                fontWeight: 700,
                color: "oklch(0.16 0.035 60)",
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
                marginBottom: "24px",
              }}
            >
              Ready to Start
              <br />
              Your Project?
            </h2>
            <p
              style={{
                fontSize: "1rem",
                lineHeight: 1.7,
                color: "oklch(0.42 0.03 65)",
                marginBottom: "36px",
                maxWidth: "440px",
              }}
            >
              Call Milton today for a free estimate. H&amp;G Remodels serves Turlock
              and the surrounding Central Valley — Mon through Sat, 8am to 5pm.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              {[
                {
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.62 3.57 2 2 0 0 1 3.59 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.57A16 16 0 0 0 12 12.63a16 16 0 0 0 4.06 2.21l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 24 15.92z" />
                    </svg>
                  ),
                  label: "Phone",
                  value: "(209) 496-8846",
                  href: "tel:+12094968846",
                },
                {
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  ),
                  label: "Location",
                  value: "1181 S Orange St, Turlock, CA 95380",
                  href: `https://www.google.com/maps/search/?api=1&query=1181+S+Orange+St+Turlock+CA+95380`,
                },
                {
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                  ),
                  label: "Hours",
                  value: "Mon–Sat: 8:00am – 5:00pm",
                  href: null,
                },
              ].map((item) => (
                <div key={item.label} style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
                  <div
                    style={{
                      backgroundColor: "oklch(0.88 0.10 75)",
                      color: "oklch(0.30 0.06 60)",
                      width: "44px",
                      height: "44px",
                      borderRadius: "10px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <p
                      style={{
                        fontSize: "0.75rem",
                        fontWeight: 600,
                        letterSpacing: "0.06em",
                        textTransform: "uppercase",
                        color: "oklch(0.55 0.03 70)",
                        marginBottom: "4px",
                      }}
                    >
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        style={{
                          color: "oklch(0.20 0.04 60)",
                          textDecoration: "none",
                          fontSize: "1rem",
                          fontWeight: 500,
                          transition: "color 150ms ease-out",
                        }}
                        onMouseEnter={(e) =>
                          ((e.target as HTMLElement).style.color = "oklch(0.68 0.14 72)")
                        }
                        onMouseLeave={(e) =>
                          ((e.target as HTMLElement).style.color = "oklch(0.20 0.04 60)")
                        }
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p style={{ color: "oklch(0.20 0.04 60)", fontSize: "1rem", fontWeight: 500 }}>
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Map + CTA card */}
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            {/* Map embed */}
            <div style={{ borderRadius: "12px", overflow: "hidden", height: "280px" }}>
              <iframe
                title="H&G Remodels location map"
                src="https://maps.google.com/maps?q=1181+S+Orange+St+Turlock+CA+95380&output=embed"
                width="100%"
                height="280"
                style={{ border: 0, display: "block" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* CTA card */}
            <div
              style={{
                backgroundColor: "oklch(0.20 0.04 60)",
                borderRadius: "12px",
                padding: "32px",
                textAlign: "center",
              }}
            >
              <h3
                style={{
                  fontFamily: "var(--font-display, Enriqueta, Georgia, serif)",
                  fontSize: "1.4rem",
                  fontWeight: 700,
                  color: "oklch(0.97 0.012 80)",
                  marginBottom: "8px",
                }}
              >
                Free Estimates Available
              </h3>
              <p
                style={{
                  fontSize: "0.9rem",
                  color: "oklch(0.72 0.04 72)",
                  marginBottom: "20px",
                  lineHeight: 1.6,
                }}
              >
                Talk to Milton directly. No pressure, just a straight answer on what your project needs.
              </p>
              <a
                href="tel:+12094968846"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  backgroundColor: "oklch(0.68 0.14 72)",
                  color: "oklch(0.97 0.012 80)",
                  padding: "14px 28px",
                  borderRadius: "8px",
                  textDecoration: "none",
                  fontSize: "1rem",
                  fontWeight: 700,
                  transition: "transform 160ms ease-out, background-color 160ms ease-out",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.backgroundColor = "oklch(0.60 0.14 72)")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.backgroundColor = "oklch(0.68 0.14 72)")
                }
                onMouseDown={(e) =>
                  ((e.currentTarget as HTMLElement).style.transform = "scale(0.97)")
                }
                onMouseUp={(e) =>
                  ((e.currentTarget as HTMLElement).style.transform = "scale(1)")
                }
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.62 3.57 2 2 0 0 1 3.59 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.57A16 16 0 0 0 12 12.63a16 16 0 0 0 4.06 2.21l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 24 15.92z" />
                </svg>
                Call (209) 496-8846
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
