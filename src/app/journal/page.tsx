import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { readStore } from "@/lib/store";
import { formatUkDate } from "@/lib/validation";

export const metadata: Metadata = {
  title: "Journal | UK Event Planning & Cultural Insights",
  description:
    "Editorial notes on planning luxury Baraats, corporate Bhangra workshops, and Punjabi cultural entertainment across the United Kingdom.",
  alternates: { canonical: "/journal" },
};

export const dynamic = "force-dynamic";

export default async function JournalPage() {
  const store = await readStore();
  const articles = store.articles.filter((a) => a.published);

  return (
    <section className="bg-[#0B0B0D] pt-32 pb-24 text-[#F8F5EE]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <p className="eyebrow text-[#D4AF37]">Editorial Journal</p>
        <h1 className="display-hero mt-3 text-[#F8F5EE]">
          Notes on Culture &amp; Celebration
        </h1>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {articles.map((art) => (
            <article
              key={art.id}
              className="overflow-hidden rounded-2xl border border-white/10 bg-[#141418]"
            >
              <div className="relative aspect-[3/2]">
                <Image
                  src={art.coverImage}
                  alt={art.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="p-7">
                <p className="text-xs uppercase tracking-[0.16em] text-[#D4AF37]">
                  {art.category} • {formatUkDate(art.publishedAt)} •{" "}
                  {art.readTime}
                </p>
                <h2 className="mt-3 font-editorial text-3xl text-[#F8F5EE]">
                  {art.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#F8F5EE]/75">
                  {art.excerpt}
                </p>
                <div className="mt-4 space-y-2 border-t border-white/10 pt-4 text-sm leading-relaxed text-[#F8F5EE]/70">
                  {art.content.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
