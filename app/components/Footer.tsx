"use client";

export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "oklch(0.14 0.03 60)",
        color: "oklch(0.65 0.03 70)",
        padding: "40px 24px",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "24px",
        }}
      >
        <div>
          <p
            style={{
              fontFamily: "var(--font-display, Enriqueta, Georgia, serif)",
              fontSize: "1.1rem",
              fontWeight: 700,
              color: "oklch(0.90 0.06 78)",
              marginBottom: "4px",
            }}
          >
            H&amp;G Remodels
          </p>
          <p style={{ fontSize: "0.85rem" }}>Turlock, CA — Lic. Corp. Est. 2023</p>
        </div>

        <div style={{ display: "flex", gap: "24px", alignItems: "center", flexWrap: "wrap" }}>
          {[
            { href: "#services", label: "Services" },
            { href: "#about", label: "About" },
            { href: "#photos", label: "Our Work" },
            { href: "#contact", label: "Contact" },
          ].map((l) => (
            <a
              key={l.href}
              href={l.href}
              style={{
                color: "oklch(0.65 0.03 70)",
                textDecoration: "none",
                fontSize: "0.875rem",
                transition: "color 150ms ease-out",
              }}
              onMouseEnter={(e) =>
                ((e.target as HTMLElement).style.color = "oklch(0.88 0.10 75)")
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLElement).style.color = "oklch(0.65 0.03 70)")
              }
            >
              {l.label}
            </a>
          ))}

          {/* Facebook */}
          <a
            href="https://www.facebook.com/61565776781210"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="H&G Remodels on Facebook"
            style={{
              color: "oklch(0.65 0.03 70)",
              transition: "color 150ms ease-out",
              display: "flex",
              alignItems: "center",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLElement).style.color = "oklch(0.88 0.10 75)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLElement).style.color = "oklch(0.65 0.03 70)")
            }
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
          </a>
        </div>

        <p style={{ fontSize: "0.8rem" }}>
          © {new Date().getFullYear()} H&amp;G Remodels. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
