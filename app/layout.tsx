import type { Metadata } from "next";
import { Enriqueta, Barlow } from "next/font/google";
import "./globals.css";

const enriqueta = Enriqueta({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-display",
  display: "swap",
});

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "H&G Remodels | Kitchen & Bathroom Remodeling in Turlock, CA",
  description:
    "H&G Remodels — Turlock's trusted home renovation team. Kitchen remodeling, bathroom remodeling, flooring, painting, and general construction. Hard work, fair prices, quality results. Call (209) 496-8846.",
  keywords:
    "kitchen remodeling Turlock, bathroom remodeling Turlock, home renovation Central Valley, H&G Remodels, Milton Velazquez contractor",
  openGraph: {
    title: "H&G Remodels | Turlock's Reliable Remodeling Team",
    description:
      "Kitchen remodeling, bathroom remodeling, flooring, painting, and home repairs in Turlock, CA. 5-star rated. Call (209) 496-8846.",
    url: "https://h-and-g-remodels.vercel.app",
    siteName: "H&G Remodels",
    images: [
      {
        url: "https://s3-media0.fl.yelpcdn.com/bphoto/vCnPAgW2mNN4y3HotUsfeQ/l.jpg",
        width: 800,
        height: 600,
        alt: "H&G Remodels work showcase",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${enriqueta.variable} ${barlow.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "HomeAndConstructionBusiness",
              name: "H&G Remodels",
              description:
                "Family-owned home remodeling and general contracting business in Turlock, CA.",
              telephone: "(209) 496-8846",
              address: {
                "@type": "PostalAddress",
                streetAddress: "1181 S Orange St",
                addressLocality: "Turlock",
                addressRegion: "CA",
                postalCode: "95380",
                addressCountry: "US",
              },
              url: "https://h-and-g-remodels.vercel.app",
              sameAs: ["https://www.facebook.com/61565776781210"],
              openingHours: ["Mo-Sa 08:00-17:00"],
              priceRange: "$$",
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "5",
                reviewCount: "5",
              },
              founder: {
                "@type": "Person",
                name: "Milton Ulises Velazquez Diaz",
              },
              foundingDate: "2023",
              areaServed: "Turlock, CA and surrounding Central Valley",
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Remodeling Services",
                itemListElement: [
                  { "@type": "Offer", itemOffered: { "@type": "Service", name: "Kitchen Remodeling" } },
                  { "@type": "Offer", itemOffered: { "@type": "Service", name: "Bathroom Remodeling" } },
                  { "@type": "Offer", itemOffered: { "@type": "Service", name: "Flooring Installation" } },
                  { "@type": "Offer", itemOffered: { "@type": "Service", name: "Interior & Exterior Painting" } },
                  { "@type": "Offer", itemOffered: { "@type": "Service", name: "Home Repairs & Maintenance" } },
                  { "@type": "Offer", itemOffered: { "@type": "Service", name: "General Construction" } },
                ],
              },
            }),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
