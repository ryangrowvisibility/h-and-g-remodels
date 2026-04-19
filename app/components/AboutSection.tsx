import Image from "next/image";

export default function AboutSection() {
  return (
    <section
      id="about"
      style={{
        backgroundColor: "oklch(0.20 0.04 60)",
        padding: "96px 24px",
        color: "oklch(0.90 0.06 78)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative text */}
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          right: "-0.05em",
          top: "50%",
          transform: "translateY(-50%)",
          fontSize: "clamp(160px, 30vw, 300px)",
          fontFamily: "var(--font-display, Enriqueta, Georgia, serif)",
          fontWeight: 700,
          color: "oklch(0.28 0.03 60)",
          lineHeight: 1,
          userSelect: "none",
          pointerEvents: "none",
        }}
      >
        H&amp;G
      </span>

      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "80px",
          alignItems: "center",
          position: "relative",
          zIndex: 1,
        }}
        className="about-grid"
      >
        {/* Photo */}
        <div
          style={{
            position: "relative",
            height: "420px",
            borderRadius: "12px",
            overflow: "hidden",
          }}
          className="about-photo"
        >
          <Image
            src="https://s3-media0.fl.yelpcdn.com/bphoto/x-6I318Chq5gxQtMW43qeg/l.jpg"
            alt="H&G Remodels team at work"
            fill
            sizes="(max-width: 900px) 100vw, 50vw"
            style={{ objectFit: "cover" }}
          />
          <div
            style={{
              position: "absolute",
              bottom: "20px",
              left: "20px",
              backgroundColor: "oklch(0.68 0.14 72)",
              color: "oklch(0.16 0.035 60)",
              padding: "10px 18px",
              borderRadius: "8px",
              fontSize: "0.85rem",
              fontWeight: 700,
            }}
          >
            Est. February 2023
          </div>
        </div>

        {/* Content */}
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
            About H&amp;G Remodels
          </p>
          <h2
            style={{
              fontFamily: "var(--font-display, Enriqueta, Georgia, serif)",
              fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)",
              fontWeight: 700,
              color: "oklch(0.97 0.012 80)",
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
              marginBottom: "24px",
            }}
          >
            Building Trust,
            <br />
            One Room at a Time
          </h2>
          <p
            style={{
              fontSize: "1rem",
              lineHeight: 1.75,
              color: "oklch(0.75 0.04 72)",
              marginBottom: "24px",
              maxWidth: "500px",
            }}
          >
            Milton Ulises Velazquez Diaz founded H&amp;G Remodels in 2023 with a
            simple mission: show up on time, work hard, and do it right. In a short
            time, H&amp;G has earned a perfect 5-star reputation in Turlock and the
            surrounding Central Valley.
          </p>
          <p
            style={{
              fontSize: "1rem",
              lineHeight: 1.75,
              color: "oklch(0.75 0.04 72)",
              marginBottom: "36px",
              maxWidth: "500px",
            }}
          >
            Customers come back project after project because Milton and his team
            deliver exactly what they promise — at a fair price, with competitive
            timing, and results that hold up. Every review response is personal,
            because every customer relationship matters.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "16px",
            }}
          >
            {[
              { icon: "⬡", label: "Competitive Pricing" },
              { icon: "⬡", label: "Reliable & On-Time" },
              { icon: "⬡", label: "Quality Craftsmanship" },
              { icon: "⬡", label: "Repeat Customers" },
            ].map((item) => (
              <div
                key={item.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  color: "oklch(0.90 0.06 78)",
                  fontSize: "0.9rem",
                  fontWeight: 500,
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="oklch(0.68 0.14 72)" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                {item.label}
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
          .about-photo {
            height: 300px !important;
          }
        }
      `}</style>
    </section>
  );
}
