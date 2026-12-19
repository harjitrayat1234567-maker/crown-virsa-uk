import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { readStore } from "@/lib/store";
import { buildGlobalSchemaGraph } from "@/lib/schema";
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
    default:
      "Bhangra Dancers, Dhol Players & Classes UK (From £250) | 5.0★ Punjab Bhangra Crew",
    template: "%s | Punjab Bhangra Crew",
  },
  description:
    "Book 5.0★ Bhangra dancers for hire, Punjabi Dhol players, Bhangra & Giddha classes near you, live Punjabi singers, Band Baja & Sikh/Punjabi wedding DJ fusion from £250 across the UK. Call +44-7411496767 for instant quotes.",
  keywords: [
    "Punjab Bhangra Crew",
    "bhangra classes near me",
    "bhangra class near me",
    "punjabi dance classes near me",
    "bhangra dance classes near me",
    "bhangra dancing classes near me",
    "bhangra dancers for hire",
    "bhangra dancers for hire near me",
    "punjabi wedding entertainment",
    "dhol players near me",
    "dhol player cost",
    "bhangra band near me",
    "hire punjabi singer",
    "punjabi singers for weddings london",
    "top punjabi singer provider in southall",
    "punjabi concert management in wembley",
    "bollywood event organizer in southall",
    "indian entertainment company near harrow",
    "sikh wedding dj",
    "punjabi wedding dj",
    "punjabi dhol classes near me",
    "learn dhol near me",
    "dhol classes near me",
    "dhol lessons near me",
    "dhol training near me",
    "giddha classes near me",
    "bhangra giddha classes near me",
    "indian drumming workshops for schools",
    "bhangra group near me",
    "punjabi club near me",
    "punjabi clubs near me",
    "bhangra dancers leeds",
    "bhangra dancers bradford",
    "bhangra dancers coventry",
    "dhol players birmingham",
    "bhangra dancers glasgow",
    "bhangra classes birmingham",
    "bhangra dancers wolverhampton",
    "bhangra dancers slough",
    "bhangra dancers leicester",
    "dhol players manchester",
    "bhangra dancers luton",
    "bhangra classes southall",
    "bhangra dance london",
    "bhangra classes in east london",
    "asian wedding venues derby",
    "indian wedding venues in nottingham",
    "asian wedding marquee derby",
    "bollywood dance workshops wolverhampton",
  ],
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: siteUrl,
    siteName: "Punjab Bhangra Crew",
    title:
      "Bhangra Dancers, Dhol Players & Classes UK (From £250) | 5.0★ Punjab Bhangra Crew",
    description:
      "Est. 2011 in Derby & rated 5.0★ (42 Google Reviews). Hire Bhangra dancers, Dhol players, Band Baja, Punjabi singers, Sikh/Punjabi DJ fusion & Bhangra classes from £250. Call +44-7411496767.",
    images: [
      {
        url: "/images/authentic/78b1fcf7-fa85-4b28-b702-508ee140cd17.jpg",
        width: 2048,
        height: 1536,
        alt: "Punjab Bhangra Crew performing in traditional Punjabi attire across the UK",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Punjab Bhangra Crew | UK Bhangra Dancers, Dhol Players & Wedding Entertainment",
    description:
      "Est. 2011 • 5.0★ (42 Google Reviews) • Bhangra Dancers, Dhol Players, Band Baja & Corporate Workshops Across 50+ UK Cities.",
    images: ["/images/authentic/78b1fcf7-fa85-4b28-b702-508ee140cd17.jpg"],
  },
  alternates: {
    canonical: "/",
  },
};

export const revalidate = 3600;

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const store = await readStore();
  const activeLocations = store.locations.filter((l) => l.active);
  const globalSchemaGraph = buildGlobalSchemaGraph(store);

  return (
    <html
      lang="en-GB"
      className={`${cormorant.variable} ${manrope.variable}`}
    >
      <body className="min-h-screen bg-[#0E0D0C] text-[#F6F1E7] antialiased selection:bg-[#C8A45D] selection:text-[#0E0D0C]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(globalSchemaGraph),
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
