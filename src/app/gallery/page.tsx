import React from "react";
import type { Metadata } from "next";
import { readStore } from "@/lib/store";
import { GalleryClient } from "@/components/GalleryClient";

export const metadata: Metadata = {
  title: "Performance Gallery | Photography & Showcases",
  description:
    "Explore our editorial gallery of luxury UK weddings, corporate galas, dhol performances, Bhangra showcases, live singing, and Band Baja processions.",
  alternates: { canonical: "/gallery" },
};

export const dynamic = "force-dynamic";

export default async function GalleryPage() {
  const store = await readStore();

  return (
    <section className="bg-[#0B0B0D] pt-32 pb-24 text-[#F8F5EE]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <p className="eyebrow text-[#D4AF37]">Editorial Archive</p>
        <h1 className="display-hero mt-3 text-[#F8F5EE]">
          Performance Gallery
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#F8F5EE]/75 sm:text-base">
          Filter across weddings, corporate galas, dhol percussion, Bhangra
          showcases, live vocals, workshops, and Band Baja processions.
        </p>

        <div className="mt-10">
          <GalleryClient items={store.gallery} />
        </div>
      </div>
    </section>
  );
}
