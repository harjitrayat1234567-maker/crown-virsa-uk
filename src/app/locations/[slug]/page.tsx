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
      <section className="bg-[#0E0D0C] pt-28 pb-16 text-[#F6F1E7] sm:pt-32 sm:pb-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10">
          <p className="inline-flex items-center gap-2 text-xs font-semibold text-[#C8A45D]">
            <MapPin className="h-4 w-4" />
            {loc.region} &bull; United Kingdom
          </p>
          <h1 className="display-hero mt-4 text-[#F6F1E7]">{loc.headline}</h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#F6F1E7]/75 sm:text-lg">
            {loc.description}
          </p>

          <div className="mt-8 rounded-2xl border border-[#B39765]/35 bg-[#171513] p-7">
            <p className="eyebrow">Local Highlights</p>
            <ul className="mt-4 space-y-3 text-sm text-[#F6F1E7]">
              {loc.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A45D]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 border-t border-white/10 pt-4 text-xs text-[#F6F1E7]/75">
              {loc.travelNote}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href={`/book?location=${encodeURIComponent(loc.city)}`}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#252525] px-7 py-3 text-xs font-semibold text-[#FAF7F0] hover:bg-[#722F37]"
            >
              Enquire for {loc.city}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/locations"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#B39765] bg-[#171513] px-7 py-3 text-xs font-semibold text-[#F6F1E7]"
            >
              All UK Locations
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#171513] py-16 text-[#F6F1E7] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <p className="eyebrow">Available in {loc.city}</p>
          <h2 className="display-section mt-2 text-[#F6F1E7]">
            Services You Can Book in {loc.city}
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {store.services.map((srv) => (
              <Link
                key={srv.slug}
                href={`/services/${srv.slug}`}
                className="rounded-2xl border border-white/10 bg-[#0E0D0C] p-6 transition-colors hover:border-[#722F37]"
              >
                <p className="font-editorial text-2xl text-[#F6F1E7]">
                  {srv.title}
                </p>
                <p className="mt-2 text-sm text-[#F6F1E7]/75">{srv.tagline}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
