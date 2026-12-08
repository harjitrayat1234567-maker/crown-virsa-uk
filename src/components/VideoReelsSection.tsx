"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Play, X, ArrowUpRight } from "lucide-react";

export interface ExperienceVideoItem {
  id: string;
  serviceTitle: string;
  serviceSlug?: string;
  caption: string;
  sourceLabel: string;
  poster: string;
  videoSrc: string;
}

const EXPERIENCE_VIDEOS: ExperienceVideoItem[] = [
  {
    id: "exp-1",
    serviceTitle: "Bhangra Performances",
    serviceSlug: "bhangra-performances",
    caption: "Live Crew Performance",
    sourceLabel: "Authentic Crew Footage",
    poster: "/images/video-thumbs/1.jpg",
    videoSrc: "/videos/authentic/performance-1.mp4",
  },
  {
    id: "exp-2",
    serviceTitle: "Professional Dhol Players",
    serviceSlug: "dhol-players",
    caption: "Grand Entrance Percussion",
    sourceLabel: "Promotional Preview",
    poster: "/images/service-dhol.jpg",
    videoSrc: "/videos/flow/flow-dhol-players.mp4",
  },
  {
    id: "exp-3",
    serviceTitle: "Bhangra Classes",
    serviceSlug: "bhangra-classes",
    caption: "Studio Tuition & Choreography",
    sourceLabel: "Promotional Preview",
    poster: "/images/service-classes.jpg",
    videoSrc: "/videos/flow/flow-bhangra-classes.mp4",
  },
  {
    id: "exp-4",
    serviceTitle: "Live Singing",
    serviceSlug: "live-singing",
    caption: "Stage Vocal Performance",
    sourceLabel: "Promotional Preview",
    poster: "/images/service-singing.jpg",
    videoSrc: "/videos/flow/flow-live-singing.mp4",
  },
  {
    id: "exp-5",
    serviceTitle: "Bhangra Workshops",
    serviceSlug: "bhangra-workshops",
    caption: "Corporate & Team Building",
    sourceLabel: "Promotional Preview",
    poster: "/images/service-workshops.jpg",
    videoSrc: "/videos/flow/flow-bhangra-workshops.mp4",
  },
  {
    id: "exp-6",
    serviceTitle: "Band Baja & Baraat",
    serviceSlug: "band-baja",
    caption: "Ceremonial Processions",
    sourceLabel: "Promotional Preview",
    poster: "/images/service-band-baja.jpg",
    videoSrc: "/videos/flow/flow-band-baja.mp4",
  },
];

export function VideoReelsSection({ instagramUrl }: { instagramUrl?: string }) {
  const [activeVideo, setActiveVideo] = useState<ExperienceVideoItem | null>(
    null
  );

  return (
    <section
      id="videos"
      className="bg-[#0E0D0C] py-16 text-[#F6F1E7] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow text-[#C8A45D]">Performance Films &amp; Reels</p>
            <h2 className="display-section mt-2 text-[#F6F1E7]">
              Experience Punjab Bhangra Crew
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs text-[#F6F1E7]/55 lg:hidden">
              Swipe left to right &rarr;
            </span>
            <a
              href={
                instagramUrl ||
                "https://www.instagram.com/punjab_bhangra_crew/"
              }
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium uppercase tracking-[0.15em] text-[#C8A45D] backdrop-blur-md transition-colors hover:border-[#C8A45D]"
            >
              @punjab_bhangra_crew
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Horizontal swipeable vertical previews on mobile, 3-column on desktop */}
        <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 no-scrollbar lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:pb-0">
          {EXPERIENCE_VIDEOS.map((item) => (
            <div
              key={item.id}
              className="w-[72vw] max-w-[280px] shrink-0 snap-start lg:w-full lg:max-w-none"
            >
              <button
                type="button"
                onClick={() => setActiveVideo(item)}
                className="group relative block aspect-[9/15] w-full overflow-hidden rounded-3xl border border-white/15 bg-[#171513] text-left transition-all hover:border-[#C8A45D]/60"
              >
                <Image
                  src={item.poster}
                  alt={`${item.serviceTitle} — ${item.caption}`}
                  fill
                  sizes="(max-width: 768px) 72vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E0D0C]/90 via-[#0E0D0C]/15 to-[#0E0D0C]/35" />

                <span className="absolute top-3.5 left-3.5 rounded-full border border-white/20 bg-[#0E0D0C]/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C8A45D] backdrop-blur-md">
                  {item.sourceLabel}
                </span>

                <span className="absolute top-1/2 left-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#C8A45D]/70 bg-[#0E0D0C]/60 text-[#C8A45D] backdrop-blur-md transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#C8A45D] group-hover:text-[#0E0D0C]">
                  <Play className="ml-0.5 h-5 w-5 fill-current" />
                </span>

                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-editorial text-2xl leading-snug text-[#F6F1E7]">
                    {item.serviceTitle}
                  </p>
                  <p className="mt-0.5 text-xs text-[#F6F1E7]/75">
                    {item.caption}
                  </p>
                </div>
              </button>

              {item.serviceSlug && (
                <Link
                  href={`/services/${item.serviceSlug}`}
                  className="mt-2.5 inline-flex items-center gap-1 text-xs font-medium text-[#C8A45D]/85 hover:text-[#C8A45D]"
                >
                  Explore {item.serviceTitle}
                  <ArrowUpRight className="h-3 w-3" />
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Video Player Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E0D0C]/92 p-4 backdrop-blur-xl"
            role="dialog"
            aria-modal="true"
            aria-label={activeVideo.serviceTitle}
            onClick={() => setActiveVideo(null)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-sm overflow-hidden rounded-3xl border border-[#C8A45D]/40 bg-[#171513] text-[#F6F1E7] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#C8A45D]">
                    {activeVideo.sourceLabel}
                  </p>
                  <p className="font-editorial text-xl">
                    {activeVideo.serviceTitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  aria-label="Close video player"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F6F1E7]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="relative aspect-[9/16] max-h-[75vh] w-full bg-black">
                <video
                  src={activeVideo.videoSrc}
                  poster={activeVideo.poster}
                  controls
                  autoPlay
                  playsInline
                  preload="none"
                  className="h-full w-full object-contain"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
