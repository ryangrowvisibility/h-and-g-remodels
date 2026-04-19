import Image from "next/image";

const photos = [
  "https://s3-media0.fl.yelpcdn.com/bphoto/vCnPAgW2mNN4y3HotUsfeQ/l.jpg",
  "https://s3-media0.fl.yelpcdn.com/bphoto/QhCENvmy9sHBgTkGl-GfpQ/l.jpg",
  "https://s3-media0.fl.yelpcdn.com/bphoto/RNbb4Ro1yRuVW_NF-6msFA/l.jpg",
  "https://s3-media0.fl.yelpcdn.com/bphoto/orZvTEO_VpXlQrFVqMAmHg/l.jpg",
  "https://s3-media0.fl.yelpcdn.com/bphoto/12_JBVhynHCAiKOfuRjFrQ/l.jpg",
  "https://s3-media0.fl.yelpcdn.com/bphoto/x-6I318Chq5gxQtMW43qeg/l.jpg",
];

export default function PhotoGallery() {
  return (
    <section
      id="photos"
      style={{
        backgroundColor: "oklch(0.97 0.012 80)",
        padding: "96px 24px",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ marginBottom: "48px" }}>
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
            Our Work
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
            Real Projects. Real Results.
          </h2>
          <p
            style={{
              fontSize: "0.95rem",
              color: "oklch(0.42 0.03 65)",
              marginTop: "12px",
            }}
          >
            27+ photos on Yelp showcasing completed work across Turlock and the Central Valley.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gridTemplateRows: "repeat(2, 200px)",
            gap: "12px",
          }}
          className="photo-grid"
        >
          {photos.map((url, i) => (
            <div
              key={url}
              style={{
                position: "relative",
                borderRadius: "10px",
                overflow: "hidden",
                gridColumn: i === 0 ? "1 / 3" : "auto",
                gridRow: i === 0 ? "1 / 3" : "auto",
              }}
            >
              <Image
                src={url}
                alt={`H&G Remodels project photo ${i + 1}`}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                style={{
                  objectFit: "cover",
                  transition: "transform 300ms ease-out",
                }}
                className="gallery-img"
              />
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: "36px" }}>
          <a
            href="https://www.yelp.com/biz/h-and-g-remodels-turlock"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              color: "oklch(0.68 0.14 72)",
              textDecoration: "none",
              fontSize: "0.95rem",
              fontWeight: 600,
              transition: "color 150ms ease-out",
            }}
          >
            View all 27+ photos on Yelp
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>
        </div>
      </div>

      <style>{`
        .gallery-img:hover {
          transform: scale(1.03);
        }
        @media (max-width: 640px) {
          .photo-grid {
            grid-template-columns: 1fr 1fr !important;
            grid-template-rows: repeat(3, 160px) !important;
          }
          .photo-grid > div:first-child {
            grid-column: 1 / 3 !important;
            grid-row: 1 !important;
          }
        }
      `}</style>
    </section>
  );
}
