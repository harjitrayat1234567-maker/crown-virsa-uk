import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, MapPin, Phone } from "lucide-react";
import { readStore } from "@/lib/store";
import { buildBreadcrumbSchema, SITE_URL } from "@/lib/schema";
import { formatGbp } from "@/lib/validation";
import { FAQAccordion } from "@/components/FAQAccordion";
import { Reveal } from "@/components/MotionPrimitives";
import { ServiceSlug } from "@/types";

export const dynamic = "force-dynamic";

const SERVICE_SIZING_TABLES: Record<
  ServiceSlug,
  {
    caption: string;
    rows: {
      scale: string;
      lineup: string;
      format: string;
      guideGbp: string;
    }[];
  }
> = {
  "dhol-players": {
    caption:
      "UK Dhol Player Ensemble Sizing & Guide Pricing by Guest Count and Venue Type",
    rows: [
      {
        scale: "50–120 Guests (Intimate Reception, Jaggo or Surprise Entrance)",
        lineup: "1 Professional Dhol Player",
        format: "15–20 min Grand Entrance + Live DJ Dancefloor Set",
        guideGbp: "From £250",
      },
      {
        scale: "120–280 Guests (Hotel Ballroom Wedding, Baraat or Gala Opening)",
        lineup: "2 Synchronised Dhol Players",
        format: "Call-and-response Baraat / Couple Entrance + DJ Fusion Sets",
        guideGbp: "From £450",
      },
      {
        scale: "280–500+ Guests (Country Estate Baraat, Milni & Grand Banquet)",
        lineup: "4 Dhol Players (Full Ensemble)",
        format: "Morning Baraat & Milni Fanfare + Evening Reception Takeover",
        guideGbp: "From £850",
      },
    ],
  },
  "bhangra-performances": {
    caption:
      "UK Bhangra Dance Troupe Sizing & Guide Pricing by Stage & Audience Size",
    rows: [
      {
        scale: "Up to 150 Guests (Boutique Hotel Reception, Sangeet or Dinner)",
        lineup: "4 Bhangra Dancers in Traditional Wardis",
        format: "10–12 min Choreographed Stage Show + Guest Dancefloor Invite",
        guideGbp: "From £250",
      },
      {
        scale: "150–350 Guests (Grand Wedding Reception or Corporate Awards)",
        lineup: "6 Bhangra Dancers + 1–2 Live Dhol Players",
        format: "VIP / Couple Entrance + High-Impact Set + Interactive Finale",
        guideGbp: "From £950",
      },
      {
        scale: "350+ Guests (Festival Main Stage, Arena Gala or Multi-Set Day)",
        lineup: "8–12+ Bhangra Performers + Live Dhol Section",
        format: "Multi-formation Headline Production Tailored to Stage Specs",
        guideGbp: "From £1,450",
      },
    ],
  },
  "bhangra-workshops": {
    caption:
      "Corporate, DEI & Educational Bhangra Workshop Formats & Guide UK Pricing",
    rows: [
      {
        scale: "10–40 Participants (Office Atrium, Away Day or Conference Room)",
        lineup: "Lead Workshop Facilitator + Assistant",
        format: "30–60 min Cultural Intro, Step Breakdown & Group Routine",
        guideGbp: "From £250",
      },
      {
        scale: "40–150+ Delegates (Diwali Celebration, Conference or Town Hall)",
        lineup: "Workshop Facilitators + Live Punjabi Dhol Player",
        format: "45–90 min Live Dhol Rhythm Demo + Interactive All-Staff Finale",
        guideGbp: "From £890",
      },
      {
        scale: "Schools, Colleges & Universities (Multi-Class Enrichment Day)",
        lineup: "Specialist Cultural Dance Educator (+ Optional Dhol)",
        format: "Sequential Key-Stage / Society Sessions Across Timetable",
        guideGbp: "From £450",
      },
    ],
  },
  "bhangra-classes": {
    caption:
      "Derby Weekly Bhangra Classes & Private UK Wedding Choreography Options",
    rows: [
      {
        scale: "Weekly Community Session (Derby HQ — Adults, Beginners & Kids)",
        lineup: "Led by Harjit Singh & Punjab Bhangra Crew",
        format:
          "Tuesday Weekly Group Session: Baithkan, Dhamal, Footwork & Fitness",
        guideGbp: "Enquire via WhatsApp",
      },
      {
        scale: "1-to-1, Couple First Dance or Small Family Coaching",
        lineup: "Dedicated Bhangra Choreographer",
        format: "60–90 min Custom Song Breakdown, Posture & Musical Timing",
        guideGbp: "From £250",
      },
      {
        scale: "Bridal Party & Family Sangeet / Jaggo Routine Block",
        lineup: "Lead Choreographer (Studio, Home or Hybrid Zoom)",
        format: "Multi-Session Routine, Stage Entrances & Practice Video Notes",
        guideGbp: "From £490",
      },
    ],
  },
  "band-baja": {
    caption:
      "Traditional UK Wedding Band Baja & Baraat Procession Ensemble Guide",
    rows: [
      {
        scale: "Intimate-to-Medium Groom Baraat & Gurdwara / Hotel Forecourt",
        lineup: "Heritage Band Baja (Brass Musicians + Dhol Players)",
        format: "45–60 min 100% Mobile Acoustic Procession & Milni Fanfare",
        guideGbp: "From £250",
      },
      {
        scale: "Country Manor Driveway & Grand Estate Baraat Arrival",
        lineup: "Expanded Brass Horn Section + Synchronised Dhol Players",
        format: "60–90 min Full Processional Route + Ceremonial Welcome",
        guideGbp: "From £1,350",
      },
      {
        scale: "Royal Baraat Showstopper (Brass, Dhol & Live Bhangra Dancers)",
        lineup: "Full Band Baja Ensemble + Costumed Bhangra Troupe",
        format: "Procession + Choreographed Courtyard Showcase + Reception Option",
        guideGbp: "From £2,100",
      },
    ],
  },
  "live-singing": {
    caption:
      "Live Punjabi, Folk & Sufi Vocal Entertainment Packages Across the UK",
    rows: [
      {
        scale: "Drinks Reception, Mehndi Night or Intimate Private Dinner",
        lineup: "Lead Punjabi / Sufi Vocalist + Acoustic Accompanist",
        format: "2 x 45 min Soulful Folk, Sufi & Unplugged Celebratory Sets",
        guideGbp: "From £250",
      },
      {
        scale: "Sangeet, Jaggo Night or Wedding Reception Headline Set",
        lineup: "Lead Punjabi Vocalist + Live Dhol Percussionist",
        format: "High-Energy Anthems, Boliyan, Couple Dedication & DJ Handover",
        guideGbp: "From £750",
      },
      {
        scale: "Large Ballroom Reception, Concert Gala or Festival Stage",
        lineup: "Lead Vocalist + Full Live Musical Band & Dhol",
        format: "Full Evening Live Concert Programme with Stage Sound Liaison",
        guideGbp: "From £1,450",
      },
    ],
  },
};

