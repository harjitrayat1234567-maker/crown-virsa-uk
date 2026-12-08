import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  Award,
  Building2,
  CheckCircle2,
  Clock,
  FileCheck2,
  MapPin,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { readStore } from "@/lib/store";
import { formatGbp } from "@/lib/validation";
import { HeroSection } from "@/components/HeroSection";
import { FAQAccordion } from "@/components/FAQAccordion";
import { Reveal, ParallaxFrame } from "@/components/MotionPrimitives";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const store = await readStore();
  const { settings, services, gallery, locations, testimonials, faqs } = store;
  const activeLocations = locations.filter((l) => l.active);
  const featuredGallery = gallery.slice(0, 6);

  return (
    <>
      {/* 2. Cinematic Hero Section */}
      <HeroSection
        headline={settings.heroHeadline}
        subheadline={settings.heroSubheadline}
      />

      {/* 3. Brand Introduction (Ivory Section) */}
      <section
        id="brand-intro"
        className="bg-[#F8F5EE] py-20 text-[#0B0B0D] sm:py-28"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="eyebrow text-[#681D2C]">The Agency</p>
              <h2 className="display-section mt-4 text-[#0B0B0D]">
                {settings.brandIntroTitle}
              </h2>
              <p className="mt-6 text-base leading-relaxed text-[#0B0B0D]/75 sm:text-lg">
                {settings.brandIntroBody}
              </p>
              <div className="mt-8 grid grid-cols-2 gap-6 border-t border-[#0B0B0D]/15 pt-8">
                <div>
                  <p className="font-editorial text-2xl text-[#681D2C]">
                    Bespoke Wardrobe
                  </p>
                  <p className="mt-1 text-sm text-[#0B0B0D]/70">
                    Tailored black-tie, ivory, and royal maroon ceremonial attire.
                  </p>
                </div>
                <div>
                  <p className="font-editorial text-2xl text-[#681D2C]">
                    UK Compliance
                  </p>
                  <p className="mt-1 text-sm text-[#0B0B0D]/70">
                    Public Liability Insurance &amp; venue-ready RAMS documentation.
                  </p>
                </div>
              </div>
              <div className="mt-8">
                <Link
                  href="/about"
                  className="inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#681D2C] hover:text-[#0B0B0D]"
                >
                  About Our Collective
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={0.12}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#D4AF37]/30 ivory-shadow">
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

      {/* 4. Six Entertainment Services (Luxury Black Section) */}
      <section
        id="services"
        className="bg-[#0B0B0D] py-20 text-[#F8F5EE] sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 md:flex-row md:items-end">
              <div>
                <p className="eyebrow text-[#D4AF37]">Our Six Disciplines</p>
                <h2 className="display-section mt-3 text-[#F8F5EE]">
                  Curated Punjabi Entertainment
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#F8F5EE]/70">
                Each service is delivered as a standalone showcase or combined
                into a cohesive multi-moment production for your wedding or
                corporate event.
              </p>
            </div>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const startingPrice = Math.min(
                ...service.packages.map((p) => p.priceFromGbp)
              );
              return (
                <Reveal key={service.slug} delay={index * 0.06}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#141418] transition-all duration-500 hover:border-[#D4AF37]/55"
                  >
                    <div className="relative aspect-[3/2] overflow-hidden">
                      <Image
                        src={service.heroImage}
                        alt={service.heroAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#141418] via-transparent to-transparent" />
                      <span className="absolute top-4 left-4 rounded-full border border-[#D4AF37]/40 bg-[#0B0B0D]/75 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-[#D4AF37] backdrop-blur-md">
                        From {formatGbp(startingPrice)}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <h3 className="display-card text-[#F8F5EE] transition-colors group-hover:text-[#D4AF37]">
                          {service.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-[#F8F5EE]/70">
                          {service.tagline}
                        </p>
                      </div>
                      <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF37]">
                        <span>Explore Service</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Corporate Entertainment Section (Ivory Section) */}
      <section className="bg-[#F8F5EE] py-20 text-[#0B0B0D] sm:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
          <div className="order-2 lg:order-1 lg:col-span-6">
            <Reveal>
              <div className="relative aspect-[3/2] overflow-hidden rounded-2xl border border-[#0B0B0D]/10 ivory-shadow">
                <Image
                  src="/images/corporate-gala.jpg"
                  alt="Black-tie corporate awards dinner in London featuring Punjabi dhol and Bhangra performers"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-6">
            <Reveal delay={0.1}>
              <p className="eyebrow text-[#681D2C]">
                Corporate &amp; Agency Partnerships
              </p>
              <h2 className="display-section mt-3 text-[#0B0B0D]">
                Bring Energy, Culture and Connection to Your Corporate Events.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#0B0B0D]/75">
                Trusted by event agencies, luxury hotels, universities, and UK
                businesses for Diwali galas, DEI cultural programmes, product
                launches, and interactive team-building Bhangra workshops.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-[#0B0B0D]/80">
                <li className="flex items-center gap-3">
                  <Building2 className="h-4 w-4 shrink-0 text-[#681D2C]" />
                  Conferences, award ceremonies &amp; Canary Wharf away days
                </li>
                <li className="flex items-center gap-3">
                  <FileCheck2 className="h-4 w-4 shrink-0 text-[#681D2C]" />
                  Public Liability Insurance, RAMS &amp; DBS-checked workshop
                  facilitators
                </li>
                <li className="flex items-center gap-3">
                  <Sparkles className="h-4 w-4 shrink-0 text-[#681D2C]" />
                  Dedicated B2B account handling &amp; agency partnerships
                </li>
              </ul>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/corporate-events"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#0B0B0D] px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#F8F5EE] transition-colors hover:bg-[#681D2C]"
                >
                  Corporate Solutions
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/book?type=corporate"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#0B0B0D]/25 px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#0B0B0D] hover:border-[#681D2C]"
                >
                  Corporate Enquiry
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. Wedding Entertainment Section (Luxury Black + Royal Maroon Accent) */}
      <section className="relative overflow-hidden bg-[#0B0B0D] py-20 text-[#F8F5EE] sm:py-28">
        <div className="pointer-events-none absolute -top-40 right-0 h-96 w-96 rounded-full bg-[#681D2C]/25 blur-3xl" />
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="eyebrow text-[#D4AF37]">
                Weddings &amp; Celebrations
              </p>
              <h2 className="display-section mt-3 text-[#F8F5EE]">
                Iconic Entrances. Timeless Punjabi Heritage.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#F8F5EE]/75">
                Whether orchestrating a 10-piece Band Baja Baraat at a Cotswolds
                manor or a candlelit reception entrance in Mayfair, we craft
                bespoke wedding programmes for Asian, Punjabi, Indian, and
                multicultural celebrations.
              </p>
              <div className="mt-7 grid grid-cols-2 gap-3 text-sm text-[#F8F5EE]/85">
                {[
                  "Baraat & Band Baja",
                  "Bride & Groom Entrances",
                  "Mehndi & Sangeet Nights",
                  "Live Sufi & Punjabi Vocals",
                  "Choreographed Bhangra Shows",
                  "Family Dance Coaching",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  href="/weddings"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#D4AF37] px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#0B0B0D] hover:bg-[#e5c458]"
                >
                  Explore Wedding Packages
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={0.12}>
              <div className="relative aspect-[3/2] overflow-hidden rounded-2xl border border-[#D4AF37]/30 luxury-shadow">
                <Image
                  src="/images/service-band-baja.jpg"
                  alt="Traditional Band Baja brass band and dhol players leading a wedding Baraat at an English country manor"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7. Featured Performances & Gallery Preview (Ivory Section) */}
      <section className="bg-[#F8F5EE] py-20 text-[#0B0B0D] sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="eyebrow text-[#681D2C]">Editorial Showcase</p>
                <h2 className="display-section mt-3 text-[#0B0B0D]">
                  Moments in Motion
                </h2>
              </div>
              <Link
                href="/gallery"
                className="inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#681D2C] hover:text-[#0B0B0D]"
              >
                View Full Gallery
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredGallery.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.05}>
                <Link
                  href="/gallery"
                  className="group relative block aspect-[4/3] overflow-hidden rounded-2xl border border-[#0B0B0D]/10"
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/80 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-95" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-[#F8F5EE]">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#D4AF37]">
                      {item.category} • {item.location}
                    </p>
                    <p className="mt-1 font-editorial text-xl">{item.title}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Why Choose Us (Luxury Black Section) */}
      <section className="bg-[#0B0B0D] py-20 text-[#F8F5EE] sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <Reveal>
            <p className="eyebrow text-[#D4AF37]">The Crown &amp; Virsa Standard</p>
            <h2 className="display-section mt-3 max-w-2xl text-[#F8F5EE]">
              Crafted for High-Profile Venues &amp; Discerning Hosts
            </h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Award,
                title: "Rehearsed Artistry",
                body: "Every dhol beat, entrance cue, and stage formation is rehearsed to your running order — never improvised at your guests' expense.",
              },
              {
                icon: ShieldCheck,
                title: "Full UK Compliance",
                body: "Public Liability Insurance, PAT-tested audio, and venue-specific Risk Assessments (RAMS) supplied promptly to hotel and corporate teams.",
              },
              {
                icon: Sparkles,
                title: "Sartorial Presentation",
                body: "Hand-tailored sherwanis, velvet bandhgalas, and ceremonial Band Baja uniforms maintained to impeccable luxury standards.",
              },
              {
                icon: Clock,
                title: "Seamless Coordination",
                body: "We liaise directly with your toastmaster, wedding planner, DJ, and production manager prior to arrival.",
              },
            ].map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={idx * 0.07}>
                  <div className="h-full rounded-2xl border border-white/10 bg-[#141418] p-7">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#681D2C]/25 text-[#D4AF37]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-6 font-editorial text-2xl text-[#F8F5EE]">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#F8F5EE]/70">
                      {pillar.body}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. UK Service Coverage (Ivory Section) */}
      <section className="bg-[#F8F5EE] py-20 text-[#0B0B0D] sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="eyebrow text-[#681D2C]">Nationwide Presence</p>
                <h2 className="display-section mt-3 text-[#0B0B0D]">
                  Serving Celebrations Across the United Kingdom
                </h2>
              </div>
              <Link
                href="/locations"
                className="inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#681D2C] hover:text-[#0B0B0D]"
              >
                All UK Locations
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {activeLocations.map((loc) => (
              <Link
                key={loc.slug}
                href={`/locations/${loc.slug}`}
                className="group flex min-h-[76px] flex-col justify-between rounded-xl border border-[#0B0B0D]/12 bg-white/70 p-4 transition-all hover:border-[#681D2C] hover:bg-white"
              >
                <MapPin className="h-4 w-4 text-[#681D2C]" />
                <div className="mt-3">
                  <p className="font-editorial text-xl text-[#0B0B0D] group-hover:text-[#681D2C]">
                    {loc.city}
                  </p>
                  <p className="text-[11px] text-[#0B0B0D]/55">{loc.region}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Booking Process (Luxury Black Section) */}
      <section className="bg-[#0B0B0D] py-20 text-[#F8F5EE] sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <Reveal>
            <p className="eyebrow text-[#D4AF37]">Transparent &amp; Considered</p>
            <h2 className="display-section mt-3 text-[#F8F5EE]">
              Our Four-Step Booking Process
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: "01",
                title: "Submit Your Brief",
                desc: "Share your event date, UK postcode, venue, guest count, and preferred disciplines via our 7-step enquiry form.",
              },
              {
                step: "02",
                title: "Consultation & Curation",
                desc: "Our bookings director reviews artist availability and venue acoustics, returning a tailored GBP proposal within 24 hours.",
              },
              {
                step: "03",
                title: "Agreement & Preparation",
                desc: "Once your deposit is settled, your date is formally secured and we coordinate directly with your planner or venue.",
              },
              {
                step: "04",
                title: "Flawless Delivery",
                desc: "Our performers arrive ahead of schedule, dressed to brief, delivering an unforgettable cultural centrepiece.",
              },
            ].map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.06}>
                <div className="h-full rounded-2xl border border-[#D4AF37]/25 bg-[#141418] p-7">
                  <span className="font-editorial text-4xl text-[#D4AF37]">
                    {item.step}
                  </span>
                  <h3 className="mt-4 font-editorial text-2xl text-[#F8F5EE]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#F8F5EE]/70">
                    {item.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Genuine Customer Testimonials (Ivory Section) */}
      <section className="bg-[#F8F5EE] py-20 text-[#0B0B0D] sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <Reveal>
            <p className="eyebrow text-[#681D2C]">Client Reflections</p>
            <h2 className="display-section mt-3 text-[#0B0B0D]">
              Verified Event Feedback
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-[#0B0B0D]/65">
              We publish only genuine client reviews. Below are editable
              testimonial slots ready to be populated via the Admin Dashboard.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {testimonials.map((t, idx) => (
              <Reveal key={t.id} delay={idx * 0.07}>
                <figure className="flex h-full flex-col justify-between rounded-2xl border border-[#0B0B0D]/12 bg-white p-7 ivory-shadow">
                  <div>
                    <span className="inline-block rounded-full border border-[#681D2C]/25 bg-[#681D2C]/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-[#681D2C]">
                      {t.serviceTag}
                    </span>
                    <blockquote className="mt-5 font-editorial text-xl leading-relaxed text-[#0B0B0D]">
                      &ldquo;{t.quote}&rdquo;
                    </blockquote>
                  </div>
                  <figcaption className="mt-6 border-t border-[#0B0B0D]/10 pt-4">
                    <p className="text-sm font-semibold text-[#0B0B0D]">
                      {t.clientName}
                    </p>
                    <p className="text-xs text-[#0B0B0D]/60">
                      {t.roleOrEvent} • {t.verifiedLabel}
                    </p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Frequently Asked Questions (Luxury Black Section) */}
      <section className="bg-[#0B0B0D] py-20 text-[#F8F5EE] sm:py-28">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10">
          <Reveal>
            <p className="eyebrow text-[#D4AF37]">Clarity Before You Book</p>
            <h2 className="display-section mt-3 mb-10 text-[#F8F5EE]">
              Frequently Asked Questions
            </h2>
          </Reveal>
          <FAQAccordion items={faqs} theme="dark" />
        </div>
      </section>

      {/* 13. Premium Enquiry Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#681D2C] via-[#3d1019] to-[#0B0B0D] py-20 text-[#F8F5EE] sm:py-28">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-10">
          <Reveal>
            <p className="eyebrow text-[#D4AF37]">Begin Your Enquiry</p>
            <h2 className="display-section mt-4 text-[#F8F5EE]">
              Reserve Your Date with Crown &amp; Virsa
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#F8F5EE]/85">
              Share your event vision and receive a tailored GBP proposal within
              24 hours. Multi-service packages available for weddings, corporate
              galas, and cultural celebrations across the UK.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/book"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#D4AF37] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#0B0B0D] hover:bg-[#e5c458]"
              >
                Open 7-Step Booking Form
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/corporate-events#corporate-enquiry"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#F8F5EE]/40 px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F8F5EE] hover:border-[#D4AF37]"
              >
                Corporate Partnership Desk
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
