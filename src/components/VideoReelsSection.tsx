"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Play, X, ArrowUpRight } from "lucide-react";

export interface ReelItem {
  id: string;
  title: string;
  category: string;
  location: string;
  duration: string;
  poster: string;
  videoSrc: string;
}

const REELS: ReelItem[] = [
  {
    id: "reel-1",
    title: "Mayfair Ballroom Dhol Entrance",
    category: "Wedding Reception",
    location: "Mayfair, London",
    duration: "0:06",
    poster: "/images/hero-luxury-dhol.jpg",
    videoSrc: "/videos/reel-dhol-entrance.mp4",
  },
  {
    id: "reel-2",
    title: "Royal Maroon Stage Showcase",
    category: "Bhangra Ensemble",
    location: "Birmingham",
    duration: "0:06",
    poster: "/images/service-performances.jpg",
    videoSrc: "/videos/reel-bhangra-stage.mp4",
  },
  {
    id: "reel-3",
    title: "Country Manor Baraat & Band Baja",
    category: "Band Baja",
    location: "Cotswolds",
    duration: "0:06",
    poster: "/images/service-band-baja.jpg",
    videoSrc: "/videos/reel-baraat-manor.mp4",
  },
  {
    id: "reel-4",
    title: "Black-Tie Corporate Gala Finale",
    category: "Corporate Events",
    location: "City of London",
    duration: "0:06",
    poster: "/images/corporate-gala.jpg",
    videoSrc: "/videos/reel-corporate-gala.mp4",
  },
];

export function VideoReelsSection({ instagramUrl }: { instagramUrl?: string }) {
  const [activeReel, setActiveReel] = useState<ReelItem | null>(null);

  return (
    <section className="bg-[#0E0D0C] py-16 text-[#F6F1E7] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow text-[#C8A45D]">
              Instagram Reels &amp; Live Film
            </p>
            <h2 className="display-section mt-2 text-[#F6F1E7]">
              Watch Us Perform
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs text-[#F6F1E7]/55 lg:hidden">
              Swipe left to right &rarr;
            </span>
            <a
              href={instagramUrl || "https://instagram.com"}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium uppercase tracking-[0.15em] text-[#C8A45D] backdrop-blur-md transition-colors hover:border-[#C8A45D]"
            >
              Instagram Reels
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Horizontal left-to-right swipe on mobile, 4-column editorial grid on desktop */}
        <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 no-scrollbar lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:pb-0">
          {REELS.map((reel) => (
            <button
              key={reel.id}
              type="button"
              onClick={() => setActiveReel(reel)}
              className="group relative aspect-[9/15] w-[72vw] max-w-[280px] shrink-0 snap-start overflow-hidden rounded-3xl border border-white/15 bg-[#171513] text-left transition-all hover:border-[#C8A45D]/60 sm:w-[44vw] lg:w-full lg:max-w-none"
            >
              <Image
                src={reel.poster}
                alt={reel.title}
                fill
                sizes="(max-width: 768px) 72vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E0D0C]/90 via-[#0E0D0C]/15 to-[#0E0D0C]/35" />

              {/* Top Reel Badge */}
              <div className="absolute top-3.5 right-3.5 left-3.5 flex items-center justify-between">
                <span className="rounded-full border border-white/20 bg-[#0E0D0C]/55 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F6F1E7] backdrop-blur-md">
                  {reel.category}
                </span>
                <span className="rounded-full bg-[#0E0D0C]/65 px-2.5 py-1 text-[10px] text-[#C8A45D] backdrop-blur-md">
                  {reel.duration}
                </span>
              </div>

              {/* Center Play Button */}
              <span className="absolute top-1/2 left-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#C8A45D]/70 bg-[#0E0D0C]/60 text-[#C8A45D] backdrop-blur-md transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#C8A45D] group-hover:text-[#0E0D0C]">
                <Play className="ml-0.5 h-5 w-5 fill-current" />
              </span>

              {/* Bottom Info */}
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#C8A45D]">
                  {reel.location}
                </p>
                <p className="mt-1 font-editorial text-xl leading-snug text-[#F6F1E7]">
                  {reel.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Video Player Modal */}
      <AnimatePresence>
        {activeReel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E0D0C]/90 p-4 backdrop-blur-xl"
            role="dialog"
            aria-modal="true"
            aria-label={activeReel.title}
            onClick={() => setActiveReel(null)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-sm overflow-hidden rounded-3xl border border-[#C8A45D]/40 bg-[#171513] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#C8A45D]">
                    {activeReel.category} • {activeReel.location}
                  </p>
                  <p className="font-editorial text-lg text-[#F6F1E7]">
                    {activeReel.title}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveReel(null)}
                  aria-label="Close video player"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F6F1E7]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="relative aspect-[9/16] w-full bg-black">
                <video
                  src={activeReel.videoSrc}
                  poster={activeReel.poster}
                  controls
                  autoPlay
                  playsInline
                  loop
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
