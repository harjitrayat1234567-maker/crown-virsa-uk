import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, MapPin } from "lucide-react";
import { readStore } from "@/lib/store";

export const dynamic = "force-dynamic";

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
    alternates: { canonical: `/locations/${loc.slug}` },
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

  return (
    <>
      <section className="bg-[#0B0B0D] pt-32 pb-20 text-[#F8F5EE]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10">
          <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#D4AF37]">
            <MapPin className="h-4 w-4" />
            {loc.region} • United Kingdom
          </p>
          <h1 className="display-hero mt-4 text-[#F8F5EE]">{loc.headline}</h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#F8F5EE]/80 sm:text-lg">
            {loc.description}
          </p>

          <div className="mt-8 rounded-2xl border border-[#D4AF37]/25 bg-[#141418] p-7">
            <p className="eyebrow text-[#D4AF37]">Local Highlights</p>
            <ul className="mt-4 space-y-3 text-sm text-[#F8F5EE]/85">
              {loc.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 border-t border-white/10 pt-4 text-xs text-[#F8F5EE]/60">
              {loc.travelNote}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href={`/book?location=${encodeURIComponent(loc.city)}`}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#D4AF37] px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#0B0B0D] hover:bg-[#e5c458]"
            >
              Enquire for {loc.city}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/locations"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/25 px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#F8F5EE] hover:border-[#D4AF37]"
            >
              All UK Locations
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#F8F5EE] py-20 text-[#0B0B0D]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <p className="eyebrow text-[#681D2C]">Available in {loc.city}</p>
          <h2 className="display-section mt-3 text-[#0B0B0D]">
            Services You Can Book in {loc.city}
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {store.services.map((srv) => (
              <Link
                key={srv.slug}
                href={`/services/${srv.slug}`}
                className="rounded-2xl border border-[#0B0B0D]/12 bg-white p-6 transition-colors hover:border-[#681D2C]"
              >
                <p className="font-editorial text-2xl text-[#0B0B0D]">
                  {srv.title}
                </p>
                <p className="mt-2 text-sm text-[#0B0B0D]/70">{srv.tagline}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