const FEATURED_SERVICE_CITIES = [
  { slug: "derby", name: "Derby (HQ)" },
  { slug: "nottingham", name: "Nottingham" },
  { slug: "leicester", name: "Leicester" },
  { slug: "birmingham", name: "Birmingham" },
  { slug: "burton-upon-trent", name: "Burton upon Trent" },
  { slug: "stoke-on-trent", name: "Stoke-on-Trent" },
  { slug: "london", name: "London" },
  { slug: "southall", name: "Southall" },
  { slug: "wembley", name: "Wembley" },
  { slug: "slough", name: "Slough" },
  { slug: "manchester", name: "Manchester" },
  { slug: "leeds", name: "Leeds" },
  { slug: "bradford", name: "Bradford" },
  { slug: "coventry", name: "Coventry" },
  { slug: "wolverhampton", name: "Wolverhampton" },
  { slug: "milton-keynes", name: "Milton Keynes" },
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const store = await readStore();
  const service = store.services.find((s) => s.slug === slug);
  if (!service) return {};

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    keywords: service.keywords,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: service.seoTitle,
      description: service.seoDescription,
      images: [{ url: service.heroImage, alt: service.heroAlt }],
    },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const store = await readStore();
  const service = store.services.find((s) => s.slug === slug);
  if (!service) notFound();

  const relatedServices = store.services
    .filter((s) => s.slug !== slug)
    .slice(0, 3);

  const serviceGallery = store.gallery.filter((g) => {
    if (slug === "dhol-players") return g.category === "Dhol Performances";
    if (slug === "bhangra-classes") return g.category === "Bhangra Classes";
    if (slug === "bhangra-workshops") return g.category === "Workshops";
    if (slug === "live-singing") return g.category === "Live Singing";
    if (slug === "bhangra-performances")
      return g.category === "Bhangra Performances";
    if (slug === "band-baja") return g.category === "Band Baja";
    return false;
  });

  const serviceVideoMap: Record<string, { src: string; poster: string }> = {
    "dhol-players": {
      src: "/videos/drive/dhol-players.mp4",
      poster: "/images/drive/thumb-dhol-players.jpg",
    },
    "bhangra-performances": {
      src: "/videos/drive/bhangra-performances.mp4",
      poster: "/images/drive/thumb-bhangra-performances.jpg",
    },
    "bhangra-workshops": {
      src: "/videos/drive/bhangra-workshops.mp4",
      poster: "/images/drive/thumb-bhangra-workshops.jpg",
    },
    "band-baja": {
      src: "/videos/drive/band-baja.mp4",
      poster: "/images/drive/thumb-band-baja.jpg",
    },
    "bhangra-classes": {
      src: "/videos/drive/bhangra-classes.mp4",
      poster: "/images/drive/thumb-bhangra-classes.jpg",
    },
    "live-singing": {
      src: "/videos/drive/live-singing-showcase.mp4",
      poster: "/images/drive/thumb-live-singing-showcase.jpg",
    },
  };

  const serviceVideo = serviceVideoMap[slug];
  const sizingTable = SERVICE_SIZING_TABLES[service.slug];
  const minPrice = Math.min(...service.packages.map((p) => p.priceFromGbp));
  const telHref = `tel:${store.settings.phone.replace(/[^+\d]/g, "")}`;

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: service.title, path: `/services/${service.slug}` },
  ]);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/services/${service.slug}#service`,
    name: service.title,
    description: service.seoDescription,
    url: `${SITE_URL}/services/${service.slug}`,
    provider: {
      "@id": `${SITE_URL}/#organization`,
    },
    areaServed: {
      "@type": "Country",
      name: "United Kingdom",
    },
    offers: service.packages.map((pkg) => ({
      "@type": "Offer",
      name: pkg.name,
      description: pkg.summary,
      priceCurrency: "GBP",
      price: String(pkg.priceFromGbp),
      url: `${SITE_URL}/book?service=${service.slug}`,
    })),
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((f) => ({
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Dark Luxury Split Hero (#0E0D0C) */}
      <section className="bg-[#0E0D0C] pt-28 pb-16 text-[#F6F1E7] sm:pt-32 sm:pb-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-10">
          <div className="lg:col-span-6">
            <p className="eyebrow text-[#C8A45D]">
              Punjab Bhangra Crew &bull; Est. 2011 in Derby &bull; UK Service
            </p>
            <h1 className="display-hero mt-3 text-[#F6F1E7]">
              {service.title}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#F6F1E7]/80 sm:text-lg">
              {service.intro}
            </p>

            {/* Quotable Service Micro-Facts */}
            <dl className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-white/10 bg-[#171513] px-3.5 py-3">
                <dt className="text-[10px] uppercase tracking-[0.14em] text-[#F6F1E7]/60">
                  Guide Price
                </dt>
                <dd className="mt-1 font-editorial text-2xl text-[#C8A45D]">
                  From {formatGbp(minPrice)}
                </dd>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#171513] px-3.5 py-3">
                <dt className="text-[10px] uppercase tracking-[0.14em] text-[#F6F1E7]/60">
                  Google Reviews
                </dt>
                <dd className="mt-1 font-editorial text-2xl text-[#C8A45D]">
                  5.0 ★ (42)
                </dd>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#171513] px-3.5 py-3">
                <dt className="text-[10px] uppercase tracking-[0.14em] text-[#F6F1E7]/60">
                  Established
                </dt>
                <dd className="mt-1 font-editorial text-2xl text-[#C8A45D]">
                  Since 2011
                </dd>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#171513] px-3.5 py-3">
                <dt className="text-[10px] uppercase tracking-[0.14em] text-[#F6F1E7]/60">
                  UK Coverage
                </dt>
                <dd className="mt-1 font-editorial text-2xl text-[#C8A45D]">
                  50+ Cities
                </dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link
                href={`/book?service=${service.slug}`}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#C8A45D] px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#0E0D0C] transition-colors hover:bg-[#dcc084]"
              >
                Enquire for {service.shortTitle}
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
                  `Hi Punjab Bhangra Crew, I would like a quote for ${service.title} (from £250).`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-emerald-400/50 bg-emerald-500/10 px-6 py-3 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/20"
              >
                WhatsApp Direct
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[3/2] overflow-hidden rounded-2xl border border-[#C8A45D]/30 bg-[#171513] editorial-shadow">
              <Image
                src={service.heroImage}
                alt={service.heroAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                style={
                  service.heroObjectPosition
                    ? { objectPosition: service.heroObjectPosition }
                    : undefined
                }
              />
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Service Content & Suitable Occasions (#171513) */}
      <section className="border-y border-white/10 bg-[#171513] py-16 text-[#F6F1E7] sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow text-[#C8A45D]">About This Service</p>
              <h2 className="display-section mt-3 text-[#F6F1E7]">
                {service.tagline}
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#F6F1E7]/75">
                {service.description.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>

              <div className="mt-10 border-t border-white/15 pt-8">
                <p className="eyebrow text-[#C8A45D]">
                  Customer Benefits &amp; Standards
                </p>
                <ul className="mt-4 space-y-3">
                  {service.whatToExpect.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-[#F6F1E7] sm:text-base"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#C8A45D]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/10 bg-[#0E0D0C] p-7 editorial-shadow">
              <p className="eyebrow text-[#C8A45D]">Suitable Event Types</p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#F6F1E7]">
                {service.suitableEvents.map((ev) => (
                  <li
                    key={ev}
                    className="border-b border-white/10 pb-2.5 last:border-0"
                  >
                    {ev}
                  </li>
                ))}
              </ul>

              <p className="eyebrow mt-8 text-[#C8A45D]">
                Performance &amp; Session Formats
              </p>
              <div className="mt-4 space-y-3.5">
                {service.performanceOptions.map((opt) => (
                  <div
                    key={opt.title}
                    className="rounded-xl border border-[#C8A45D]/25 bg-[#171513] p-4"
                  >
                    <p className="font-editorial text-xl text-[#F6F1E7]">
                      {opt.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#F6F1E7]/75">
                      {opt.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Semantic Ensemble Sizing & Guide Pricing Table + Packages (#0E0D0C) */}
      <section className="bg-[#0E0D0C] py-16 text-[#F6F1E7] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          {sizingTable && (
            <div className="mb-14">
              <p className="eyebrow text-[#C8A45D]">
                Ensemble Sizing &amp; UK Pricing Guide
              </p>
              <h2 className="display-section mt-2 text-[#F6F1E7]">
                How Many Performers Do You Need?
              </h2>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#F6F1E7]/75 sm:text-base">
                Use this quick UK comparison table to match your guest count,
                room acoustics, and running order to the right{" "}
                {service.shortTitle.toLowerCase()} lineup.
              </p>

              <div className="mt-6 overflow-x-auto rounded-2xl border border-white/12 bg-[#171513]">
                <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                  <caption className="sr-only">{sizingTable.caption}</caption>
                  <thead>
                    <tr className="border-b border-white/12 bg-[#0E0D0C]/70 text-xs uppercase tracking-[0.14em] text-[#C8A45D]">
                      <th className="px-5 py-4 font-semibold">
                        Event Scale / Audience
                      </th>
                      <th className="px-5 py-4 font-semibold">
                        Recommended Lineup
                      </th>
                      <th className="px-5 py-4 font-semibold">
                        Typical Format &amp; Cues
                      </th>
                      <th className="px-5 py-4 font-semibold">
                        Guide UK Price
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {sizingTable.rows.map((row) => (
                      <tr
                        key={row.scale}
                        className="transition-colors hover:bg-white/[0.02]"
                      >
                        <td className="px-5 py-4 font-medium text-[#F6F1E7]">
                          {row.scale}
                        </td>
                        <td className="px-5 py-4 text-[#F6F1E7]/85">
                          {row.lineup}
                        </td>
                        <td className="px-5 py-4 text-[#F6F1E7]/75">
                          {row.format}
                        </td>
                        <td className="px-5 py-4 font-semibold text-[#C8A45D]">
                          {row.guideGbp}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="eyebrow text-[#C8A45D]">Tailored Quotations</p>
              <h2 className="display-section mt-2 text-[#F6F1E7]">
                Packages &amp; Direct WhatsApp Booking
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#F6F1E7]/75 sm:text-base">
                Every event has its own schedule, venue layout, and travel
                distance from our Derby (DE24) base. Final availability, cast
                size, and fixed GBP pricing are confirmed directly with you via
                our 5-step WhatsApp booking brief.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
                {service.packages.map((pkg) => (
                  <div
                    key={pkg.id}
                    className={`flex flex-col justify-between rounded-2xl border p-5 ${
                      pkg.popular
                        ? "border-[#C8A45D]/60 bg-[#171513]"
                        : "border-white/10 bg-[#171513]"
                    }`}
                  >
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C8A45D]">
                        From {formatGbp(pkg.priceFromGbp)}
                      </p>
                      <h3 className="mt-1 font-editorial text-2xl text-[#F6F1E7]">
                        {pkg.name}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#F6F1E7]/75">
                        {pkg.summary}
                      </p>
                      <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-3 text-xs text-[#F6F1E7]">
                        {pkg.includes.map((inc) => (
                          <li key={inc}>&bull; {inc}</li>
                        ))}
                      </ul>
                    </div>
                    <Link
                      href={`/book?service=${service.slug}`}
                      className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-[#C8A45D] hover:underline"
                    >
                      Request Quote
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            {serviceVideo && (
              <div className="lg:col-span-5">
                <p className="eyebrow mb-3 text-[#C8A45D]">
                  Live Audio Performance Preview
                </p>
                <div className="overflow-hidden rounded-2xl border border-[#C8A45D]/30 bg-[#0E0D0C] editorial-shadow">
                  <video
                    src={serviceVideo.src}
                    poster={serviceVideo.poster}
                    controls
                    playsInline
                    preload="metadata"
                    className="mx-auto aspect-[9/16] max-h-[520px] w-full object-contain"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Relevant Photography & FAQs (#171513) */}
      <section className="border-y border-white/10 bg-[#171513] py-16 text-[#F6F1E7] sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10">
          {serviceGallery.length > 0 && (
            <div className="mb-14">
              <p className="eyebrow text-[#C8A45D]">Authentic Photography</p>
              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {serviceGallery.slice(0, 4).map((g) => (
                  <div
                    key={g.id}
                    className="relative aspect-[3/2] overflow-hidden rounded-2xl border border-white/10"
                  >
                    <Image
                      src={g.src}
                      alt={g.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                      style={
                        g.objectPosition
                          ? { objectPosition: g.objectPosition }
                          : undefined
                      }
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          <p className="eyebrow text-[#C8A45D]">Service Questions</p>
          <h2 className="display-section mt-2 mb-8 text-[#F6F1E7]">
            {service.shortTitle} FAQs
          </h2>
          <FAQAccordion items={service.faqs} theme="dark" />
        </div>
      </section>

      {/* UK Cities Covered + Related Services (#0E0D0C) */}
      <section className="bg-[#0E0D0C] py-16 text-[#F6F1E7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="mb-14 rounded-3xl border border-white/10 bg-[#171513] p-7 sm:p-9">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="eyebrow text-[#C8A45D]">Nationwide UK Dispatch</p>
                <h2 className="mt-2 font-editorial text-3xl text-[#F6F1E7]">
                  Book {service.shortTitle} Across the UK
                </h2>
              </div>
              <Link
                href="/locations"
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#C8A45D] hover:underline"
              >
                All 50+ UK Cities
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {FEATURED_SERVICE_CITIES.map((c) => (
                <Link
                  key={c.slug}
                  href={`/locations/${c.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0E0D0C] px-3.5 py-1.5 text-xs text-[#F6F1E7]/85 transition-colors hover:border-[#C8A45D] hover:text-[#C8A45D]"
                >
                  <MapPin className="h-3 w-3 text-[#C8A45D]" />
                  {c.name}
                </Link>
              ))}
            </div>
          </div>

          <p className="eyebrow text-[#C8A45D]">Combine With</p>
          <h2 className="display-section mt-2 text-[#F6F1E7]">
            Related Entertainment Services
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedServices.map((rel) => (
              <Link
                key={rel.slug}
                href={`/services/${rel.slug}`}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-[#171513] transition-colors hover:border-[#C8A45D]"
              >
                <div className="relative aspect-[3/2]">
                  <Image
                    src={rel.heroImage}
                    alt={rel.heroAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    style={
                      rel.heroObjectPosition
                        ? { objectPosition: rel.heroObjectPosition }
                        : undefined
                    }
                  />
                </div>
                <div className="p-5">
                  <p className="font-editorial text-2xl text-[#F6F1E7] group-hover:text-[#C8A45D]">
                    {rel.title}
                  </p>
                  <p className="mt-1.5 text-xs text-[#F6F1E7]/75">
                    {rel.tagline}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
