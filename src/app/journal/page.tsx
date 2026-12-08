import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { readStore } from "@/lib/store";
import { formatUkDate } from "@/lib/validation";

export const metadata: Metadata = {
  title: "Journal | UK Bhangra, Dhol & Wedding Guides",
  description:
    "In-depth UK guides on hiring dhol players, corporate Bhangra workshops, weekly Bhangra classes in Derby, and Band Baja wedding processions.",
  alternates: { canonical: "/journal" },
};

export const dynamic = "force-dynamic";

export default async function JournalPage() {
  const store = await readStore();
  const articles = store.articles.filter((a) => a.published);

  return (
    <section className="bg-[#0E0D0C] pt-28 pb-24 text-[#F6F1E7] sm:pt-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <p className="eyebrow text-[#C8A45D]">Editorial Guides</p>
        <h1 className="display-hero mt-2 text-[#F6F1E7]">
          UK Event &amp; Culture Guides
        </h1>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {articles.map((art) => (
            <Link
              key={art.id}
              href={`/journal/${art.slug}`}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-[#171513] transition-colors hover:border-[#C8A45D]/50"
            >
              <div className="relative aspect-[3/2]">
                <Image
                  src={art.coverImage}
                  alt={art.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-7">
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
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#C8A45D]">
                  Read Full Guide
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
