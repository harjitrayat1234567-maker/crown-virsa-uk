import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { readStore } from "@/lib/store";
import { buildBreadcrumbSchema, SITE_URL } from "@/lib/schema";
import { LocationItem } from "@/types";

export const metadata: Metadata = {
  title:
    "50+ UK Cities Covered | Dhol Players, Bhangra Dancers & Band Baja",
  description:
    "Book Punjab Bhangra Crew (Est. 2011 in Derby, 5.0★ rated) across 59 UK cities & Asian wedding hubs: Derby, Nottingham, Leicester, Birmingham, Wolverhampton, London, Southall, Wembley, Ilford, Harrow, Slough, Manchester, Leeds, Bradford, Bristol, Glasgow & Edinburgh.",
  alternates: { canonical: "/locations" },
};

export const dynamic = "force-dynamic";

function groupLocations(locations: LocationItem[]) {
  const groups: { title: string; subtitle: string; items: LocationItem[] }[] = [
    {
      title: "East Midlands & Derby Headquarters",
      subtitle:
        "Fastest dispatch directly from 28 Chelleston Road, Derby (DE24 9AE)",
      items: [],
    },
    {
      title: "West Midlands & Staffordshire",
      subtitle:
        "35–55 minutes along the A38, A50 & M6 corridors from our Derby base",
      items: [],
    },
    {
      title: "London & Greater London Asian Wedding Hubs",
      subtitle:
        "Central London hotels, Canary Wharf offices & major London wedding districts",
      items: [],
    },
    {
      title: "Thames Valley, Home Counties & East of England",
      subtitle:
        "Berkshire, Hertfordshire, Buckinghamshire, Oxfordshire, Essex & Cambridgeshire",
      items: [],
    },
    {
      title: "North West England",
      subtitle:
        "Greater Manchester, Cheshire, Merseyside & Lancashire venues",
      items: [],
    },
    {
      title: "Yorkshire & North East England",
      subtitle:
        "Direct M1 North coverage across South, West & North Yorkshire to Newcastle",
      items: [],
    },
    {
      title: "South West, Wales & Scotland",
      subtitle:
        "Bristol, Cardiff, Glasgow & Edinburgh touring bookings",
      items: [],
    },
  ];

  for (const loc of locations) {
    const r = loc.region.toLowerCase();
    if (
      r.includes("east midlands") ||
      r.includes("derbyshire") ||
      r.includes("nottinghamshire") ||
      r.includes("northamptonshire")
    ) {
      groups[0].items.push(loc);
    } else if (
      r.includes("west midlands") ||
      r.includes("staffordshire") ||
      r.includes("warwickshire") ||
      r.includes("shropshire") ||
      r.includes("worcestershire")
    ) {
      groups[1].items.push(loc);
    } else if (r.includes("london") && !r.includes("essex")) {
      groups[2].items.push(loc);
    } else if (
      r.includes("berkshire") ||
      r.includes("hertfordshire") ||
      r.includes("bedfordshire") ||
      r.includes("buckinghamshire") ||
      r.includes("oxfordshire") ||
      r.includes("cambridgeshire") ||
      r.includes("sussex") ||
      r.includes("essex")
    ) {
      groups[3].items.push(loc);
    } else if (
      r.includes("north west") ||
      r.includes("manchester") ||
      r.includes("merseyside") ||
      r.includes("lancashire") ||
      r.includes("cheshire")
    ) {
      groups[4].items.push(loc);
    } else if (r.includes("yorkshire") || r.includes("north east")) {
      groups[5].items.push(loc);
    } else {
      groups[6].items.push(loc);
    }
  }

  return groups.filter((g) => g.items.length > 0);
}

export default async function LocationsPage() {
  const store = await readStore();
  const activeLocations = store.locations.filter((l) => l.active);
  const grouped = groupLocations(activeLocations);

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "UK Service Locations", path: "/locations" },
  ]);

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Punjab Bhangra Crew Verified UK Service Cities",
    numberOfItems: activeLocations.length,
    itemListElement: activeLocations.map((loc, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: `${loc.city} (${loc.region})`,
      url: `${SITE_URL}/locations/${loc.slug}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <section className="bg-[#0E0D0C] pt-28 pb-24 text-[#F6F1E7] sm:pt-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <p className="eyebrow text-[#C8A45D]">
            Est. 2011 in Derby &bull; {activeLocations.length} Verified UK Hubs
          </p>
          <h1 className="display-hero mt-3 text-[#F6F1E7]">
            Nationwide UK Bhangra, Dhol &amp; Wedding Coverage
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#F6F1E7]/75 sm:text-lg">
            Dispatched directly from our central Midlands headquarters at 28
            Chelleston Road, Derby (DE24 9AE), Punjab Bhangra Crew travels
            every week across England, Wales, and Scotland. Select your city or
            London wedding hub below for local neighbourhoods, popular venues,
            and city-specific FAQs.
          </p>

          <div className="mt-14 space-y-16">
            {grouped.map((group) => (
              <div key={group.title}>
                <div className="border-b border-white/10 pb-4">
                  <h2 className="font-editorial text-3xl text-[#C8A45D] sm:text-4xl">
                    {group.title}
                  </h2>
                  <p className="mt-1 text-sm text-[#F6F1E7]/70">
                    {group.subtitle}
                  </p>
                </div>

                <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {group.items.map((loc) => (
                    <Link
                      key={loc.slug}
                      href={`/locations/${loc.slug}`}
                      className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#171513] p-6 transition-colors hover:border-[#C8A45D]/60"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="flex items-center gap-2 text-xs font-medium text-[#C8A45D]">
                            <MapPin className="h-3.5 w-3.5" />
                            {loc.region}
                          </span>
                          <ArrowUpRight className="h-4 w-4 text-[#F6F1E7]/75 group-hover:text-[#C8A45D]" />
                        </div>
                        <h3 className="mt-3 font-editorial text-3xl text-[#F6F1E7] group-hover:text-[#C8A45D]">
                          {loc.city}
                        </h3>
                        <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#F6F1E7]/75">
                          {loc.description}
                        </p>
                        {loc.suburbs && loc.suburbs.length > 0 && (
                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {loc.suburbs.slice(0, 4).map((sub) => (
                              <span
                                key={sub}
                                className="rounded-full border border-white/10 bg-[#0E0D0C] px-2.5 py-0.5 text-[11px] text-[#F6F1E7]/70"
                              >
                                {sub}
                              </span>
                            ))}
                            {loc.suburbs.length > 4 && (
                              <span className="rounded-full border border-[#C8A45D]/30 px-2.5 py-0.5 text-[11px] text-[#C8A45D]">
                                +{loc.suburbs.length - 4} areas
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                      <p className="mt-5 border-t border-white/10 pt-3.5 text-xs text-[#F6F1E7]/65">
                        {loc.travelNote}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
