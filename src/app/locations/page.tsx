import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { readStore } from "@/lib/store";

export const metadata: Metadata = {
  title: "UK Service Coverage | Punjab Bhangra Crew",
  description:
    "Book Punjab Bhangra Crew across London, Birmingham, Derby, Manchester, Leicester, Coventry, Wolverhampton, Leeds, Nottingham, and Bristol.",
  alternates: { canonical: "/locations" },
};

export const dynamic = "force-dynamic";

export default async function LocationsPage() {
  const store = await readStore();
  const activeLocations = store.locations.filter((l) => l.active);

  return (
    <section className="bg-[#FAF7F0] pt-28 pb-24 text-[#252525] sm:pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <p className="eyebrow">United Kingdom Coverage</p>
        <h1 className="display-hero mt-3 text-[#252525]">
          Verified UK Service Locations
        </h1>
        <p className="mt-4 max-w-2xl text-base text-[#625D55]">
          Punjab Bhangra Crew performs nationwide across England and the wider
          UK. Select a city below for local service details.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {activeLocations.map((loc) => (
            <Link
              key={loc.slug}
              href={`/locations/${loc.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-[#252525]/10 bg-[#F5F0E7] p-7 transition-colors hover:border-[#722F37]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-xs font-medium text-[#722F37]">
                    <MapPin className="h-3.5 w-3.5" />
                    {loc.region}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#625D55] group-hover:text-[#722F37]" />
                </div>
                <h2 className="mt-4 font-editorial text-3xl text-[#252525] group-hover:text-[#722F37]">
                  {loc.city}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#625D55]">
                  {loc.description}
                </p>
              </div>
              <p className="mt-6 border-t border-[#252525]/10 pt-4 text-xs text-[#625D55]">
                {loc.travelNote}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
