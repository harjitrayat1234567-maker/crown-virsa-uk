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
      "Punjab Bhangra Crew | UK Bhangra Dancers, Dhol Players & Wedding Entertainment",
    template: "%s | Punjab Bhangra Crew",
  },
  description:
    "Punjab Bhangra Crew (Est. 2011 in Derby, 5.0★ across 42 Google Reviews) — hire authentic Bhangra dancers, Punjabi Dhol players, Band Baja, live singers, weekly Derby Bhangra classes, and corporate Bhangra workshops across 50+ UK cities.",
  keywords: [
    "Punjab Bhangra Crew",
    "Bhangra Dancers UK",
    "Dhol Players UK",
    "Dhol Players Derby",
    "Wedding Dhol Players UK",
    "Corporate Bhangra Workshops UK",
    "Bhangra Classes Derby",
    "Band Baja UK",
    "Punjabi Wedding Entertainment UK",
    "Asian Wedding Entertainment UK",
    "Jaggo and Boliyan UK",
    "Live Punjabi Singers UK",
  ],
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: siteUrl,
    siteName: "Punjab Bhangra Crew",
    title:
      "Punjab Bhangra Crew | UK Bhangra Dancers, Punjabi Dhol Players & Wedding Entertainment",
    description:
      "Est. 2011 in Derby & rated 5.0★ (42 Google Reviews). Book Bhangra dance troupes, live Dhol players, Band Baja, Punjabi vocalists, and corporate Bhangra workshops across the UK.",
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

export const dynamic = "force-dynamic";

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
