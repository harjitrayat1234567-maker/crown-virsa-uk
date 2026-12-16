import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { readStore } from "@/lib/store";
import { buildVideoGallerySchema } from "@/lib/schema";
import { formatGbp } from "@/lib/validation";
import { HeroSection } from "@/components/HeroSection";
import { SeamlessMarquee } from "@/components/SeamlessMarquee";
import { VideoReelsSection } from "@/components/VideoReelsSection";
import { GoogleReviewsSection } from "@/components/GoogleReviewsSection";
import { FAQAccordion } from "@/components/FAQAccordion";
import { Reveal } from "@/components/MotionPrimitives";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const store = await readStore();
  const { settings, services, gallery, locations, testimonials, faqs, articles } = store;
  const activeLocations = locations.filter((l) => l.active);
  const authenticGallery = gallery.filter((g) => g.isAuthentic).slice(0, 6);
  const featuredArticles = articles.filter((a) => a.published).slice(0, 3);
  const telHref = `tel:${settings.phone.replace(/[^+\d]/g, "")}`;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };

  const videoGallerySchema = buildVideoGallerySchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(videoGallerySchema) }}
      />
      {/* 1. Hero (#0E0D0C) */}
      <HeroSection
        headline={settings.heroHeadline}
        subheadline={settings.heroSubheadline}
      />

      {/* 2. Seamless Authentic Performance Marquee (#171513) */}
      <SeamlessMarquee />

      {/* 3. Brand Introduction (#0E0D0C) */}
      <section className="bg-[#0E0D0C] py-16 text-[#F6F1E7] sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10 luxury-shadow">
                <Image
                  src="/images/authentic/bb91d37e-c7b6-48d8-becf-5d51824fcd16.jpg"
                  alt="Punjab Bhangra Crew performing outdoors in Derby"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <p className="eyebrow text-[#C8A45D]">Punjab to the UK Stage</p>
              <h2 className="display-section mt-3 text-[#F6F1E7]">
                {settings.brandIntroTitle}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#F6F1E7]/75 sm:text-lg">
                {settings.brandIntroBody}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-6 border-t border-white/10 pt-7 sm:grid-cols-2">
                <div>
                  <p className="font-editorial text-2xl text-[#C8A45D]">
                    Led by {settings.founderName}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#F6F1E7]/70">
                    Rooted in Punjab and performing across Britain with
                    traditional dress, live dhol timing, and coordinated stage
                    formations.
                  </p>
                </div>
                <div>
                  <p className="font-editorial text-2xl text-[#C8A45D]">
                    Tailored to Your Occasion
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#F6F1E7]/70">
                    Every appearance is adapted to your venue, schedule, and
                    audience — from intimate Sangeets to corporate galas.
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <Link
                  href="/about"
                  className="inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A45D] hover:underline"
                >
                  Read Our Story
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. Six Featured Entertainment Services (#171513) */}
      <section
        id="services"
        className="border-y border-white/10 bg-[#171513] py-16 text-[#F6F1E7] sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow text-[#C8A45D]">Six Disciplines</p>
              <h2 className="display-section mt-2 text-[#F6F1E7]">
                Curated Entertainment
              </h2>
            </div>
            <p className="text-xs text-[#F6F1E7]/60 lg:hidden">
              Swipe left to right &rarr;
            </p>
            <p className="hidden max-w-md text-sm text-[#F6F1E7]/70 lg:block">
              Select a service below to view detailed descriptions, performance
              formats, and enquiry options.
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
                  className="group flex w-[80vw] max-w-[330px] shrink-0 snap-start flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0E0D0C] transition-all duration-500 hover:border-[#C8A45D]/60 sm:w-[48vw] lg:w-full lg:max-w-none"
                >
                  <div className="relative aspect-[3/2] overflow-hidden">
                    <Image
                      src={service.heroImage}
                      alt={service.heroAlt}
                      fill
                      sizes="(max-width: 768px) 80vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      style={
                        service.heroObjectPosition
                          ? { objectPosition: service.heroObjectPosition }
                          : undefined
                      }
                    />
                    <span className="absolute top-3.5 left-3.5 rounded-full border border-white/20 bg-[#0E0D0C]/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C8A45D] backdrop-blur-md">
                      0{index + 1} &bull; From {formatGbp(startingPrice)}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <h3 className="display-card text-[#F6F1E7] transition-colors group-hover:text-[#C8A45D]">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-xs leading-relaxed text-[#F6F1E7]/70 sm:text-sm">
                        {service.tagline}
                      </p>
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C8A45D]">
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

      {/* 5. Experience Punjab Bhangra Crew — Real Videos with Audio (#171513) */}
      <VideoReelsSection instagramUrl={settings.instagramUrl} />

      {/* 6. Corporate & Weddings Split (#0E0D0C) */}
      <section className="bg-[#0E0D0C] py-16 text-[#F6F1E7] sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-10">
          <Link
            href="/corporate-events"
            className="group relative flex min-h-[380px] flex-col justify-end overflow-hidden rounded-3xl border border-white/10 bg-[#171513] p-7 text-[#F6F1E7] sm:min-h-[440px] sm:p-9"
          >
            <Image
              src="/images/authentic/45bd24dc-d495-4eb3-ad46-1268090484a8.jpg"
              alt="Punjab Bhangra Crew performing under stage lighting"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover opacity-65 transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0E0D0C] via-[#0E0D0C]/50 to-transparent" />
            <div className="relative z-10">
              <p className="eyebrow text-[#C8A45D]">B2B &amp; Education</p>
              <h2 className="mt-2 font-editorial text-3xl sm:text-4xl">
                Corporate Events &amp; Workshops
              </h2>
              <p className="mt-2.5 max-w-md text-xs leading-relaxed text-[#F6F1E7]/80 sm:text-sm">
                Employee engagement, Diwali workplace celebrations, DEI
                programmes, and interactive Bhangra team-building.
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A45D]">
                Explore Corporate Events
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </Link>

          <Link
            href="/weddings"
            className="group relative flex min-h-[380px] flex-col justify-end overflow-hidden rounded-3xl border border-white/10 bg-[#171513] p-7 text-[#F6F1E7] sm:min-h-[440px] sm:p-9"
          >
            <Image
              src="/images/authentic/ce02467e-8a5d-40f8-91b0-a498c46c24c2.jpg"
              alt="Punjab Bhangra Crew in traditional wedding celebration attire"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover opacity-70 transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0E0D0C] via-[#0E0D0C]/45 to-transparent" />
            <div className="relative z-10">
              <p className="eyebrow text-[#C8A45D]">Weddings &amp; Baraats</p>
              <h2 className="mt-2 font-editorial text-3xl sm:text-4xl">
                Asian &amp; Punjabi Weddings
              </h2>
              <p className="mt-2.5 max-w-md text-xs leading-relaxed text-[#F6F1E7]/80 sm:text-sm">
                Morning Band Baja processions, Sangeet choreography, live
                vocals, and grand reception entrances.
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A45D]">
                Explore Weddings
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* 7. Featured Authentic Gallery (#171513) */}
      <section className="border-y border-white/10 bg-[#171513] py-16 text-[#F6F1E7] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow text-[#C8A45D]">Authentic Archive</p>
              <h2 className="display-section mt-2 text-[#F6F1E7]">
                Moments from Recent Performances
              </h2>
            </div>
            <p className="text-xs text-[#F6F1E7]/60 lg:hidden">
              Swipe left to right &rarr;
            </p>
            <Link
              href="/gallery"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#C8A45D] hover:underline"
            >
              Open Full Gallery
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 no-scrollbar lg:grid lg:grid-cols-3 lg:gap-5 lg:overflow-visible lg:pb-0">
            {authenticGallery.map((item) => (
              <Link
                key={item.id}
                href="/gallery"
                className="group relative aspect-[4/3] w-[78vw] max-w-[330px] shrink-0 snap-start overflow-hidden rounded-2xl border border-white/10 bg-[#0E0D0C] sm:w-[48vw] lg:w-full lg:max-w-none"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  style={
                    item.objectPosition
                      ? { objectPosition: item.objectPosition }
                      : undefined
                  }
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E0D0C]/85 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 text-[#F6F1E7]">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#C8A45D]">
                    {item.location}
                  </p>
                  <p className="font-editorial text-xl">{item.title}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. UK Coverage + Host Reflections (#0E0D0C) */}
      <section className="bg-[#0E0D0C] py-16 text-[#F6F1E7] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow text-[#C8A45D]">Nationwide Coverage</p>
              <h2 className="display-section mt-2 text-[#F6F1E7]">
                Across the United Kingdom
              </h2>
            </div>
            <Link
              href="/locations"
              className="inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A45D]"
            >
              All UK Cities
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-7 flex gap-3 overflow-x-auto pb-2 no-scrollbar lg:flex-wrap lg:overflow-visible">
            {activeLocations.slice(0, 24).map((loc) => (
              <Link
                key={loc.slug}
                href={`/locations/${loc.slug}`}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border border-white/15 bg-[#171513] px-4 py-2 text-xs font-medium text-[#F6F1E7] transition-colors hover:border-[#C8A45D] hover:text-[#C8A45D]"
              >
                <MapPin className="h-3.5 w-3.5 text-[#C8A45D]" />
                {loc.city}
              </Link>
            ))}
            {activeLocations.length > 24 && (
              <Link
                href="/locations"
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border border-[#C8A45D]/60 bg-[#C8A45D]/10 px-5 py-2 text-xs font-semibold text-[#C8A45D] transition-colors hover:bg-[#C8A45D] hover:text-[#0E0D0C]"
              >
                +{activeLocations.length - 24} More UK Cities &amp; Suburbs
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>

          <GoogleReviewsSection
            initialReviews={testimonials}
            gmbUrl={
              settings.googleMapsUrl ||
              "https://maps.app.goo.gl/TU35cLSbDCaHLckX9"
            }
          />
        </div>
      </section>

      {/* 9. Latest UK Guides & Blog (#0E0D0C) */}
      <section className="border-t border-white/10 bg-[#0E0D0C] py-16 text-[#F6F1E7] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow text-[#C8A45D]">UK Event &amp; Culture Blog</p>
              <h2 className="display-section mt-2 text-[#F6F1E7]">
                Latest Guides &amp; Planning Notes
              </h2>
            </div>
            <Link
              href="/journal"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#C8A45D] hover:underline"
            >
              Read All Articles
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 no-scrollbar lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:pb-0">
            {featuredArticles.map((art) => (
              <Link
                key={art.id}
                href={`/journal/${art.slug}`}
                className="group flex w-[82vw] max-w-[340px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#171513] transition-colors hover:border-[#C8A45D]/50 lg:w-full lg:max-w-none"
              >
                <div className="relative aspect-[3/2] overflow-hidden">
                  <Image
                    src={art.coverImage}
                    alt={art.title}
                    fill
                    sizes="(max-width: 768px) 82vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#C8A45D]">
                      {art.category} &bull; {art.readTime}
                    </p>
                    <h3 className="mt-2 font-editorial text-2xl leading-snug text-[#F6F1E7] group-hover:text-[#C8A45D]">
                      {art.title}
                    </h3>
                    <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-[#F6F1E7]/70 sm:text-sm">
                      {art.excerpt}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#C8A45D]">
                    Read Guide
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FAQs (#171513) */}
      <section className="border-t border-white/10 bg-[#171513] py-16 text-[#F6F1E7] sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10">
          <p className="eyebrow text-[#C8A45D]">Before You Book</p>
          <h2 className="display-section mt-2 mb-8 text-[#F6F1E7]">
            Frequently Asked Questions
          </h2>
          <FAQAccordion items={faqs} theme="dark" />
        </div>
      </section>

      {/* 10. Final Claret & Obsidian Booking Invitation */}
      <section className="bg-gradient-to-br from-[#5B1824] via-[#340d15] to-[#0E0D0C] py-16 text-[#F6F1E7] sm:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-10">
          <p className="eyebrow text-[#C8A45D]">Begin Your Enquiry</p>
          <h2 className="display-section mt-3 text-[#F6F1E7]">
            Bring Punjab Bhangra Crew to Your Event
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#F6F1E7]/80 sm:text-base">
            Complete our 5-step WhatsApp booking brief in under 60 seconds or
            call us directly to check availability for your UK wedding,
            corporate event, or celebration.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/book"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#C8A45D] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#0E0D0C] hover:bg-[#dcc084]"
            >
              Enquire Now
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a
              href={telHref}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/30 bg-white/5 px-7 py-3.5 text-xs font-semibold text-[#F6F1E7] backdrop-blur-md hover:border-[#C8A45D]"
            >
              <Phone className="h-4 w-4 text-[#C8A45D]" />
              Call {settings.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
