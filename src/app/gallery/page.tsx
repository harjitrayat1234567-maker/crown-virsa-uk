import React from "react";
import type { Metadata } from "next";
import { readStore } from "@/lib/store";
import { GalleryClient } from "@/components/GalleryClient";
import { VideoReelsSection } from "@/components/VideoReelsSection";

export const metadata: Metadata = {
  title: "Performance Gallery & Videos | Punjab Bhangra Crew",
  description:
    "Explore authentic Punjab Bhangra Crew performance photography and video highlights from weddings, festivals, and cultural events across the UK.",
  alternates: { canonical: "/gallery" },
};

export const dynamic = "force-dynamic";

export default async function GalleryPage() {
  const store = await readStore();

  return (
    <>
      <section className="bg-[#FAF7F0] pt-28 pb-16 text-[#252525] sm:pt-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <p className="eyebrow">Performance Archive</p>
          <h1 className="display-hero mt-3 text-[#252525]">
            Gallery &amp; Performance Films
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#625D55] sm:text-base">
            Browse authentic photographs from Punjab Bhangra Crew performances
            alongside editorial visuals for our specialist UK entertainment
            services.
          </p>

          <div className="mt-10">
            <GalleryClient items={store.gallery} />
          </div>
        </div>
      </section>

      <VideoReelsSection instagramUrl={store.settings.instagramUrl} />
    </>
  );
}
