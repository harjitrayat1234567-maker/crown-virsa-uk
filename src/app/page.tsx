import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, MapPin } from "lucide-react";
import { readStore } from "@/lib/store";
import { formatGbp } from "@/lib/validation";
import { HeroSection } from "@/components/HeroSection";
import { VideoReelsSection } from "@/components/VideoReelsSection";
import { Reveal, ParallaxFrame } from "@/components/MotionPrimitives";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const store = await readStore();
  const { settings, services, locations, testimonials } = store;
  const activeLocations = locations.filter((l) => l.active);

  return (
    <>
      {/* 1. Cinematic Hero */}
      <HeroSection
        headline={settings.heroHeadline}
        subheadline={settings.heroSubheadline}
      />

      {/* 2. Editorial Brand Manifesto (Alabaster Ivory) */}
      <section
        id="brand-intro"
        className="bg-[#F6F1E7] py-16 text-[#1A1816] sm:py-24 lg:py-28"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="eyebrow text-[#5B1824]">The Agency</p>
              <h2 className="display-section mt-3 text-[#1A1816]">
                {settings.brandIntroTitle}
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-[#5C564F] sm:text-base">
                {settings.brandIntroBody}
              </p>

              <div className="mt-8 grid grid-cols-2 gap-6 border-t border-[#1A1816]/15 pt-6">
                <div>
                  <p className="font-editorial text-2xl text-[#5B1824]">
                    Bespoke Wardrobe
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#5C564F] sm:text-sm">
                    Tailored black-tie, alabaster, and claret attire.
                  </p>
                </div>
                <div>
                  <p className="font-editorial text-2xl text-[#5B1824]">
                    UK Venue Ready
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#5C564F] sm:text-sm">
                    Insured, PAT-tested, with venue-specific RAMS.
                  </p>
                </div>
              </div>

              <div className="mt-7">
                <Link
                  href="/about"
                  className="inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#5B1824] hover:text-[#1A1816]"
                >
                  Read Our Story
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={0.1}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[#1A1816]/10 ivory-shadow">
                <ParallaxFrame className="h-full w-full">
                  <Image
                    src="/images/wedding-entrance.jpg"
                    alt="Luxury UK reception entrance flanked by British-Punjabi dhol players"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </ParallaxFrame>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Six Entertainment Disciplines — Horizontal Swipe on Mobile, Editorial Grid on Desktop */}
      <section
        id="services"
        className="bg-[#E7DFD1] py-16 text-[#1A1816] sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 border-b border-[#1A1816]/15 pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow text-[#5B1824]">Six Disciplines</p>
              <h2 className="display-section mt-2 text-[#1A1816]">
                Curated Entertainment
              </h2>
            </div>
            <p className="text-xs text-[#5C564F] lg:hidden">
              Swipe left to right to explore &rarr;
            </p>
            <p className="hidden max-w-md text-sm text-[#5C564F] lg:block">
              Select an individual discipline below to view full performance
              formats, bespoke GBP packages, and FAQs.
            </p>
          </div>

          <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 no-scrollbar lg:mt-12 lg:grid lg:grid-cols-3 lg:gap-7 lg:overflow-visible lg:pb-0">
            {services.map((service, index) => {
              const startingPrice = Math.min(
                ...service.packages.map((p) => p.priceFromGbp)
              );
              return (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="group flex w-[80vw] max-w-[330px] shrink-0 snap-start flex-col overflow-hidden rounded-3xl border border-[#1A1816]/10 bg-[#F6F1E7] transition-all duration-500 hover:border-[#5B1824]/45 ivory-shadow sm:w-[48vw] lg:w-full lg:max-w-none"
                >
                  <div className="relative aspect-[3/2] overflow-hidden">
                    <Image
                      src={service.heroImage}
                      alt={service.heroAlt}
                      fill
                      sizes="(max-width: 768px) 80vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute top-3.5 left-3.5 rounded-full border border-white/25 bg-[#0E0D0C]/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C8A45D] backdrop-blur-md">
                      0{index + 1} &bull; From {formatGbp(startingPrice)}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <h3 className="display-card text-[#1A1816] transition-colors group-hover:text-[#5B1824]">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-xs leading-relaxed text-[#5C564F] sm:text-sm">
                        {service.tagline}
                      </p>
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-[#1A1816]/10 pt-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5B1824]">
                      <span>View Service</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Interactive Instagram Reels & Video Showcase */}
      <VideoReelsSection instagramUrl={settings.instagramUrl} />

      {/* 5. Distinct Pathways: Corporate & Luxury Weddings Split (Alabaster Ivory) */}
      <section className="bg-[#F6F1E7] py-16 text-[#1A1816] sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-10">
          {/* Corporate Card */}
          <Link
            href="/corporate-events"
            className="group relative flex min-h-[380px] flex-col justify-end overflow-hidden rounded-3xl bg-[#0E0D0C] p-7 text-[#F6F1E7] sm:min-h-[440px] sm:p-9"
          >
            <Image
              src="/images/corporate-gala.jpg"
              alt="Corporate awards dinner in London with live Punjabi entertainment"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover opacity-70 transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0E0D0C] via-[#0E0D0C]/45 to-transparent" />
            <div className="relative z-10">
              <p className="eyebrow text-[#C8A45D]">B2B &amp; Agencies</p>
              <h2 className="mt-2 font-editorial text-3xl sm:text-4xl">
                Corporate Events &amp; Workshops
              </h2>
              <p className="mt-2.5 max-w-md text-xs leading-relaxed text-[#F6F1E7]/80 sm:text-sm">
                Diwali galas, DEI cultural programmes, conferences, and
                team-building workshops with full RAMS &amp; insurance.
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A45D]">
                Explore Corporate Page
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </Link>

          {/* Weddings Card */}
          <Link
            href="/weddings"
            className="group relative flex min-h-[380px] flex-col justify-end overflow-hidden rounded-3xl bg-[#5B1824] p-7 text-[#F6F1E7] sm:min-h-[440px] sm:p-9"
          >
            <Image
              src="/images/service-band-baja.jpg"
              alt="Traditional Band Baja brass band leading a UK country manor Baraat"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover opacity-75 transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0E0D0C] via-[#0E0D0C]/40 to-transparent" />
            <div className="relative z-10">
              <p className="eyebrow text-[#C8A45D]">Weddings &amp; Baraats</p>
              <h2 className="mt-2 font-editorial text-3xl sm:text-4xl">
                Luxury UK Weddings
              </h2>
              <p className="mt-2.5 max-w-md text-xs leading-relaxed text-[#F6F1E7]/80 sm:text-sm">
                Morning Band Baja processions, Sangeet choreography, live Sufi
                vocals, and unforgettable reception entrances.
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A45D]">
                Explore Wedding Page
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* 6. UK Coverage + Client Reflections (Warm Stone) */}
      <section className="bg-[#E7DFD1] py-16 text-[#1A1816] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow text-[#5B1824]">Nationwide Coverage</p>
              <h2 className="display-section mt-2 text-[#1A1816]">
                Across the United Kingdom
              </h2>
            </div>
            <Link
              href="/locations"
              className="inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#5B1824]"
            >
              All UK Cities
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-7 flex gap-3 overflow-x-auto pb-2 no-scrollbar lg:flex-wrap lg:overflow-visible">
            {activeLocations.map((loc) => (
              <Link
                key={loc.slug}
                href={`/locations/${loc.slug}`}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border border-[#1A1816]/15 bg-[#F6F1E7] px-4 py-2 text-xs font-medium text-[#1A1816] transition-colors hover:border-[#5B1824] hover:text-[#5B1824]"
              >
                <MapPin className="h-3.5 w-3.5 text-[#5B1824]" />
                {loc.city}
              </Link>
            ))}
          </div>

          {/* Client Reflections */}
          <div className="mt-14 border-t border-[#1A1816]/15 pt-12">
            <p className="eyebrow text-[#5B1824]">Client Reflections</p>
            <div className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 no-scrollbar lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible">
              {testimonials.map((t) => (
                <figure
                  key={t.id}
                  className="flex w-[82vw] max-w-[340px] shrink-0 snap-start flex-col justify-between rounded-3xl border border-[#1A1816]/10 bg-[#F6F1E7] p-6 lg:w-full lg:max-w-none"
                >
                  <blockquote className="font-editorial text-xl leading-relaxed text-[#1A1816]">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-5 border-t border-[#1A1816]/10 pt-3.5">
                    <p className="text-xs font-semibold text-[#1A1816]">
                      {t.clientName}
                    </p>
                    <p className="text-[11px] text-[#5C564F]">
                      {t.roleOrEvent}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Final Editorial Booking Invitation */}
      <section className="bg-gradient-to-br from-[#5B1824] via-[#340d15] to-[#0E0D0C] py-16 text-[#F6F1E7] sm:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-10">
          <p className="eyebrow text-[#C8A45D]">Begin Your Enquiry</p>
          <h2 className="display-section mt-3 text-[#F6F1E7]">
            Reserve Your Date in GBP
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#F6F1E7]/80 sm:text-base">
            Complete our mobile-friendly 7-step booking brief and receive a
            tailored proposal within 24 hours.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/book"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#C8A45D] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#0E0D0C] hover:bg-[#dcc084]"
            >
              Start Booking Enquiry
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/gallery"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/30 bg-white/5 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F6F1E7] backdrop-blur-md hover:border-[#C8A45D]"
            >
              View Photo &amp; Video Gallery
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
