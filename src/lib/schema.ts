import { SiteStore } from "@/types";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.punjabbhangracrew.com";

export function buildGlobalSchemaGraph(store: SiteStore) {
  const { settings, services, testimonials, locations } = store;
  const activeCities = locations.filter((l) => l.active);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: settings.brandName,
        alternateName: "PunjabBhangraCrew.com",
        description:
          "Authentic Punjabi Bhangra dancers, professional Dhol players, Band Baja, live Punjabi singers, weekly Derby Bhangra classes, and corporate Bhangra workshops across the United Kingdom.",
        inLanguage: "en-GB",
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": [
          "EntertainmentBusiness",
          "PerformingGroup",
          "LocalBusiness",
        ],
        "@id": `${SITE_URL}/#organization`,
        name: settings.brandName,
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/images/pbc-logo.png`,
        },
        image: `${SITE_URL}/images/authentic/78b1fcf7-fa85-4b28-b702-508ee140cd17.jpg`,
        description: settings.brandIntroBody,
        foundingDate: "2011",
        founder: {
          "@type": "Person",
          name: settings.founderName,
          jobTitle: "Founder & Lead Bhangra Director",
        },
        slogan:
          "UK Bhangra Dancers, Punjabi Dhol Players & Cultural Entertainment Since 2011",
        telephone: "+447411496767",
        email: settings.email,
        priceRange: "££",
        address: {
          "@type": "PostalAddress",
          streetAddress: "28 Chelleston Road",
          addressLocality: "Derby",
          addressRegion: "Derbyshire",
          postalCode: "DE24 9AE",
          addressCountry: "GB",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 52.8837,
          longitude: -1.4426,
        },
        hasMap: settings.googleMapsUrl,
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: "+44-7411-496767",
            contactType: "bookings and customer support",
            email: settings.email,
            areaServed: "GB",
            availableLanguage: ["English", "Punjabi", "Hindi"],
          },
        ],
        knowsAbout: [
          "Punjabi Dhol Players",
          "Bhangra Dance Performances",
          "Corporate Bhangra Workshops",
          "Bhangra Dance Classes Derby",
          "Indian Wedding Band Baja",
          "Baraat & Milni Processions",
          "Punjabi Jaggo & Boliyan Entertainment",
          "Live Punjabi & Sufi Singers",
          "Asian Wedding Entertainment UK",
          "Diwali & Vaisakhi Corporate Entertainment",
          "DJ and Live Dhol Fusion",
        ],
        areaServed: [
          { "@type": "Country", name: "United Kingdom" },
          ...activeCities.map((loc) => ({
            "@type": "City",
            name: loc.city,
          })),
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Punjab Bhangra Crew UK Entertainment Services",
          itemListElement: services.map((srv) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: srv.title,
              description: srv.seoDescription,
              url: `${SITE_URL}/services/${srv.slug}`,
            },
          })),
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "5.0",
          reviewCount: "42",
          bestRating: "5",
          worstRating: "1",
        },
        review: testimonials.slice(0, 10).map((t) => ({
          "@type": "Review",
          author: {
            "@type": "Person",
            name: t.clientName,
          },
          reviewRating: {
            "@type": "Rating",
            ratingValue: "5",
            bestRating: "5",
          },
          reviewBody: t.quote,
        })),
        sameAs: [
          settings.instagramUrl,
          settings.googleMapsUrl,
          settings.facebookUrl,
        ].filter(Boolean),
      },
    ],
  };
}

export function buildBreadcrumbSchema(
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function buildVideoGallerySchema() {
  const videos = [
    {
      name: "Punjab Bhangra Crew — Live Bhangra Stage Performance UK",
      description:
        "Authentic live Bhangra dance troupe performance with traditional Punjabi costumes and dhol energy in the United Kingdom.",
      thumbnailUrl: `${SITE_URL}/images/drive/thumb-bhangra-performances.jpg`,
      contentUrl: `${SITE_URL}/videos/drive/bhangra-performances.mp4`,
    },
    {
      name: "Punjab Bhangra Crew — Live Punjabi Dhol Players & Rhythm UK",
      description:
        "Live acoustic Punjabi dhol drumming and Bhangra celebration showcase for UK weddings and events.",
      thumbnailUrl: `${SITE_URL}/images/drive/thumb-dhol-players.jpg`,
      contentUrl: `${SITE_URL}/videos/drive/dhol-players.mp4`,
    },
    {
      name: "Punjab Bhangra Crew — Traditional Band Baja & Baraat Procession UK",
      description:
        "Outdoor brass Band Baja and Dhol Baraat arrival for UK weddings.",
      thumbnailUrl: `${SITE_URL}/images/drive/thumb-band-baja.jpg`,
      contentUrl: `${SITE_URL}/videos/drive/band-baja.mp4`,
    },
    {
      name: "Punjab Bhangra Crew — Interactive Bhangra Workshop & Event Energy",
      description:
        "Interactive group Bhangra workshop and live cultural entertainment in the United Kingdom.",
      thumbnailUrl: `${SITE_URL}/images/drive/thumb-bhangra-workshops.jpg`,
      contentUrl: `${SITE_URL}/videos/drive/bhangra-workshops.mp4`,
    },
    {
      name: "Punjab Bhangra Crew — Weekly Derby Bhangra Dance Classes",
      description:
        "Studio Bhangra dance class session for adults, beginners and children in Derby, UK.",
      thumbnailUrl: `${SITE_URL}/images/drive/thumb-bhangra-classes.jpg`,
      contentUrl: `${SITE_URL}/videos/drive/bhangra-classes.mp4`,
    },
    {
      name: "Punjab Bhangra Crew — Live Punjabi Singing & Folk Vocals UK",
      description:
        "Live Punjabi folk and celebratory singing performance with Tumbi and Dhol in the United Kingdom.",
      thumbnailUrl: `${SITE_URL}/images/drive/thumb-live-singing-showcase.jpg`,
      contentUrl: `${SITE_URL}/videos/drive/live-singing-showcase.mp4`,
    },
  ];

  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Punjab Bhangra Crew Live Performance Videos",
    itemListElement: videos.map((v, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "VideoObject",
        name: v.name,
        description: v.description,
        thumbnailUrl: v.thumbnailUrl,
        contentUrl: v.contentUrl,
        uploadDate: "2026-10-01T12:00:00+00:00",
      },
    })),
  };
}
