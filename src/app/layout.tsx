import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { readStore } from "@/lib/store";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingContactDock } from "@/components/FloatingContactDock";
import { CookieConsent } from "@/components/CookieConsent";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.punjabbhangracrew.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Punjab Bhangra Crew | Authentic Punjabi Entertainment UK",
    template: "%s | Punjab Bhangra Crew",
  },
  description:
    "Punjab Bhangra Crew — authentic Punjabi entertainment across the United Kingdom. Book Bhangra performances, dhol players, live singers, Band Baja, Bhangra classes, and corporate workshops.",
  keywords: [
    "Punjab Bhangra Crew",
    "Dhol Players UK",
    "Bhangra Entertainment UK",
    "Bhangra Classes UK",
    "Bhangra Workshops UK",
    "Corporate Bhangra Workshops",
    "Punjabi Wedding Entertainment UK",
    "Live Punjabi Singers UK",
    "Band Baja UK",
    "Asian Wedding Entertainment UK",
  ],
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: siteUrl,
    siteName: "Punjab Bhangra Crew",
    title: "Punjab Bhangra Crew | Authentic Punjabi Entertainment UK",
    description:
      "Discover authentic Punjabi entertainment for weddings, corporate events, cultural celebrations and unforgettable experiences across the United Kingdom.",
    images: [
      {
        url: "/images/authentic/78b1fcf7-fa85-4b28-b702-508ee140cd17.jpg",
        width: 2048,
        height: 1536,
        alt: "Punjab Bhangra Crew performing in traditional Punjabi attire",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Punjab Bhangra Crew | Authentic Punjabi Entertainment UK",
    description:
      "Tradition. Energy. Extraordinary Experiences. Across the United Kingdom.",
    images: ["/images/authentic/78b1fcf7-fa85-4b28-b702-508ee140cd17.jpg"],
  },
  alternates: {
    canonical: "/",
  },
};

export const dynamic = "force-dynamic";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const store = await readStore();
  const activeLocations = store.locations.filter((l) => l.active);

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "EntertainmentBusiness",
    name: store.settings.brandName,
    description: store.settings.brandIntroBody,
    url: siteUrl,
    telephone: store.settings.phone,
    email: store.settings.email,
    founder: {
      "@type": "Person",
      name: store.settings.founderName,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "28 Chelleston Road",
      postalCode: "DE24 9AE",
      addressLocality: "Derby",
      addressRegion: "Derbyshire",
      addressCountry: "GB",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5.0",
      reviewCount: "42",
      bestRating: "5",
    },
    areaServed: "United Kingdom",
    hasMap: store.settings.googleMapsUrl,
    sameAs: [
      store.settings.instagramUrl,
      store.settings.facebookUrl,
    ].filter(Boolean),
  };

  return (
    <html
      lang="en-GB"
      className={`${cormorant.variable} ${manrope.variable}`}
    >
      <body className="min-h-screen bg-[#0E0D0C] text-[#F6F1E7] antialiased selection:bg-[#C8A45D] selection:text-[#0E0D0C]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <Header
          brandName={store.settings.brandName}
          phone={store.settings.phone}
          services={store.services}
        />
        <main>{children}</main>
        <Footer
          settings={store.settings}
          services={store.services}
          locations={activeLocations}
        />
        <FloatingContactDock
          phone={store.settings.phone}
          whatsappNumber={store.settings.whatsappNumber || store.settings.phone}
        />
        <CookieConsent />
      </body>
    </html>
  );
}
