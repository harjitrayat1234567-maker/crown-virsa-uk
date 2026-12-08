import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Phone } from "lucide-react";
import { readStore } from "@/lib/store";
import { buildBreadcrumbSchema, SITE_URL } from "@/lib/schema";
import { formatUkDate } from "@/lib/validation";
import { FAQAccordion } from "@/components/FAQAccordion";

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
      type: "article",
      title: article.title,
      description: article.excerpt,
      publishedTime: article.publishedAt,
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

  const relatedArticles = store.articles
    .filter((a) => a.published && a.slug !== article.slug)
    .slice(0, 3);

  const telHref = `tel:${store.settings.phone.replace(/[^+\d]/g, "")}`;

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "UK Guides & Journal", path: "/journal" },
    { name: article.title, path: `/journal/${article.slug}` },
  ]);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${SITE_URL}/journal/${article.slug}#article`,
    headline: article.title,
    description: article.excerpt,
    image: `${SITE_URL}${article.coverImage}`,
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    inLanguage: "en-GB",
    author: {
      "@type": "Person",
      name: store.settings.founderName,
      jobTitle: "Founder & Lead Bhangra Director",
    },
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/journal/${article.slug}`,
    },
  };

  const faqSchema =
    article.faqs && article.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: article.faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: f.answer,
            },
          })),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      <article className="bg-[#0E0D0C] pt-28 pb-24 text-[#F6F1E7] sm:pt-32">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
          <Link
            href="/journal"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#C8A45D] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All UK Event &amp; Culture Guides
          </Link>

          <p className="eyebrow mt-6 text-[#C8A45D]">
            {article.category} &bull; {formatUkDate(article.publishedAt)} &bull;{" "}
            {article.readTime} &bull; By {store.settings.founderName}
          </p>
          <h1 className="display-hero mt-3 text-[#F6F1E7]">{article.title}</h1>
          <p className="mt-4 text-base leading-relaxed text-[#F6F1E7]/80 sm:text-lg">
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

          {/* Lead Paragraphs */}
          <div className="mt-10 space-y-5 text-base leading-relaxed text-[#F6F1E7]/85 sm:text-lg">
            {article.content.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>

          {/* Optional Semantic Comparison Table */}
          {article.table && (
            <div className="my-12 overflow-x-auto rounded-2xl border border-white/12 bg-[#171513]">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                {article.table.caption && (
                  <caption className="border-b border-white/10 bg-[#0E0D0C]/50 px-5 py-3 text-left text-xs font-semibold uppercase tracking-[0.14em] text-[#C8A45D]">
                    {article.table.caption}
                  </caption>
                )}
                <thead>
                  <tr className="border-b border-white/12 bg-[#0E0D0C]/80 text-xs uppercase tracking-[0.12em] text-[#C8A45D]">
                    {article.table.headers.map((h) => (
                      <th key={h} className="px-5 py-3.5 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {article.table.rows.map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/[0.02]">
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`px-5 py-4 ${
                            cIdx === 0
                              ? "font-medium text-[#F6F1E7]"
                              : cIdx === row.length - 1 &&
                                cell.includes("£")
                              ? "font-semibold text-[#C8A45D]"
                              : "text-[#F6F1E7]/80"
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Structured H2 Sections */}
          {article.sections && article.sections.length > 0 && (
            <div className="mt-10 space-y-10">
              {article.sections.map((sec) => (
                <section key={sec.heading} className="space-y-4">
                  <h2 className="font-editorial text-3xl text-[#C8A45D] sm:text-4xl">
                    {sec.heading}
                  </h2>
                  {sec.paragraphs.map((p) => (
                    <p
                      key={p}
                      className="text-base leading-relaxed text-[#F6F1E7]/85"
                    >
                      {p}
                    </p>
                  ))}
                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul className="mt-4 space-y-3 rounded-2xl border border-white/10 bg-[#171513] p-6 text-sm text-[#F6F1E7]/90 sm:text-base">
                      {sec.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-3">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A45D]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>
          )}

          {/* Article-Specific FAQs */}
          {article.faqs && article.faqs.length > 0 && (
            <div className="mt-14 rounded-3xl border border-white/10 bg-[#171513] p-7 sm:p-9">
              <p className="eyebrow text-[#C8A45D]">Quick Answers</p>
              <h2 className="mt-2 mb-6 font-editorial text-3xl text-[#F6F1E7]">
                Frequently Asked Questions
              </h2>
              <FAQAccordion items={article.faqs} theme="dark" />
            </div>
          )}

          {/* Internal Service & Location Mesh */}
          <div className="mt-12 rounded-2xl border border-white/10 bg-[#171513] p-6">
            <p className="eyebrow text-[#C8A45D]">Explore Related UK Services</p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {store.services.map((srv) => (
                <Link
                  key={srv.slug}
                  href={`/services/${srv.slug}`}
                  className="rounded-full border border-white/15 bg-[#0E0D0C] px-4 py-1.5 text-xs font-medium text-[#F6F1E7]/85 transition-colors hover:border-[#C8A45D] hover:text-[#C8A45D]"
                >
                  {srv.shortTitle}
                </Link>
              ))}
              <Link
                href="/corporate-events"
                className="rounded-full border border-white/15 bg-[#0E0D0C] px-4 py-1.5 text-xs font-medium text-[#F6F1E7]/85 transition-colors hover:border-[#C8A45D] hover:text-[#C8A45D]"
              >
                Corporate Workshops
              </Link>
              <Link
                href="/weddings"
                className="rounded-full border border-white/15 bg-[#0E0D0C] px-4 py-1.5 text-xs font-medium text-[#F6F1E7]/85 transition-colors hover:border-[#C8A45D] hover:text-[#C8A45D]"
              >
                Asian Weddings
              </Link>
              <Link
                href="/locations"
                className="rounded-full border border-[#C8A45D]/40 bg-[#0E0D0C] px-4 py-1.5 text-xs font-semibold text-[#C8A45D]"
              >
                All 50+ UK Cities &rarr;
              </Link>
            </div>
          </div>

          {/* Direct CTA Card */}
          <div className="mt-10 rounded-2xl border border-[#C8A45D]/35 bg-[#171513] p-7">
            <p className="font-editorial text-3xl text-[#F6F1E7]">
              Plan Your Event with Punjab Bhangra Crew
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#F6F1E7]/75">
              Established in Derby since 2013 &bull; Rated 5.0 ★ across 42
              verified Google Reviews &bull; Direct UK quotes with zero agency
              commission.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/book"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#C8A45D] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#0E0D0C] hover:bg-[#dcc084]"
              >
                5-Step WhatsApp Quote
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={telHref}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/25 px-6 py-2.5 text-xs font-semibold text-[#F6F1E7] hover:border-[#C8A45D]"
              >
                <Phone className="h-3.5 w-3.5 text-[#C8A45D]" />
                Call {store.settings.phone}
              </a>
            </div>
          </div>

          {/* Related Guides */}
          {relatedArticles.length > 0 && (
            <div className="mt-16 border-t border-white/10 pt-12">
              <p className="eyebrow text-[#C8A45D]">Keep Reading</p>
              <h2 className="mt-2 font-editorial text-3xl text-[#F6F1E7]">
                More UK Planning Guides
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
                {relatedArticles.map((rel) => (
                  <Link
                    key={rel.id}
                    href={`/journal/${rel.slug}`}
                    className="group rounded-2xl border border-white/10 bg-[#171513] p-5 transition-colors hover:border-[#C8A45D]/60"
                  >
                    <p className="text-[11px] font-medium text-[#C8A45D]">
                      {rel.category} &bull; {rel.readTime}
                    </p>
                    <h3 className="mt-2 font-editorial text-xl leading-snug text-[#F6F1E7] group-hover:text-[#C8A45D]">
                      {rel.title}
                    </h3>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>
    </>
  );
}
