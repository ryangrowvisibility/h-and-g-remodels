const testimonials = [
  {
    quote:
      "Fantastic to work with — easy, competitive pricing, and always great results. H&G is the first call I make for any new project.",
    context: "Repeat customer — multiple projects",
  },
  {
    quote:
      "Quick response, reliable every time, and I've been satisfied with every job they've done. I highly recommend them.",
    context: "Long-time client — ongoing maintenance",
  },
  {
    quote:
      "Their reliability and work ethic set them apart. I recommend H&G to anyone who needs home work done right.",
    context: "Homeowner — Turlock, CA",
  },
];

export default function TestimonialsSection() {
  return (
    <section
      style={{
        backgroundColor: "oklch(0.93 0.018 78)",
        padding: "96px 24px",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ marginBottom: "56px" }}>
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
            What Customers Say
          </p>
          <h2
            style={{
              fontFamily: "var(--font-display, Enriqueta, Georgia, serif)",
              fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)",
              fontWeight: 700,
              color: "oklch(0.16 0.035 60)",
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
            }}
          >
            5 Stars. Every Review.
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "24px",
          }}
        >
          {testimonials.map((t, i) => (
            <div
              key={i}
              style={{
                backgroundColor: "white",
                borderRadius: "12px",
                padding: "32px",
                position: "relative",
              }}
            >
              {/* Stars */}
              <div
                style={{
                  display: "flex",
                  gap: "4px",
                  marginBottom: "16px",
                }}
              >
                {[...Array(5)].map((_, s) => (
                  <svg key={s} width="16" height="16" viewBox="0 0 24 24" fill="oklch(0.68 0.14 72)" aria-hidden="true">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                ))}
              </div>

              <blockquote
                style={{
                  margin: 0,
                  fontSize: "1rem",
                  lineHeight: 1.7,
                  color: "oklch(0.30 0.03 65)",
                  fontStyle: "italic",
                  marginBottom: "20px",
                }}
              >
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              <p
                style={{
                  fontSize: "0.78rem",
                  fontWeight: 600,
                  color: "oklch(0.55 0.03 70)",
                  letterSpacing: "0.03em",
                  textTransform: "uppercase",
                }}
              >
                {t.context}
              </p>

              {/* Google logo tag */}
              <div
                style={{
                  position: "absolute",
                  top: "24px",
                  right: "24px",
                  backgroundColor: "oklch(0.93 0.018 78)",
                  borderRadius: "6px",
                  padding: "4px 8px",
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  color: "oklch(0.35 0.04 70)",
                  letterSpacing: "0.05em",
                }}
              >
                Google ★
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
