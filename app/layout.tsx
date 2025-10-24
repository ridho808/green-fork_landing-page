import type { Metadata } from "next";
import "./globals.css";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: siteConfig.title,
  description: siteConfig.description,
  keywords: siteConfig.keywords.join(", "),
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  
  // Open Graph
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} - Plant-Based Restaurant`,
      },
    ],
  },
  
  // Twitter
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
    creator: "@greenfork",
  },
  
  // Icons and manifest
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon-32x32.png",
    apple: "/apple-touch-icon.svg",
  },
  manifest: "/manifest.json",
  
  // Additional meta tags
  classification: "Food & Dining",
  
  // Language and alternates
  alternates: {
    canonical: siteConfig.url,
  },
  
  // Referrer policy
  referrer: "origin-when-cross-origin",
};

// Structured Data for SEO
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: siteConfig.name,
  description: siteConfig.description,
  url: siteConfig.url,
  telephone: "+1 (555) 123-4567",
  email: "hello@greenfork.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "123 Garden Street",
    addressLocality: "Portland",
    addressRegion: "OR",
    postalCode: "97201",
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 45.5152,
    longitude: -122.6784,
  },
  openingHours: [
    "Mo-Fr 11:00-22:00",
    "Sa-Su 10:00-23:00",
  ],
  servesCuisine: "Plant-Based",
  priceRange: "$$",
  acceptsReservations: true,
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.5",
    reviewCount: "128",
    bestRating: "5",
    worstRating: "1",
  },
  sameAs: [
    siteConfig.links.facebook,
    siteConfig.links.instagram,
    siteConfig.links.twitter,
  ],
};

// Breadcrumb Structured Data
const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: siteConfig.url,
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}