import React from "react";
import type { Metadata } from "next";
import { readStore } from "@/lib/store";
import { GalleryClient } from "@/components/GalleryClient";
import { VideoReelsSection } from "@/components/VideoReelsSection";

export const metadata: Metadata = {
  title: "Performance Gallery | Photography & Video Reels",
  description:
    "Explore our editorial gallery and Instagram Reels of luxury UK weddings, corporate galas, dhol performances, Bhangra showcases, live singing, and Band Baja.",
  alternates: { canonical: "/gallery" },
};

export const dynamic = "force-dynamic";

export default async function GalleryPage() {
  const store = await readStore();

  return (
    <>
      <section className="bg-[#0E0D0C] pt-32 pb-16 text-[#F6F1E7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <p className="eyebrow text-[#C8A45D]">Editorial Archive</p>
          <h1 className="display-hero mt-3 text-[#F6F1E7]">
            Performance Gallery
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#F6F1E7]/75 sm:text-base">
            Filter across weddings, corporate galas, dhol percussion, Bhangra
            showcases, live vocals, workshops, and Band Baja processions.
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
