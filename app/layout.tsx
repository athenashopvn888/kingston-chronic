import type { Metadata } from "next";
import "./globals.css";
import AgeGate from "./components/AgeGate";

export const metadata: Metadata = {
  metadataBase: new URL("https://kingstonchronic.ca"),
  title: {
    default: "Kingston Chronic Dispensary — Premium Cannabis Dispensary, Scarborough",
    template: "%s | Kingston Chronic Dispensary",
  },
  description:
    "Shop 200+ premium cannabis strains at Kingston Chronic Dispensary. Exotic, Premium, AAA+, AA & Budget flower from $3/g. Scarborough's uplifting dispensary at 3089 Kingston Rd. Open 24 Hours.",
  keywords: [
    "cannabis dispensary Scarborough",
    "weed store Scarborough",
    "exotic flower Scarborough",
    "premium cannabis",
    "Kingston Chronic Dispensary",
    "cheap weed Scarborough",
    "dispensary near me",
    "THC flower",
    "indica sativa hybrid",
    "edibles Scarborough",
    "vapes",
    "pre-rolls",
    "native cigarettes Scarborough",
    "weed store Mississauga",
  ],
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: "https://kingstonchronic.ca",
    siteName: "Kingston Chronic Dispensary",
    title: "Kingston Chronic Dispensary — Premium Scarborough Cannabis Dispensary",
    description:
      "200+ strains from $3/g. Exotic to Budget. Scarborough's uplifting dispensary at 3089 Kingston Rd. Open 24 Hours.",
    images: [
      {
        url: "https://kingstonchronic.ca/wp-content/uploads/2026/04/46Oi5.jpg",
        width: 1200,
        height: 630,
        alt: "Kingston Chronic Dispensary — Premium Cannabis Dispensary Scarborough",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kingston Chronic Dispensary — Scarborough's Uplifting Dispensary",
    description: "200+ strains from $3/g. Open 24 Hours at 3089 Kingston Rd, Scarborough.",
    images: ["https://kingstonchronic.ca/wp-content/uploads/2026/04/46Oi5.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: "https://kingstonchronic.ca",
  },
  verification: {
    // google: "your-google-verification-code",
  },
};

/* ── JSON-LD Structured Data ── */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Store",
  additionalType: "https://schema.org/Store",
  "@id": "https://kingstonchronic.ca",
  name: "Kingston Chronic Dispensary",
  description: "Cannabis dispensary at 3089 Kingston Rd in Scarborough, ON. Shop exotic, premium, AAA+, AA, and budget flower tiers plus edibles, prerolls, and vapes. Open 24 Hours.",
  url: "https://kingstonchronic.ca",
  telephone: "+16478694187",
  image: "https://kingstonchronic.ca/wp-content/uploads/2026/04/7Clmh.jpg",
  priceRange: "$3 - $12/g",
  address: {
    "@type": "PostalAddress",
    streetAddress: "3089 Kingston Rd",
    addressLocality: "Scarborough",
    addressRegion: "ON",
    postalCode: "M1M 1P1",
    addressCountry: "CA",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 43.7268300,
    longitude: -79.2298900,
  },
  openingHoursSpecification: [
  {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday"
    ],
    "opens": "00:00",
    "closes": "23:59"
  }
],
  sameAs: [
    "http://www.kingstonchronic.ca/",
    "http://www.kingstonchronic.ca/",
  ],
  hasMap: "http://www.kingstonchronic.ca/",
  areaServed: {
    "@type": "City",
    name: "Scarborough",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "15",
    bestRating: "5",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="geo.region" content="CA-ON" />
        <meta name="geo.placename" content="Scarborough" />
        <meta name="geo.position" content="43.7268300;-79.2298900" />
        <meta name="ICBM" content="43.7268300, -79.2298900" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        {children}
        <AgeGate />
      </body>
    </html>
  );
}
