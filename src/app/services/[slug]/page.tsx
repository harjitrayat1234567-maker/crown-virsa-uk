import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Phone } from "lucide-react";
import { readStore } from "@/lib/store";
import { FAQAccordion } from "@/components/FAQAccordion";
import { Reveal } from "@/components/MotionPrimitives";

export const dynamic = "force-dynamic";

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
    if (slug === "bhangra-classes" || slug === "bhangra-workshops")
      return g.category === "Workshops";
    if (slug === "live-singing") return g.category === "Live Singing";
    if (slug === "bhangra-performances")
      return g.category === "Bhangra Performances";
    if (slug === "band-baja") return g.category === "Band Baja";
    return false;
  });

  const serviceVideoMap: Record<string, { src: string; poster: string }> = {
    "dhol-players": {
      src: "/videos/authentic/performance-2.mp4",
      poster: "/images/video-thumbs/2.jpg",
    },
    "bhangra-performances": {
      src: "/videos/authentic/performance-1.mp4",
      poster: "/images/authentic/c064c5e8-970a-46f3-ad0f-ea8c61e63725.jpg",
    },
    "bhangra-workshops": {
      src: "/videos/authentic/performance-4.mp4",
      poster: "/images/video-thumbs/4.jpg",
    },
    "band-baja": {
      src: "/videos/authentic/performance-3.mp4",
      poster: "/images/video-thumbs/3.jpg",
    },
    "bhangra-classes": {
      src: "/videos/authentic/performance-1.mp4",
      poster: "/images/video-thumbs/1.jpg",
    },
    "live-singing": {
      src: "/videos/authentic/performance-2.mp4",
      poster: "/images/video-thumbs/2.jpg",
    },
  };

  const serviceVideo = serviceVideoMap[slug];
  const telHref = `tel:${store.settings.phone.replace(/[^+\d]/g, "")}`;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.seoDescription,
    provider: {
      "@type": "EntertainmentBusiness",
      name: store.settings.brandName,
      url: "https://www.punjabbhangracrew.com",
    },
    areaServed: "United Kingdom",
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Editorial Split Hero (#FAF7F0) */}
      <section className="bg-[#0E0D0C] pt-28 pb-16 text-[#F6F1E7] sm:pt-32 sm:pb-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-10">
          <div className="lg:col-span-6">
            <p className="eyebrow">Punjab Bhangra Crew &bull; UK Service</p>
            <h1 className="display-hero mt-3 text-[#F6F1E7]">
              {service.title}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#F6F1E7]/75 sm:text-lg">
              {service.intro}
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link
                href={`/book?service=${service.slug}`}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#252525] px-7 py-3 text-xs font-semibold text-[#FAF7F0] transition-colors hover:bg-[#722F37]"
              >
                Enquire for {service.shortTitle}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={telHref}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#C8A45D] bg-[#171513] px-6 py-3 text-xs font-semibold text-[#F6F1E7] hover:border-[#722F37]"
              >
                <Phone className="h-3.5 w-3.5 text-[#C8A45D]" />
                {store.settings.phone}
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
              />
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Service Content & Suitable Occasions (#F5F0E7) */}
      <section className="bg-[#171513] py-16 text-[#F6F1E7] sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow">About This Service</p>
              <h2 className="display-section mt-3 text-[#F6F1E7]">
                {service.tagline}
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#F6F1E7]/75">
                {service.description.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>

              <div className="mt-10 border-t border-white/15 pt-8">
                <p className="eyebrow">Customer Benefits &amp; Standards</p>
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
              <p className="eyebrow">Suitable Event Types</p>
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

              <p className="eyebrow mt-8">Performance &amp; Session Formats</p>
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

      {/* Customisation Options & Booking Process (#FAF7F0) */}
      <section className="bg-[#0E0D0C] py-16 text-[#F6F1E7] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="eyebrow">Tailored Quotations</p>
              <h2 className="display-section mt-2 text-[#F6F1E7]">
                Customisation &amp; Booking Process
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#F6F1E7]/75 sm:text-base">
                Every event has its own schedule, venue layout, and guest
                profile. Final availability, cast size, duration, and pricing in
                GBP are confirmed directly with you after reviewing your event
                brief.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
                {service.packages.map((pkg) => (
                  <div
                    key={pkg.id}
                    className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#171513] p-5"
                  >
                    <div>
                      <h3 className="font-editorial text-2xl text-[#F6F1E7]">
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
                <p className="eyebrow mb-3">Service Video Preview</p>
                <div className="overflow-hidden rounded-2xl border border-[#C8A45D]/30 bg-[#1A1816] editorial-shadow">
                  <video
                    src={serviceVideo.src}
                    poster={serviceVideo.poster}
                    controls
                    playsInline
                    preload="none"
                    className="aspect-[9/14] max-h-[460px] w-full object-cover"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Relevant Photography & FAQs (#EDE5D8) */}
      <section className="bg-[#171513] py-16 text-[#F6F1E7] sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10">
          {serviceGallery.length > 0 && (
            <div className="mb-14">
              <p className="eyebrow">Photography</p>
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
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          <p className="eyebrow">Service Questions</p>
          <h2 className="display-section mt-2 mb-8 text-[#F6F1E7]">
            {service.shortTitle} FAQs
          </h2>
          <FAQAccordion items={service.faqs} theme="dark" />
        </div>
      </section>

      {/* Related Services (#FAF7F0) */}
      <section className="bg-[#0E0D0C] py-16 text-[#F6F1E7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <p className="eyebrow">Combine With</p>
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
