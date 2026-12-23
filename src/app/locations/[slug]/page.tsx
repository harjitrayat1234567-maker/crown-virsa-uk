import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  MapPin,
  Phone,
} from "lucide-react";
import { readStore } from "@/lib/store";
import { buildBreadcrumbSchema, SITE_URL } from "@/lib/schema";
import { formatGbp } from "@/lib/validation";
import { FAQAccordion } from "@/components/FAQAccordion";
import { GoogleReviewsSection } from "@/components/GoogleReviewsSection";

export const revalidate = 3600;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const store = await readStore();
  const loc = store.locations.find((l) => l.slug === slug && l.active);
  if (!loc) return {};
  return {
    title: loc.seoTitle,
    description: loc.seoDescription,
    keywords: [
      ...(loc.extraKeywords || []),
      `Dhol Players ${loc.city}`,
      `Bhangra Dancers ${loc.city}`,
      `Bhangra Classes ${loc.city}`,
      `Asian Wedding Entertainment ${loc.city}`,
      `Band Baja ${loc.city}`,
      `Corporate Bhangra Workshop ${loc.city}`,
      `Punjabi Entertainment ${loc.city}`,
    ],
    alternates: { canonical: `/locations/${loc.slug}` },
    openGraph: {
      title: loc.seoTitle,
      description: loc.seoDescription,
      images: [
        {
          url: "/images/authentic/78b1fcf7-fa85-4b28-b702-508ee140cd17.jpg",
          alt: `Punjab Bhangra Crew performing in ${loc.city}`,
        },
      ],
    },
  };
}

