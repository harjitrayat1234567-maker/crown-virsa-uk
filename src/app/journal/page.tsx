import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { readStore } from "@/lib/store";
import { formatUkDate } from "@/lib/validation";

export const metadata: Metadata = {
  title: "Journal | Punjab Bhangra Crew",
  description:
    "Stories and planning notes on Punjabi Bhangra, wedding entertainment, and cultural workshops across the UK.",
  alternates: { canonical: "/journal" },
};

export const dynamic = "force-dynamic";

export default async function JournalPage() {
  const store = await readStore();
  const articles = store.articles.filter((a) => a.published);

  return (
    <section className="bg-[#FAF7F0] pt-28 pb-24 text-[#252525] sm:pt-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <p className="eyebrow">Editorial Journal</p>
        <h1 className="display-hero mt-2 text-[#252525]">
          Notes on Culture &amp; Celebration
        </h1>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {articles.map((art) => (
            <article
              key={art.id}
              className="overflow-hidden rounded-2xl border border-[#252525]/10 bg-[#F5F0E7]"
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
                <p className="text-xs font-medium text-[#722F37]">
                  {art.category} &bull; {formatUkDate(art.publishedAt)} &bull;{" "}
                  {art.readTime}
                </p>
                <h2 className="mt-2 font-editorial text-3xl text-[#252525]">
                  {art.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#625D55]">
                  {art.excerpt}
                </p>
                <div className="mt-4 space-y-2 border-t border-[#252525]/10 pt-4 text-sm leading-relaxed text-[#625D55]">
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
