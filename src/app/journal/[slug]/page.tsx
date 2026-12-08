import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { readStore } from "@/lib/store";
import { formatUkDate } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const store = await readStore();
  const article = store.articles.find((a) => a.slug === slug && a.published);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/journal/${article.slug}` },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      images: [{ url: article.coverImage, alt: article.title }],
    },
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const store = await readStore();
  const article = store.articles.find((a) => a.slug === slug && a.published);
  if (!article) notFound();

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,
    author: {
      "@type": "Organization",
      name: store.settings.brandName,
    },
    publisher: {
      "@type": "Organization",
      name: store.settings.brandName,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <article className="bg-[#0E0D0C] pt-28 pb-24 text-[#F6F1E7] sm:pt-32">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
          <Link
            href="/journal"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#C8A45D] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Journal Guides
          </Link>

          <p className="eyebrow mt-6 text-[#C8A45D]">
            {article.category} &bull; {formatUkDate(article.publishedAt)} &bull;{" "}
            {article.readTime}
          </p>
          <h1 className="display-hero mt-3 text-[#F6F1E7]">{article.title}</h1>
          <p className="mt-4 text-base leading-relaxed text-[#F6F1E7]/75 sm:text-lg">
            {article.excerpt}
          </p>

          <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-2xl border border-white/10">
            <Image
              src={article.coverImage}
              alt={article.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-cover"
            />
          </div>

          <div className="mt-10 space-y-5 text-base leading-relaxed text-[#F6F1E7]/85">
            {article.content.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-[#C8A45D]/30 bg-[#171513] p-7">
            <p className="font-editorial text-2xl text-[#F6F1E7]">
              Plan Your Event with Punjab Bhangra Crew
            </p>
            <p className="mt-2 text-sm text-[#F6F1E7]/75">
              Rated 5.0 stars across 42 Google Reviews. Check availability and
              send your enquiry directly on WhatsApp.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/book"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#C8A45D] px-6 py-2.5 text-xs font-semibold text-[#0E0D0C]"
              >
                Enquire Now
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/services/dhol-players"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 px-6 py-2.5 text-xs font-semibold text-[#F6F1E7]"
              >
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
