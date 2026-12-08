"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { GalleryCategory, GalleryItem } from "@/types";

const CATEGORIES: GalleryCategory[] = [
  "All",
  "Corporate Events",
  "Weddings",
  "Dhol Performances",
  "Bhangra Performances",
  "Live Singing",
  "Workshops",
  "Band Baja",
];

export function GalleryClient({ items }: { items: GalleryItem[] }) {
  const [activeCat, setActiveCat] = useState<GalleryCategory>("All");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const filtered =
    activeCat === "All"
      ? items
      : items.filter((item) => item.category === activeCat);

  const openItem = lightboxIdx !== null ? filtered[lightboxIdx] : null;

  const prev = () => {
    if (lightboxIdx === null) return;
    setLightboxIdx((lightboxIdx - 1 + filtered.length) % filtered.length);
  };

  const next = () => {
    if (lightboxIdx === null) return;
    setLightboxIdx((lightboxIdx + 1) % filtered.length);
  };

  return (
    <>
      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => {
          const active = activeCat === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setActiveCat(cat);
                setLightboxIdx(null);
              }}
              className={`min-h-[42px] rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-all ${
                active
                  ? "border-[#D4AF37] bg-[#D4AF37] text-[#0B0B0D]"
                  : "border-white/15 bg-white/[0.03] text-[#F8F5EE]/80 hover:border-[#D4AF37]/50"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Editorial Masonry-style Grid */}
      <div className="mt-10 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
        {filtered.map((item, idx) => (
          <motion.button
            key={item.id}
            type="button"
            layout
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            onClick={() => setLightboxIdx(idx)}
            className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl border border-white/10 bg-[#141418] text-left"
          >
            <div
              className={`relative w-full overflow-hidden ${
                item.aspect === "tall"
                  ? "aspect-[3/4]"
                  : item.aspect === "square"
                  ? "aspect-square"
                  : "aspect-[3/2]"
              }`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/85 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-95" />
              <span className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#0B0B0D]/60 text-[#F8F5EE] opacity-0 transition-opacity group-hover:opacity-100">
                <Maximize2 className="h-4 w-4" />
              </span>
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#D4AF37]">
                  {item.category} • {item.location}
                </p>
                <p className="mt-1 font-editorial text-xl text-[#F8F5EE]">
                  {item.title}
                </p>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Full-Screen Lightbox with Mobile Swipe */}
      <AnimatePresence>
        {openItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchStartX === null) return;
              const diff = e.changedTouches[0].clientX - touchStartX;
              if (diff > 50) prev();
              if (diff < -50) next();
              setTouchStartX(null);
            }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0B0B0D]/95 p-4 backdrop-blur-xl sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={openItem.title}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-[#D4AF37]">
                  {openItem.category} • {openItem.location}
                </p>
                <p className="font-editorial text-2xl text-[#F8F5EE]">
                  {openItem.title}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close lightbox"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-[#F8F5EE] hover:border-[#D4AF37]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative mx-auto my-4 h-[65vh] w-full max-w-5xl">
              <Image
                src={openItem.src}
                alt={openItem.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>

            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous image"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs uppercase tracking-[0.16em] text-[#F8F5EE] hover:border-[#D4AF37]"
              >
                <ChevronLeft className="h-4 w-4" />
                Previous
              </button>
              <span className="text-xs text-[#F8F5EE]/60">
                {(lightboxIdx ?? 0) + 1} / {filtered.length}
              </span>
              <button
                type="button"
                onClick={next}
                aria-label="Next image"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs uppercase tracking-[0.16em] text-[#F8F5EE] hover:border-[#D4AF37]"
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
