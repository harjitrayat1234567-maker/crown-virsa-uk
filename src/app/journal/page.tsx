import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { readStore } from "@/lib/store";
import { buildBreadcrumbSchema, SITE_URL } from "@/lib/schema";
import { formatUkDate } from "@/lib/validation";

export const metadata: Metadata = {
  title: "UK Bhangra, Dhol, Wedding & Corporate Workshop Guides",
  description:
    "In-depth UK planning & GBP pricing guides on hiring Punjabi Dhol players, Bhangra dancers, corporate Diwali & DEI workshops, weekly Tuesday Derby Bhangra classes, Jaggo & Boliyan nights, and Band Baja processions.",
  alternates: { canonical: "/journal" },
};

export const dynamic = "force-dynamic";

export default async function JournalPage() {
  const store = await readStore();
  const articles = store.articles.filter((a) => a.published);

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "UK Event & Culture Guides", path: "/journal" },
  ]);

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Punjab Bhangra Crew UK Planning & Pricing Guides",
    numberOfItems: articles.length,
    itemListElement: articles.map((art, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: art.title,
      url: `${SITE_URL}/journal/${art.slug}`,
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
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
          <p className="eyebrow text-[#C8A45D]">
            Editorial Knowledge Base &bull; {articles.length} UK Pillar Guides
          </p>
          <h1 className="display-hero mt-2 text-[#F6F1E7]">
            UK Event, Wedding &amp; Culture Guides
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#F6F1E7]/75 sm:text-lg">
            Practical UK pricing breakdowns, venue sound-limiter advice, HR
            workshop checklists, and Punjabi cultural traditions written by
            founder {store.settings.founderName} and the Punjab Bhangra Crew
            team (Est. 2013 in Derby).
          </p>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {articles.map((art) => (
              <Link
                key={art.id}
                href={`/journal/${art.slug}`}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#171513] transition-colors hover:border-[#C8A45D]/50"
              >
                <div>
                  <div className="relative aspect-[3/2]">
                    <Image
                      src={art.coverImage}
                      alt={art.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-7 pb-4">
                    <p className="text-xs font-medium text-[#C8A45D]">
                      {art.category} &bull; {formatUkDate(art.publishedAt)} &bull;{" "}
                      {art.readTime}
                    </p>
                    <h2 className="mt-2 font-editorial text-3xl text-[#F6F1E7] group-hover:text-[#C8A45D]">
                      {art.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#F6F1E7]/75">
                      {art.excerpt}
                    </p>
                  </div>
                </div>
                <div className="px-7 pb-7">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C8A45D]">
                    Read Full Guide
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
