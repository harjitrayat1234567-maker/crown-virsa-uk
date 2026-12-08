import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Sparkles } from "lucide-react";
import { readStore } from "@/lib/store";
import { formatGbp } from "@/lib/validation";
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

  const relatedServices = store.services.filter((s) => s.slug !== slug).slice(0, 3);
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

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.seoDescription,
    provider: {
      "@type": "EntertainmentBusiness",
      name: store.settings.brandName,
    },
    areaServed: "United Kingdom",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      {/* Cinematic Service Hero */}
      <section className="relative flex min-h-[72svh] items-end overflow-hidden bg-[#0B0B0D] pt-28 pb-16">
        <Image
          src={service.heroImage}
          alt={service.heroAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-75"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-[#0B0B0D]/55 to-[#0B0B0D]/40" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
          <p className="eyebrow text-[#D4AF37]">
            Crown &amp; Virsa • UK Entertainment Service
          </p>
          <h1 className="display-hero mt-4 max-w-4xl text-[#F8F5EE]">
            {service.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#F8F5EE]/85 sm:text-lg">
            {service.intro}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href={`/book?service=${service.slug}`}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#D4AF37] px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#0B0B0D] hover:bg-[#e5c458]"
            >
              Enquire for {service.shortTitle}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a
              href="#packages"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/30 px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#F8F5EE] hover:border-[#D4AF37]"
            >
              View GBP Packages
            </a>
          </div>
        </div>
      </section>

      {/* Detailed Service Information & Suitable Events (Ivory) */}
      <section className="bg-[#F8F5EE] py-20 text-[#0B0B0D] sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow text-[#681D2C]">Service Overview</p>
              <h2 className="display-section mt-3 text-[#0B0B0D]">
                {service.tagline}
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#0B0B0D]/80">
                {service.description.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>

              <div className="mt-10">
                <p className="eyebrow text-[#681D2C]">What Clients Can Expect</p>
                <ul className="mt-4 space-y-3">
                  {service.whatToExpect.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-[#0B0B0D]/85 sm:text-base"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#681D2C]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-[#0B0B0D]/12 bg-white p-7 ivory-shadow">
                <p className="eyebrow text-[#681D2C]">Suitable Occasions</p>
                <ul className="mt-4 space-y-2.5 text-sm text-[#0B0B0D]/80">
                  {service.suitableEvents.map((ev) => (
                    <li
                      key={ev}
                      className="flex items-center gap-2.5 border-b border-[#0B0B0D]/8 pb-2.5 last:border-0"
                    >
                      <Sparkles className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                      {ev}
                    </li>
                  ))}
                </ul>

                <p className="eyebrow mt-8 text-[#681D2C]">
                  Performance Formats
                </p>
                <div className="mt-4 space-y-4">
                  {service.performanceOptions.map((opt) => (
                    <div
                      key={opt.title}
                      className="rounded-xl bg-[#F8F5EE] p-4"
                    >
                      <p className="font-editorial text-xl text-[#0B0B0D]">
                        {opt.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#0B0B0D]/70">
                        {opt.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Customisable Packages (Luxury Black) */}
      <section
        id="packages"
        className="bg-[#0B0B0D] py-20 text-[#F8F5EE] sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <Reveal>
            <p className="eyebrow text-[#D4AF37]">
              Customisable GBP Packages
            </p>
            <h2 className="display-section mt-3 text-[#F8F5EE]">
              Tailored to Your Running Order
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-[#F8F5EE]/70">
              Guide pricing in GBP. Final quotations reflect your UK venue
              location, date, and bespoke ensemble size.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {service.packages.map((pkg) => (
              <div
                key={pkg.id}
                className={`flex flex-col justify-between rounded-2xl border p-7 ${
                  pkg.popular
                    ? "border-[#D4AF37] bg-[#141418]"
                    : "border-white/15 bg-[#141418]/70"
                }`}
              >
                <div>
                  {pkg.popular && (
                    <span className="mb-4 inline-block rounded-full bg-[#D4AF37] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0B0B0D]">
                      Most Requested
                    </span>
                  )}
                  <h3 className="font-editorial text-2xl text-[#F8F5EE]">
                    {pkg.name}
                  </h3>
                  <p className="mt-2 font-editorial text-4xl text-[#D4AF37]">
                    From {formatGbp(pkg.priceFromGbp)}
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#F8F5EE]/55">
                    {pkg.duration}
                  </p>
                  <p className="mt-4 text-sm text-[#F8F5EE]/75">
                    {pkg.summary}
                  </p>
                  <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-sm text-[#F8F5EE]/85">
                    {pkg.includes.map((inc) => (
                      <li key={inc} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/book?service=${service.slug}`}
                  className="mt-8 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#D4AF37] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF37] transition-colors hover:bg-[#D4AF37] hover:text-[#0B0B0D]"
                >
                  Request Custom Quote
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Relevant Photography & Service FAQs (Ivory) */}
      <section className="bg-[#F8F5EE] py-20 text-[#0B0B0D] sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10">
          {serviceGallery.length > 0 && (
            <div className="mb-16">
              <p className="eyebrow text-[#681D2C]">In Action</p>
              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {serviceGallery.map((g) => (
                  <div
                    key={g.id}
                    className="relative aspect-[3/2] overflow-hidden rounded-2xl border border-[#0B0B0D]/10"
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

          <p className="eyebrow text-[#681D2C]">Service Questions</p>
          <h2 className="display-section mt-3 mb-8 text-[#0B0B0D]">
            {service.shortTitle} FAQs
          </h2>
          <FAQAccordion items={service.faqs} theme="ivory" />
        </div>
      </section>

      {/* Related Services (Luxury Black) */}
      <section className="bg-[#0B0B0D] py-20 text-[#F8F5EE]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <p className="eyebrow text-[#D4AF37]">Pair With</p>
          <h2 className="display-section mt-3 text-[#F8F5EE]">
            Related Entertainment Services
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedServices.map((rel) => (
              <Link
                key={rel.slug}
                href={`/services/${rel.slug}`}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-[#141418] transition-colors hover:border-[#D4AF37]/50"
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
                  <p className="font-editorial text-2xl text-[#F8F5EE] group-hover:text-[#D4AF37]">
                    {rel.title}
                  </p>
                  <p className="mt-2 text-xs text-[#F8F5EE]/65">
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
