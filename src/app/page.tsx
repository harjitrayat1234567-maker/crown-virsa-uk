import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { readStore } from "@/lib/store";
import { HeroSection } from "@/components/HeroSection";
import { SeamlessMarquee } from "@/components/SeamlessMarquee";
import { VideoReelsSection } from "@/components/VideoReelsSection";
import { FAQAccordion } from "@/components/FAQAccordion";
import { Reveal } from "@/components/MotionPrimitives";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const store = await readStore();
  const { settings, services, gallery, locations, testimonials, faqs } = store;
  const activeLocations = locations.filter((l) => l.active);
  const authenticGallery = gallery.filter((g) => g.isAuthentic).slice(0, 6);
  const telHref = `tel:${settings.phone.replace(/[^+\d]/g, "")}`;

  return (
    <>
      {/* 2. Cinematic Hero */}
      <HeroSection
        headline={settings.heroHeadline}
        subheadline={settings.heroSubheadline}
      />

      {/* 3. Seamlessly Scrolling Authentic Performance Photographs */}
      <SeamlessMarquee />

      {/* 4. Introduction to Punjab Bhangra Crew (#FAF7F0) */}
      <section className="bg-[#FAF7F0] py-16 text-[#252525] sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-[#B39765]/30 bg-[#EDE5D8] editorial-shadow">
                <Image
                  src="/images/authentic/bb91d37e-c7b6-48d8-becf-5d51824fcd16.jpg"
                  alt="Punjab Bhangra Crew performing outdoors at a UK community event in Derby"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <p className="eyebrow">Punjab to the UK Stage</p>
              <h2 className="display-section mt-3 text-[#252525]">
                {settings.brandIntroTitle}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#625D55] sm:text-lg">
                {settings.brandIntroBody}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#252525]/15 pt-7 sm:grid-cols-2">
                <div>
                  <p className="font-editorial text-2xl text-[#722F37]">
                    Led by {settings.founderName}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#625D55]">
                    Rooted in Punjab and performing across Britain with
                    traditional dress, live dhol timing, and coordinated stage
                    formations.
                  </p>
                </div>
                <div>
                  <p className="font-editorial text-2xl text-[#722F37]">
                    Tailored to Your Occasion
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#625D55]">
                    Every appearance is adapted to your venue, schedule, and
                    audience — from intimate family Sangeets to corporate galas.
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <Link
                  href="/about"
                  className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#722F37] hover:underline"
                >
                  Read Our Story
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. Six Featured Entertainment Services (#F5F0E7) */}
      <section
        id="services"
        className="bg-[#F5F0E7] py-16 text-[#252525] sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 border-b border-[#252525]/10 pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">What We Offer</p>
              <h2 className="display-section mt-2 text-[#252525]">
                Six Entertainment Disciplines
              </h2>
            </div>
            <p className="text-xs text-[#625D55] lg:hidden">
              Swipe left to right &rarr;
            </p>
            <p className="hidden max-w-md text-sm text-[#625D55] lg:block">
              Select a service to explore performance formats, event suitability,
              and bespoke enquiry details.
            </p>
          </div>

          <div className="mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 no-scrollbar lg:mt-12 lg:grid lg:grid-cols-3 lg:gap-8 lg:overflow-visible lg:pb-0">
            {services.map((service, index) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group flex w-[80vw] max-w-[340px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-[#252525]/10 bg-[#FAF7F0] transition-colors hover:border-[#B39765] editorial-shadow sm:w-[46vw] lg:w-full lg:max-w-none"
              >
                <div className="relative aspect-[3/2] overflow-hidden">
                  <Image
                    src={service.heroImage}
                    alt={service.heroAlt}
                    fill
                    sizes="(max-width: 768px) 80vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <span className="text-xs font-semibold text-[#B39765]">
                      0{index + 1}
                    </span>
                    <h3 className="display-card mt-1 text-[#252525] transition-colors group-hover:text-[#722F37]">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#625D55]">
                      {service.tagline}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-[#252525]/10 pt-4 text-xs font-semibold text-[#722F37]">
                    <span>View Service Details</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Featured Performance Videos — Experience Punjab Bhangra Crew (#FAF7F0) */}
      <VideoReelsSection instagramUrl={settings.instagramUrl} />

      {/* 7. Corporate Entertainment & Team-Building Section (#EDE5D8) */}
      <section className="bg-[#EDE5D8] py-16 text-[#252525] sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-10">
          <div className="order-2 lg:order-1 lg:col-span-6">
            <div className="relative aspect-[3/2] overflow-hidden rounded-2xl border border-[#252525]/10 editorial-shadow">
              <Image
                src="/images/corporate-gala.jpg"
                alt="Editorial visual of a UK corporate awards dinner featuring live Punjabi entertainment"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-6">
            <p className="eyebrow">Corporate &amp; Education</p>
            <h2 className="display-section mt-3 text-[#252525]">
              Employee Engagement &amp; Corporate Celebrations
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#625D55]">
              From interactive Bhangra team-building workshops to Diwali
              workplace celebrations, cultural awareness programmes, and annual
              gala dinners, we partner with UK businesses, event agencies,
              schools, and universities.
            </p>
            <div className="mt-7 flex flex-wrap gap-3.5">
              <Link
                href="/corporate-events"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#252525] px-6 py-3 text-xs font-semibold text-[#FAF7F0] hover:bg-[#722F37]"
              >
                Explore Corporate Events
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/corporate-events#corporate-enquiry"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#B39765] bg-[#FAF7F0] px-6 py-3 text-xs font-semibold text-[#252525] hover:border-[#722F37]"
              >
                Request a Corporate Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Wedding Entertainment Section (#FAF7F0) */}
      <section className="bg-[#FAF7F0] py-16 text-[#252525] sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-10">
          <div className="lg:col-span-6">
            <p className="eyebrow">Weddings &amp; Celebrations</p>
            <h2 className="display-section mt-3 text-[#252525]">
              Baraat Processions, Sangeets &amp; Grand Entrances
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#625D55]">
              Celebrate every chapter of your wedding with authentic Punjabi
              rhythm — from morning Band Baja Baraats and Milni welcomes to
              Mehndi vocals, family choreography, and high-energy reception
              showcases.
            </p>
            <div className="mt-7">
              <Link
                href="/weddings"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#722F37] px-6 py-3 text-xs font-semibold text-[#FAF7F0] hover:bg-[#252525]"
              >
                Explore Wedding Entertainment
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[3/2] overflow-hidden rounded-2xl border border-[#B39765]/30 editorial-shadow">
              <Image
                src="/images/authentic/ce02467e-8a5d-40f8-91b0-a498c46c24c2.jpg"
                alt="Punjab Bhangra Crew in traditional wedding and celebration attire"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 9. Featured Authentic Event Gallery (#F5F0E7) */}
      <section className="bg-[#F5F0E7] py-16 text-[#252525] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Authentic Archive</p>
              <h2 className="display-section mt-2 text-[#252525]">
                Moments from Recent Performances
              </h2>
            </div>
            <Link
              href="/gallery"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-[#722F37] hover:underline"
            >
              Open Full Gallery
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {authenticGallery.map((item) => (
              <Link
                key={item.id}
                href="/gallery"
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#252525]/10 bg-[#EDE5D8]"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#252525]/75 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 text-[#FAF7F0]">
                  <p className="text-[11px] text-[#EDE5D8]">{item.location}</p>
                  <p className="font-editorial text-xl">{item.title}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Why Choose Punjab Bhangra Crew (#FAF7F0) */}
      <section className="bg-[#FAF7F0] py-16 text-[#252525] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <p className="eyebrow">Performance Standards</p>
          <h2 className="display-section mt-2 max-w-2xl text-[#252525]">
            Why Hosts Choose Punjab Bhangra Crew
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-8 border-t border-[#252525]/15 pt-10 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                num: "01",
                title: "Authentic Roots",
                text: "Grounded in traditional Punjabi folk rhythm, colour, and collective energy rather than generic stage routines.",
              },
              {
                num: "02",
                title: "Disciplined Formations",
                text: "Timing, spacing, and cue coordination tailored cleanly to your venue, DJ, or live event schedule.",
              },
              {
                num: "03",
                title: "Traditional Wardis",
                text: "Vibrant, well-maintained traditional Punjabi costumes presented appropriately for weddings and formal occasions.",
              },
              {
                num: "04",
                title: "Direct Communication",
                text: "Speak directly with the crew on +44-7411496767 or contact@punjabbhangracrew.com to plan your event.",
              },
            ].map((item) => (
              <div key={item.num} className="space-y-3">
                <span className="font-editorial text-3xl text-[#B39765]">
                  {item.num}
                </span>
                <h3 className="font-editorial text-2xl text-[#252525]">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#625D55]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Verified UK Service Coverage (#EDE5D8) */}
      <section className="bg-[#EDE5D8] py-16 text-[#252525] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">United Kingdom</p>
              <h2 className="display-section mt-2 text-[#252525]">
                Verified Service Areas
              </h2>
            </div>
            <Link
              href="/locations"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-[#722F37] hover:underline"
            >
              View All Locations
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-7 flex gap-3 overflow-x-auto pb-2 no-scrollbar lg:flex-wrap lg:overflow-visible">
            {activeLocations.map((loc) => (
              <Link
                key={loc.slug}
                href={`/locations/${loc.slug}`}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border border-[#252525]/15 bg-[#FAF7F0] px-4 py-2 text-xs font-medium text-[#252525] transition-colors hover:border-[#722F37] hover:text-[#722F37]"
              >
                <MapPin className="h-3.5 w-3.5 text-[#722F37]" />
                {loc.city}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Genuine Customer Testimonials (#FAF7F0) */}
      <section className="bg-[#FAF7F0] py-16 text-[#252525] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <p className="eyebrow">Host Feedback</p>
          <h2 className="display-section mt-2 text-[#252525]">
            Client Testimonials
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#625D55]">
            In keeping with punjabbhangracrew.com, these slots are reserved for
            verified host feedback inserted via the Admin Dashboard.
          </p>

          <div className="mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 no-scrollbar lg:grid lg:grid-cols-3 lg:gap-7 lg:overflow-visible">
            {testimonials.map((t) => (
              <figure
                key={t.id}
                className="flex w-[82vw] max-w-[340px] shrink-0 snap-start flex-col justify-between rounded-2xl border border-[#252525]/10 bg-[#F5F0E7] p-6 lg:w-full lg:max-w-none"
              >
                <blockquote className="font-editorial text-xl leading-relaxed text-[#252525]">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-5 border-t border-[#252525]/10 pt-3.5">
                  <p className="text-xs font-semibold text-[#252525]">
                    {t.clientName}
                  </p>
                  <p className="text-[11px] text-[#625D55]">{t.roleOrEvent}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 13. Frequently Asked Questions (#F5F0E7) */}
      <section className="bg-[#F5F0E7] py-16 text-[#252525] sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10">
          <p className="eyebrow">Before You Book</p>
          <h2 className="display-section mt-2 mb-8 text-[#252525]">
            Frequently Asked Questions
          </h2>
          <FAQAccordion items={faqs} theme="ivory" />
        </div>
      </section>

      {/* 14. Premium Booking Enquiry Section (#EDE5D8) */}
      <section className="bg-[#EDE5D8] py-16 text-[#252525] sm:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-10">
          <p className="eyebrow">Direct Enquiries</p>
          <h2 className="display-section mt-3 text-[#252525]">
            Bring Punjab Bhangra Crew to Your Event
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#625D55] sm:text-base">
            Share your event date, venue, and preferred services to receive
            availability and a tailored quotation.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/book"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#252525] px-8 py-3 text-sm font-semibold text-[#FAF7F0] hover:bg-[#722F37]"
            >
              Enquire Now
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a
              href={telHref}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#B39765] bg-[#FAF7F0] px-7 py-3 text-sm font-semibold text-[#252525] hover:border-[#722F37]"
            >
              <Phone className="h-4 w-4 text-[#722F37]" />
              Call {settings.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
