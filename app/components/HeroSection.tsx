"use client";

import Image from "next/image";

const PHOTOS = [
  "https://s3-media0.fl.yelpcdn.com/bphoto/vCnPAgW2mNN4y3HotUsfeQ/l.jpg",
  "https://s3-media0.fl.yelpcdn.com/bphoto/QhCENvmy9sHBgTkGl-GfpQ/l.jpg",
  "https://s3-media0.fl.yelpcdn.com/bphoto/RNbb4Ro1yRuVW_NF-6msFA/l.jpg",
  "https://s3-media0.fl.yelpcdn.com/bphoto/orZvTEO_VpXlQrFVqMAmHg/l.jpg",
];

export default function HeroSection() {
  return (
    <section
      style={{
        minHeight: "100dvh",
        backgroundColor: "oklch(0.97 0.012 80)",
        display: "flex",
        alignItems: "center",
        paddingTop: "80px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Ghost number decoration */}
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          right: "-0.1em",
          top: "50%",
          transform: "translateY(-50%)",
          fontSize: "clamp(200px, 40vw, 420px)",
          fontFamily: "var(--font-display, Enriqueta, Georgia, serif)",
          fontWeight: 700,
          color: "oklch(0.90 0.04 75)",
          lineHeight: 1,
          userSelect: "none",
          pointerEvents: "none",
          zIndex: 0,
        }}
      >
        5
      </span>

      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "64px 24px",
          width: "100%",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "64px",
          alignItems: "center",
          position: "relative",
          zIndex: 1,
        }}
        className="hero-grid"
      >
        {/* Left: Content */}
        <div>
          <div
            className="animate-fade-up"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              backgroundColor: "oklch(0.88 0.10 75)",
              color: "oklch(0.30 0.06 60)",
              padding: "6px 14px",
              borderRadius: "100px",
              fontSize: "0.8rem",
              fontWeight: 600,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              marginBottom: "24px",
            }}
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <circle cx="6" cy="6" r="5" fill="oklch(0.68 0.14 72)" />
              <circle cx="6" cy="6" r="2.5" fill="oklch(0.97 0.012 80)" />
            </svg>
            Turlock, CA — Licensed &amp; Insured
          </div>

          <h1
            className="animate-fade-up-delay-1"
            style={{
              fontFamily: "var(--font-display, Enriqueta, Georgia, serif)",
              fontSize: "clamp(2.5rem, 5vw, 3.75rem)",
              fontWeight: 700,
              color: "oklch(0.16 0.035 60)",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              marginBottom: "20px",
            }}
          >
            Hard Work.
            <br />
            Fair Prices.
            <br />
            <span style={{ color: "oklch(0.68 0.14 72)" }}>Quality Results.</span>
          </h1>

          <p
            className="animate-fade-up-delay-2"
            style={{
              fontSize: "1.1rem",
              lineHeight: 1.65,
              color: "oklch(0.42 0.03 65)",
              maxWidth: "480px",
              marginBottom: "32px",
            }}
          >
            H&amp;G Remodels transforms Turlock homes from the inside out — kitchens,
            bathrooms, flooring, painting, and more. Milton and his team show up
            ready to work, every time.
          </p>

          {/* Trust stats */}
          <div
            className="animate-fade-up-delay-2"
            style={{
              display: "flex",
              gap: "32px",
              marginBottom: "36px",
              flexWrap: "wrap",
            }}
          >
            {[
              { num: "5★", label: "Google Rating" },
              { num: "27+", label: "Yelp Photos" },
              { num: "Mon–Sat", label: "Available" },
            ].map((stat) => (
              <div key={stat.label}>
                <div
                  style={{
                    fontFamily: "var(--font-display, Enriqueta, Georgia, serif)",
                    fontSize: "1.5rem",
                    fontWeight: 700,
                    color: "oklch(0.16 0.035 60)",
                  }}
                >
                  {stat.num}
                </div>
                <div
                  style={{
                    fontSize: "0.78rem",
                    fontWeight: 500,
                    color: "oklch(0.55 0.03 70)",
                    letterSpacing: "0.04em",
                    textTransform: "uppercase",
                  }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div
            className="animate-fade-up-delay-3"
            style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}
          >
            <a
              href="tel:+12094968846"
              style={{
                backgroundColor: "oklch(0.20 0.04 60)",
                color: "oklch(0.97 0.012 80)",
                padding: "14px 28px",
                borderRadius: "8px",
                textDecoration: "none",
                fontSize: "1rem",
                fontWeight: 600,
                transition: "transform 160ms ease-out, background-color 160ms ease-out",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                cursor: "pointer",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.backgroundColor = "oklch(0.68 0.14 72)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.backgroundColor = "oklch(0.20 0.04 60)")
              }
              onMouseDown={(e) =>
                ((e.currentTarget as HTMLElement).style.transform = "scale(0.97)")
              }
              onMouseUp={(e) =>
                ((e.currentTarget as HTMLElement).style.transform = "scale(1)")
              }
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.62 3.57 2 2 0 0 1 3.59 1h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.57A16 16 0 0 0 12 12.63a16 16 0 0 0 4.06 2.21l.92-.92a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 24 15.92z" />
              </svg>
              Call Now
            </a>
            <a
              href="#services"
              style={{
                backgroundColor: "transparent",
                color: "oklch(0.20 0.04 60)",
                padding: "14px 28px",
                borderRadius: "8px",
                textDecoration: "none",
                fontSize: "1rem",
                fontWeight: 600,
                border: "2px solid oklch(0.80 0.05 70)",
                transition: "transform 160ms ease-out, border-color 160ms ease-out",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "oklch(0.68 0.14 72)";
                (e.currentTarget as HTMLElement).style.color = "oklch(0.68 0.14 72)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "oklch(0.80 0.05 70)";
                (e.currentTarget as HTMLElement).style.color = "oklch(0.20 0.04 60)";
              }}
              onMouseDown={(e) =>
                ((e.currentTarget as HTMLElement).style.transform = "scale(0.97)")
              }
              onMouseUp={(e) =>
                ((e.currentTarget as HTMLElement).style.transform = "scale(1)")
              }
            >
              See Our Services
            </a>
          </div>
        </div>

        {/* Right: Photo grid */}
        <div
          className="animate-fade-in hero-photos"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gridTemplateRows: "1fr 1fr",
            gap: "12px",
            height: "460px",
          }}
        >
          {PHOTOS.map((url, i) => (
            <div
              key={url}
              style={{
                position: "relative",
                borderRadius: "10px",
                overflow: "hidden",
                gridRow: i === 0 ? "1 / 3" : "auto",
                gridColumn: i === 0 ? "1" : "2",
              }}
            >
              <Image
                src={url}
                alt={`H&G Remodels project ${i + 1}`}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                style={{ objectFit: "cover" }}
                priority={i === 0}
              />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
          }
          .hero-photos {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
}
