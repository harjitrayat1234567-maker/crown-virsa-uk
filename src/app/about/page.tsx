import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { readStore } from "@/lib/store";
import { buildBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "About Punjab Bhangra Crew | Est. 2011 in Derby • Harjit Singh",
  description:
    "Founded in 2011 and led by Harjit Singh from Derby (DE24 9AE), Punjab Bhangra Crew is a 5.0★ rated UK Bhangra dance troupe, Punjabi Dhol collective, and cultural workshop provider.",
  alternates: { canonical: "/about" },
};

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const store = await readStore();
  const { settings } = store;
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "About Punjab Bhangra Crew", path: "/about" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <section className="bg-[#0E0D0C] pt-28 pb-16 text-[#F6F1E7] sm:pt-32 sm:pb-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-10">
          <div className="lg:col-span-6">
            <p className="eyebrow text-[#C8A45D]">
              Est. 2011 in Derby &bull; Punjab to the UK Stage
            </p>
            <h1 className="display-hero mt-3 text-[#F6F1E7]">
              {settings.brandIntroTitle}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#F6F1E7]/75">
              {settings.brandIntroBody}
            </p>

            <dl className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: "Active Since", value: "2011" },
                { label: "Google Rating", value: "5.0 ★ (42)" },
                { label: "Derby Classes", value: "Weekly Tue" },
                { label: "UK Coverage", value: "50+ Cities" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-white/10 bg-[#171513] px-3.5 py-3"
                >
                  <dt className="text-[10px] uppercase tracking-[0.14em] text-[#F6F1E7]/65">
                    {stat.label}
                  </dt>
                  <dd className="mt-1 font-editorial text-2xl text-[#C8A45D]">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-7 rounded-2xl border border-[#C8A45D]/30 bg-[#171513] p-6">
              <p className="font-editorial text-2xl text-[#F6F1E7]">
                {settings.founderName} &mdash; Founder &amp; Lead Director
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#F6F1E7]/75">
                Based at {settings.officeAddress} with deep roots in Punjab,{" "}
                {settings.founderName} has led Punjab Bhangra Crew in the UK
                community since 2011 — directing weekly Tuesday Bhangra classes
                in Derby alongside nationwide wedding Baraats, Jaggo &amp;
                Boliyan nights, stage performances, and corporate cultural
                workshops.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[3/2] overflow-hidden rounded-2xl border border-[#C8A45D]/30 editorial-shadow">
              <Image
                src="/images/authentic/c064c5e8-970a-46f3-ad0f-ea8c61e63725.jpg"
                alt="Punjab Bhangra Crew dancers gathered together after a UK performance"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#171513] py-16 text-[#F6F1E7] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <p className="eyebrow">Our Approach</p>
          <h2 className="display-section mt-2 text-[#F6F1E7]">
            Built Around Movement, Music &amp; Community
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                title: "Bhangra-Focused Craft",
                body: "Every performance centres authentic Punjabi folk footwork, expressive upper-body energy, and live percussion timing.",
              },
              {
                title: "Collective Formations",
                body: "Whether appearing as a focused duo or a full celebration troupe, spacing, timing, and visual cohesion come first.",
              },
              {
                title: "Honest Representation",
                body: "We present genuine photographs and confirmed event details without inventing awards, client lists, or credentials.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-[#0E0D0C] p-7"
              >
                <h3 className="font-editorial text-2xl text-[#F6F1E7]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#F6F1E7]/75">
                  {item.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <Link
              href="/book"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#252525] px-7 py-3 text-xs font-semibold text-[#FAF7F0] hover:bg-[#722F37]"
            >
              Enquire About Your Event
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
