import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { readStore } from "@/lib/store";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileStickyCTA } from "@/components/MobileStickyCTA";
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
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.crownandvirsa.co.uk";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Crown & Virsa | Luxury Punjabi Entertainment Agency UK",
    template: "%s | Crown & Virsa UK",
  },
  description:
    "Premier British luxury Punjabi entertainment agency. Book professional dhol players, Bhangra dancers, live singers, Band Baja, and corporate workshops across London and the UK.",
  keywords: [
    "Dhol Players UK",
    "Dhol Players London",
    "Bhangra Classes UK",
    "Bhangra Workshops UK",
    "Corporate Bhangra Workshops",
    "Punjabi Wedding Entertainment UK",
    "Indian Wedding Entertainment London",
    "Live Punjabi Singers UK",
    "Wedding Band Baja UK",
    "Asian Wedding Entertainment UK",
    "Corporate Entertainment UK",
  ],
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: siteUrl,
    siteName: "Crown & Virsa",
    title: "Crown & Virsa | Luxury Punjabi Entertainment Agency UK",
    description:
      "Bringing the vibrant energy of Punjabi culture to weddings, corporate events and celebrations across the United Kingdom.",
    images: [
      {
        url: "/images/hero-luxury-dhol.jpg",
        width: 1408,
        height: 768,
        alt: "Crown & Virsa — Luxury Punjabi Entertainment in London",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Crown & Virsa | Luxury Punjabi Entertainment UK",
    description:
      "Extraordinary Entertainment. Unforgettable Experiences. Across London and the UK.",
    images: ["/images/hero-luxury-dhol.jpg"],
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
    areaServed: "United Kingdom",
    address: {
      "@type": "PostalAddress",
      addressCountry: "GB",
      addressLocality: "London",
    },
    sameAs: [
      store.settings.instagramUrl,
      store.settings.youtubeUrl,
      store.settings.linkedinUrl,
    ].filter(Boolean),
  };

  return (
    <html
      lang="en-GB"
      className={`${cormorant.variable} ${manrope.variable}`}
    >
      <body className="min-h-screen bg-[#0B0B0D] text-[#F8F5EE] antialiased selection:bg-[#D4AF37] selection:text-[#0B0B0D]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <Header
          brandName={store.settings.brandName}
          services={store.services}
        />
        <main className="pb-20 lg:pb-0">{children}</main>
        <Footer
          settings={store.settings}
          services={store.services}
          locations={activeLocations}
        />
        <MobileStickyCTA />
        <CookieConsent />
      </body>
    </html>
  );
}