export default async function LocationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const store = await readStore();
  const loc = store.locations.find((l) => l.slug === slug && l.active);
  if (!loc) notFound();

  const telHref = `tel:${store.settings.phone.replace(/[^+\d]/g, "")}`;

  const nearbyLocations = (loc.nearbySlugs || [])
    .map((ns) => store.locations.find((l) => l.slug === ns && l.active))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const fallbackNearby =
    nearbyLocations.length > 0
      ? nearbyLocations
      : store.locations
          .filter((l) => l.active && l.slug !== loc.slug)
          .slice(0, 5);

  const cityFaqs =
    loc.faqs && loc.faqs.length > 0
      ? loc.faqs
      : [
          {
            question: `How do I book Punjab Bhangra Crew in ${loc.city}?`,
            answer: `Complete our 5-step WhatsApp booking brief at punjabbhangracrew.com/book or call +44-7411496767 to confirm date availability and fixed GBP pricing for ${loc.city}.`,
          },
        ];

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "UK Locations", path: "/locations" },
    { name: loc.city, path: `/locations/${loc.slug}` },
  ]);

  const localServiceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/locations/${loc.slug}#service`,
    name: `Bhangra Dancers, Punjabi Dhol Players & Wedding Entertainment in ${loc.city}`,
    description: loc.seoDescription,
    url: `${SITE_URL}/locations/${loc.slug}`,
    provider: {
      "@id": `${SITE_URL}/#organization`,
    },
    areaServed: [
      {
        "@type": "City",
        name: loc.city,
      },
      ...(loc.suburbs || []).map((sub) => ({
        "@type": "Place",
        name: `${sub}, ${loc.city}`,
      })),
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: cityFaqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localServiceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* 1. City Hero + Quotable Micro-Stats (#0E0D0C) */}
      <section className="bg-[#0E0D0C] pt-28 pb-16 text-[#F6F1E7] sm:pt-32 sm:pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#C8A45D]">
            <MapPin className="h-4 w-4" />
            {loc.city} &bull; {loc.region} &bull; Est. 2011
          </p>
          <h1 className="display-hero mt-4 text-[#F6F1E7]">{loc.headline}</h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#F6F1E7]/80 sm:text-lg">
            {loc.description}
          </p>

          {/* 4 Quotable City Micro-Stats */}
          <dl className="mt-8 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            <div className="rounded-2xl border border-white/10 bg-[#171513] px-4 py-3.5">
              <dt className="text-[10px] uppercase tracking-[0.14em] text-[#F6F1E7]/60">
                Established
              </dt>
              <dd className="mt-1 font-editorial text-2xl text-[#C8A45D]">
                Since 2011
              </dd>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#171513] px-4 py-3.5">
              <dt className="text-[10px] uppercase tracking-[0.14em] text-[#F6F1E7]/60">
                Google Reviews
              </dt>
              <dd className="mt-1 font-editorial text-2xl text-[#C8A45D]">
                5.0 ★ (42)
              </dd>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#171513] px-4 py-3.5">
              <dt className="text-[10px] uppercase tracking-[0.14em] text-[#F6F1E7]/60">
                Starting Price
              </dt>
              <dd className="mt-1 font-editorial text-2xl text-[#C8A45D]">
                From £250
              </dd>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#171513] px-4 py-3.5">
              <dt className="text-[10px] uppercase tracking-[0.14em] text-[#F6F1E7]/60">
                Lineup Scale
              </dt>
              <dd className="mt-1 font-editorial text-2xl text-[#C8A45D]">
                1–12+ Cast
              </dd>
            </div>
          </dl>

          <div className="mt-8 rounded-2xl border border-[#C8A45D]/35 bg-[#171513] p-7">
            <p className="eyebrow text-[#C8A45D]">
              Why Hosts in {loc.city} Book Punjab Bhangra Crew
            </p>
            <ul className="mt-4 space-y-3 text-sm text-[#F6F1E7] sm:text-base">
              {loc.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A45D]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 border-t border-white/10 pt-4 text-xs text-[#F6F1E7]/75">
              <strong className="text-[#C8A45D]">Dispatch &amp; Travel:</strong>{" "}
              {loc.travelNote}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3.5">
            <Link
              href={`/book?location=${encodeURIComponent(loc.city)}`}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#C8A45D] px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#0E0D0C] hover:bg-[#dcc084]"
            >
              Get Instant Quote ({loc.city})
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a
              href={telHref}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#C8A45D] bg-[#171513] px-6 py-3 text-xs font-semibold text-[#C8A45D] hover:bg-[#C8A45D] hover:text-[#0E0D0C]"
            >
              <Phone className="h-3.5 w-3.5" />
              Call {store.settings.phone}
            </a>
            <a
              href={`https://wa.me/447411496767?text=${encodeURIComponent(
                `Hi Punjab Bhangra Crew, I would like to enquire for ${loc.city} (from £250).`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-emerald-400/50 bg-emerald-500/10 px-6 py-3 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/20"
            >
              WhatsApp Direct
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <Link
              href="/locations"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/20 bg-[#171513] px-6 py-3 text-xs font-semibold text-[#F6F1E7] hover:border-[#C8A45D]"
            >
              All UK Locations
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Areas & Suburbs Covered + Popular Local Venues (#171513) */}
      {((loc.suburbs && loc.suburbs.length > 0) ||
        (loc.popularVenues && loc.popularVenues.length > 0)) && (
        <section className="border-y border-white/10 bg-[#171513] py-16 text-[#F6F1E7] sm:py-20">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
            {loc.suburbs && loc.suburbs.length > 0 && (
              <div className="lg:col-span-6">
                <p className="eyebrow text-[#C8A45D]">Hyper-Local Coverage</p>
                <h2 className="mt-2 font-editorial text-3xl text-[#F6F1E7]">
                  Areas &amp; Suburbs Covered Around {loc.city}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#F6F1E7]/75">
                  Our performers travel directly to homes (for Jaggo, Maiyan &amp;
                  groom departures), Gurdwaras, Mandirs, offices, schools, and
                  reception venues across every district of {loc.city}:
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {loc.suburbs.map((sub) => (
                    <span
                      key={sub}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0E0D0C] px-3.5 py-1.5 text-xs font-medium text-[#F6F1E7]/90"
                    >
                      <MapPin className="h-3 w-3 text-[#C8A45D]" />
                      {sub}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {loc.popularVenues && loc.popularVenues.length > 0 && (
              <div className="lg:col-span-6">
                <p className="eyebrow text-[#C8A45D]">Venue Compatibility</p>
                <h2 className="mt-2 font-editorial text-3xl text-[#F6F1E7]">
                  Popular Wedding &amp; Event Venues in {loc.city}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#F6F1E7]/75">
                  Our 100% mobile acoustic Dhol, Band Baja, and Bhangra setups
                  are tailored for major hotels, banqueting suites, and country
                  estates across {loc.city} and {loc.region}, including:
                </p>
                <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {loc.popularVenues.map((venue) => (
                    <li
                      key={venue}
                      className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-[#0E0D0C] p-3.5 text-xs text-[#F6F1E7]/90 sm:text-sm"
                    >
                      <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A45D]" />
                      <span>{venue}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 3. All 6 Services Available in {loc.city} (#0E0D0C) */}
      <section className="bg-[#0E0D0C] py-16 text-[#F6F1E7] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <p className="eyebrow text-[#C8A45D]">Available in {loc.city}</p>
          <h2 className="display-section mt-2 text-[#F6F1E7]">
            Services You Can Book in {loc.city}
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {store.services.map((srv) => {
              const startingGbp = Math.min(
                ...srv.packages.map((p) => p.priceFromGbp)
              );
              return (
                <Link
                  key={srv.slug}
                  href={`/services/${srv.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#171513] p-6 transition-colors hover:border-[#C8A45D]/60"
                >
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C8A45D]">
                      From {formatGbp(startingGbp)}
                    </p>
                    <h3 className="mt-1.5 font-editorial text-2xl text-[#F6F1E7] group-hover:text-[#C8A45D]">
                      {srv.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#F6F1E7]/75">
                      {srv.tagline}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#C8A45D]">
                    View {srv.shortTitle} Details
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Real Performance Photos, Live Audio Video & 5.0★ Reviews (#171513) */}
      <section className="border-t border-white/10 bg-[#171513] py-16 text-[#F6F1E7] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="eyebrow text-[#C8A45D]">
                Authentic UK Performances
              </p>
              <h2 className="display-section mt-2 text-[#F6F1E7]">
                See Punjab Bhangra Crew in Action
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#F6F1E7]/75 sm:text-base">
                Every {loc.city} booking includes traditional Punjabi wardis,
                live acoustic Dhol timing, and coordinated formations — never
                stock performers.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-4">
                {[
                  {
                    src: "/images/drive/dhol-crew-drums.jpg",
                    alt: `Punjab Bhangra Crew Dhol players available in ${loc.city}`,
                  },
                  {
                    src: "/images/drive/perf-diwali-stage-wide.jpg",
                    alt: `Live Bhangra dance troupe stage performance for ${loc.city} events`,
                  },
                  {
                    src: "/images/drive/band-baja-baraat-horse.jpg",
                    alt: `Traditional wedding Band Baja and Baraat in ${loc.city}`,
                  },
                  {
                    src: "/images/drive/workshop-london-ballroom.jpg",
                    alt: `Corporate and wedding Bhangra entertainment near ${loc.city}`,
                  },
                ].map((photo) => (
                  <div
                    key={photo.src}
                    className="relative aspect-[3/2] overflow-hidden rounded-2xl border border-white/10 bg-[#0E0D0C]"
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 768px) 50vw, 28vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <p className="eyebrow mb-3 text-[#C8A45D]">
                Live Audio Preview (With Sound)
              </p>
              <div className="overflow-hidden rounded-2xl border border-[#C8A45D]/35 bg-[#0E0D0C] editorial-shadow">
                <video
                  src="/videos/drive/bhangra-performances.mp4"
                  poster="/images/drive/thumb-bhangra-performances.jpg"
                  controls
                  playsInline
                  preload="none"
                  className="mx-auto aspect-[9/16] max-h-[480px] w-full object-contain"
                />
              </div>
            </div>
          </div>

          <GoogleReviewsSection
            initialReviews={store.testimonials}
            gmbUrl={
              store.settings.googleMapsUrl ||
              "https://maps.app.goo.gl/TU35cLSbDCaHLckX9"
            }
          />
        </div>
      </section>

      {/* 5. City-Specific FAQs (#0E0D0C) */}
      <section className="border-y border-white/10 bg-[#0E0D0C] py-16 text-[#F6F1E7] sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10">
          <p className="eyebrow text-[#C8A45D]">{loc.city} Booking Guide</p>
          <h2 className="display-section mt-2 mb-8 text-[#F6F1E7]">
            Frequently Asked Questions in {loc.city}
          </h2>
          <FAQAccordion items={cityFaqs} theme="dark" />
        </div>
      </section>

      {/* 5. Nearby Cities Internal Cluster Links (#0E0D0C) */}
      <section className="bg-[#0E0D0C] py-16 text-[#F6F1E7] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow text-[#C8A45D]">Regional Coverage</p>
              <h2 className="display-section mt-2 text-[#F6F1E7]">
                Also Serving Nearby Cities Around {loc.city}
              </h2>
            </div>
            <Link
              href="/locations"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#C8A45D] hover:underline"
            >
              View All {store.locations.filter((l) => l.active).length} UK Cities
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {fallbackNearby.map((near) => (
              <Link
                key={near.slug}
                href={`/locations/${near.slug}`}
                className="group rounded-2xl border border-white/10 bg-[#171513] p-5 transition-colors hover:border-[#C8A45D]"
              >
                <p className="text-[11px] font-medium text-[#C8A45D]">
                  {near.region}
                </p>
                <p className="mt-1 font-editorial text-2xl text-[#F6F1E7] group-hover:text-[#C8A45D]">
                  {near.city}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs text-[#F6F1E7]/70 group-hover:text-[#C8A45D]">
                  Explore {near.city}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
