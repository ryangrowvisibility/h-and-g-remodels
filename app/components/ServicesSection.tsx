"use client";

const services = [
  {
    title: "Kitchen Remodeling",
    description:
      "Full kitchen renovations — tile, cabinets, fixtures, and layout changes. We bring your vision to life with precision and care.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
        <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
        <path d="M7 2v20" />
        <path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
      </svg>
    ),
  },
  {
    title: "Bathroom Remodeling",
    description:
      "Tile work, fixture upgrades, vanity installation. Transform your bathroom into a space that feels brand new.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
        <path d="M9 6 6.5 3.5a1.5 1.5 0 0 0-1-.5C4.683 3 4 3.683 4 4.5V17a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5" />
        <line x1="10" y1="5" x2="8" y2="7" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <line x1="7" y1="19" x2="7" y2="21" />
        <line x1="17" y1="19" x2="17" y2="21" />
      </svg>
    ),
  },
  {
    title: "Flooring Installation",
    description:
      "Expert flooring installation and repair for all materials. We prep, install, and finish to perfection.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <line x1="3" y1="9" x2="21" y2="9" />
        <line x1="3" y1="15" x2="21" y2="15" />
        <line x1="9" y1="3" x2="9" y2="21" />
        <line x1="15" y1="3" x2="15" y2="21" />
      </svg>
    ),
  },
  {
    title: "Interior & Exterior Painting",
    description:
      "Clean, precise paintwork inside and out. We prep surfaces properly and leave every edge looking sharp.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
        <path d="m2 22 1-1h3l9-9" />
        <path d="M3 21v-3l9-9" />
        <path d="m15 6 3.5-3.5a2.121 2.121 0 0 1 3 3L18 9l.5.5-5 5-.5-.5 2-2-3-3-2 2-.5-.5z" />
      </svg>
    ),
  },
  {
    title: "Home Repairs & Maintenance",
    description:
      "No job too small. Reliable residential repairs handled with the same attention to detail as our full remodels.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
  {
    title: "General Construction",
    description:
      "Residential construction projects of all sizes. From additions to full builds, we bring the same work ethic every day.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
        <rect x="2" y="6" width="20" height="14" rx="2" />
        <path d="M22 6 12 2 2 6" />
        <line x1="12" y1="6" x2="12" y2="20" />
      </svg>
    ),
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      style={{
        backgroundColor: "oklch(0.97 0.012 80)",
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
            What We Do
          </p>
          <h2
            style={{
              fontFamily: "var(--font-display, Enriqueta, Georgia, serif)",
              fontSize: "clamp(2rem, 4vw, 2.75rem)",
              fontWeight: 700,
              color: "oklch(0.16 0.035 60)",
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
              maxWidth: "520px",
            }}
          >
            Every Room. Every Project.
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "24px",
          }}
        >
          {services.map((service, i) => (
            <div
              key={service.title}
              style={{
                backgroundColor: i % 2 === 0 ? "oklch(0.94 0.018 78)" : "white",
                borderRadius: "12px",
                padding: "32px",
                border: "1px solid oklch(0.90 0.04 75)",
                transition: "transform 200ms ease-out, box-shadow 200ms ease-out",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
                (e.currentTarget as HTMLElement).style.boxShadow =
                  "0 12px 32px oklch(0.20 0.04 60 / 0.10)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
              }}
            >
              <div
                style={{
                  color: "oklch(0.68 0.14 72)",
                  marginBottom: "16px",
                }}
              >
                {service.icon}
              </div>
              <h3
                style={{
                  fontFamily: "var(--font-display, Enriqueta, Georgia, serif)",
                  fontSize: "1.2rem",
                  fontWeight: 700,
                  color: "oklch(0.16 0.035 60)",
                  marginBottom: "10px",
                }}
              >
                {service.title}
              </h3>
              <p
                style={{
                  fontSize: "0.92rem",
                  lineHeight: 1.65,
                  color: "oklch(0.42 0.03 65)",
                }}
              >
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
