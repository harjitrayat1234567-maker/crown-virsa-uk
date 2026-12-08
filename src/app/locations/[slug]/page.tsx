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
      <section className="bg-[#FAF7F0] pt-28 pb-16 text-[#252525] sm:pt-32 sm:pb-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10">
          <p className="inline-flex items-center gap-2 text-xs font-semibold text-[#722F37]">
            <MapPin className="h-4 w-4" />
            {loc.region} &bull; United Kingdom
          </p>
          <h1 className="display-hero mt-4 text-[#252525]">{loc.headline}</h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#625D55] sm:text-lg">
            {loc.description}
          </p>

          <div className="mt-8 rounded-2xl border border-[#B39765]/35 bg-[#F5F0E7] p-7">
            <p className="eyebrow">Local Highlights</p>
            <ul className="mt-4 space-y-3 text-sm text-[#252525]">
              {loc.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#722F37]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 border-t border-[#252525]/10 pt-4 text-xs text-[#625D55]">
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
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#B39765] bg-[#F5F0E7] px-7 py-3 text-xs font-semibold text-[#252525]"
            >
              All UK Locations
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F0E7] py-16 text-[#252525] sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <p className="eyebrow">Available in {loc.city}</p>
          <h2 className="display-section mt-2 text-[#252525]">
            Services You Can Book in {loc.city}
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {store.services.map((srv) => (
              <Link
                key={srv.slug}
                href={`/services/${srv.slug}`}
                className="rounded-2xl border border-[#252525]/10 bg-[#FAF7F0] p-6 transition-colors hover:border-[#722F37]"
              >
                <p className="font-editorial text-2xl text-[#252525]">
                  {srv.title}
                </p>
                <p className="mt-2 text-sm text-[#625D55]">{srv.tagline}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
