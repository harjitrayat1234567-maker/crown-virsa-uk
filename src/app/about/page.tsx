import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { readStore } from "@/lib/store";

export const metadata: Metadata = {
  title: "About Punjab Bhangra Crew | Harjit Singh",
  description:
    "Learn about Punjab Bhangra Crew — led by Harjit Singh, bringing authentic Punjabi Bhangra, dhol, live music, and cultural workshops to the UK.",
  alternates: { canonical: "/about" },
};

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const store = await readStore();
  const { settings } = store;

  return (
    <>
      <section className="bg-[#FAF7F0] pt-28 pb-16 text-[#252525] sm:pt-32 sm:pb-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-10">
          <div className="lg:col-span-6">
            <p className="eyebrow">Punjab to the UK Stage</p>
            <h1 className="display-hero mt-3 text-[#252525]">
              {settings.brandIntroTitle}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#625D55]">
              {settings.brandIntroBody}
            </p>
            <div className="mt-7 rounded-2xl border border-[#B39765]/30 bg-[#F5F0E7] p-6">
              <p className="font-editorial text-2xl text-[#252525]">
                {settings.founderName}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#625D55]">
                Residing in the United Kingdom with roots in Punjab, Bharat,{" "}
                {settings.founderName} leads Punjab Bhangra Crew with an emphasis
                on collective rhythm, disciplined formations, traditional attire,
                and genuine warmth on every stage.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[3/2] overflow-hidden rounded-2xl border border-[#B39765]/30 editorial-shadow">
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

      <section className="bg-[#F5F0E7] py-16 text-[#252525] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <p className="eyebrow">Our Approach</p>
          <h2 className="display-section mt-2 text-[#252525]">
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
                className="rounded-2xl border border-[#252525]/10 bg-[#FAF7F0] p-7"
              >
                <h3 className="font-editorial text-2xl text-[#252525]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#625D55]">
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
