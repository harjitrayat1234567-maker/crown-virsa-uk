import React from "react";
import type { Metadata } from "next";
import { readStore } from "@/lib/store";
import { buildBreadcrumbSchema, buildVideoGallerySchema } from "@/lib/schema";
import { GalleryClient } from "@/components/GalleryClient";
import { VideoReelsSection } from "@/components/VideoReelsSection";

export const metadata: Metadata = {
  title: "Performance Gallery & Live Videos | UK Bhangra & Dhol",
  description:
    "Explore authentic Punjab Bhangra Crew performance photography and live audio video highlights from UK Asian weddings, Baraats, festivals, and corporate workshops.",
  alternates: { canonical: "/gallery" },
};

export const dynamic = "force-dynamic";

export default async function GalleryPage() {
  const store = await readStore();
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Gallery & Performance Videos", path: "/gallery" },
  ]);
  const videoGallerySchema = buildVideoGallerySchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(videoGallerySchema) }}
      />
      <section className="bg-[#0E0D0C] pt-28 pb-16 text-[#F6F1E7] sm:pt-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <p className="eyebrow">Performance Archive</p>
          <h1 className="display-hero mt-3 text-[#F6F1E7]">
            Gallery &amp; Performance Films
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#F6F1E7]/75 sm:text-base">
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
