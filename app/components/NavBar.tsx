"use client";

import { useState, useEffect } from "react";

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#services", label: "Services" },
    { href: "#about", label: "About" },
    { href: "#photos", label: "Our Work" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        backgroundColor: scrolled
          ? "oklch(0.97 0.012 80 / 0.96)"
          : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled
          ? "1px solid oklch(0.88 0.04 75)"
          : "1px solid transparent",
        transition:
          "background-color 250ms ease-out, border-color 250ms ease-out, backdrop-filter 250ms ease-out",
      }}
    >
      <nav
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 24px",
          height: "64px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <a
          href="#"
          aria-label="H&G Remodels home"
          style={{
            fontFamily: "var(--font-display, Enriqueta, Georgia, serif)",
            fontSize: "1.25rem",
            fontWeight: 700,
            color: "oklch(0.20 0.04 60)",
            textDecoration: "none",
            letterSpacing: "-0.01em",
          }}
        >
          H&amp;G Remodels
        </a>

        {/* Desktop nav */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "32px",
          }}
          className="desktop-nav"
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              style={{
                color: "oklch(0.35 0.03 65)",
                textDecoration: "none",
                fontSize: "0.9rem",
                fontWeight: 500,
                letterSpacing: "0.02em",
                transition: "color 150ms ease-out",
              }}
              onMouseEnter={(e) =>
                ((e.target as HTMLElement).style.color = "oklch(0.68 0.14 72)")
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLElement).style.color = "oklch(0.35 0.03 65)")
              }
            >
              {l.label}
            </a>
          ))}
          <a
            href="tel:+12094968846"
            style={{
              backgroundColor: "oklch(0.68 0.14 72)",
              color: "oklch(0.97 0.012 80)",
              padding: "8px 20px",
              borderRadius: "6px",
              textDecoration: "none",
              fontSize: "0.875rem",
              fontWeight: 600,
              transition: "transform 160ms ease-out, background-color 160ms ease-out",
              cursor: "pointer",
            }}
            onMouseEnter={(e) =>
              ((e.target as HTMLElement).style.backgroundColor = "oklch(0.60 0.14 72)")
            }
            onMouseLeave={(e) =>
              ((e.target as HTMLElement).style.backgroundColor = "oklch(0.68 0.14 72)")
            }
            onMouseDown={(e) =>
              ((e.target as HTMLElement).style.transform = "scale(0.97)")
            }
            onMouseUp={(e) =>
              ((e.target as HTMLElement).style.transform = "scale(1)")
            }
          >
            (209) 496-8846
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            display: "none",
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: "8px",
            color: "oklch(0.20 0.04 60)",
          }}
          className="mobile-menu-btn"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {menuOpen ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          style={{
            backgroundColor: "oklch(0.97 0.012 80)",
            borderTop: "1px solid oklch(0.88 0.04 75)",
            padding: "16px 24px 24px",
          }}
          className="mobile-menu"
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              style={{
                display: "block",
                padding: "12px 0",
                color: "oklch(0.25 0.03 65)",
                textDecoration: "none",
                fontSize: "1rem",
                fontWeight: 500,
                borderBottom: "1px solid oklch(0.92 0.03 75)",
              }}
            >
              {l.label}
            </a>
          ))}
          <a
            href="tel:+12094968846"
            style={{
              display: "block",
              marginTop: "16px",
              backgroundColor: "oklch(0.68 0.14 72)",
              color: "oklch(0.97 0.012 80)",
              padding: "12px 20px",
              borderRadius: "6px",
              textDecoration: "none",
              fontSize: "1rem",
              fontWeight: 600,
              textAlign: "center",
            }}
          >
            Call (209) 496-8846
          </a>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
        @media (min-width: 769px) {
          .mobile-menu { display: none !important; }
        }
      `}</style>
    </header>
  );
}
