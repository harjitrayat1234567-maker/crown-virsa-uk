import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { readStore } from "@/lib/store";

export const metadata: Metadata = {
  title: "UK Service Coverage & Verified Locations",
  description:
    "Book Punjabi entertainment across London, Birmingham, Manchester, Leicester, Coventry, Wolverhampton, Leeds, Nottingham, Bristol, Glasgow, Edinburgh, and Liverpool.",
  alternates: { canonical: "/locations" },
};

export const dynamic = "force-dynamic";

export default async function LocationsPage() {
  const store = await readStore();
  const activeLocations = store.locations.filter((l) => l.active);

  return (
    <section className="bg-[#0B0B0D] pt-32 pb-24 text-[#F8F5EE]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <p className="eyebrow text-[#D4AF37]">United Kingdom Coverage</p>
        <h1 className="display-hero mt-3 text-[#F8F5EE]">
          Verified UK Service Locations
        </h1>
        <p className="mt-4 max-w-2xl text-base text-[#F8F5EE]/75">
          Our performers travel nationwide from regional hubs across England
          and Scotland. Select your city below for local venue expertise and
          service availability.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {activeLocations.map((loc) => (
            <Link
              key={loc.slug}
              href={`/locations/${loc.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#141418] p-7 transition-colors hover:border-[#D4AF37]/50"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#D4AF37]">
                    <MapPin className="h-3.5 w-3.5" />
                    {loc.region}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#F8F5EE]/40 group-hover:text-[#D4AF37]" />
                </div>
                <h2 className="mt-4 font-editorial text-3xl text-[#F8F5EE] group-hover:text-[#D4AF37]">
                  {loc.city}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#F8F5EE]/70">
                  {loc.description}
                </p>
              </div>
              <p className="mt-6 border-t border-white/10 pt-4 text-xs text-[#F8F5EE]/55">
                {loc.travelNote}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
