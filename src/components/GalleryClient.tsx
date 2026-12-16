"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { GalleryCategory, GalleryItem } from "@/types";

const CATEGORIES: GalleryCategory[] = [
  "All",
  "Bhangra Performances",
  "Weddings",
  "Dhol Performances",
  "Bhangra Classes",
  "Live Singing",
  "Workshops",
  "Band Baja",
];

export function GalleryClient({ items }: { items: GalleryItem[] }) {
  const [activeCat, setActiveCat] = useState<GalleryCategory>("All");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const visibleCategories = CATEGORIES.filter(
    (cat) => cat === "All" || items.some((i) => i.category === cat)
  );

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
      <div className="flex flex-wrap gap-2">
        {visibleCategories.map((cat) => {
          const active = activeCat === cat;
          const label =
            cat === "All"
              ? "All Performances"
              : cat === "Dhol Performances"
              ? "Dhol Players"
              : cat === "Bhangra Performances"
              ? "Bhangra"
              : cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setActiveCat(cat);
                setLightboxIdx(null);
              }}
              className={`min-h-[42px] rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                active
                  ? "border-[#252525] bg-[#252525] text-[#FAF7F0]"
                  : "border-white/15 bg-[#171513] text-[#F6F1E7] hover:border-[#722F37]"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Editorial Masonry Layout */}
      <div className="mt-10 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
        {filtered.map((item, idx) => (
          <motion.button
            key={item.id}
            type="button"
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setLightboxIdx(idx)}
            className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl border border-white/10 bg-[#171513] text-left editorial-shadow"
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
                style={
                  item.objectPosition
                    ? { objectPosition: item.objectPosition }
                    : undefined
                }
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#252525]/80 via-transparent to-transparent opacity-85" />
              <span className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-[#0E0D0C]/85 text-[#F6F1E7] opacity-0 transition-opacity group-hover:opacity-100">
                <Maximize2 className="h-4 w-4" />
              </span>
              <div className="absolute inset-x-0 bottom-0 p-4 text-[#FAF7F0]">
                <p className="text-[11px] text-[#EDE5D8]">
                  {item.category} &bull; {item.location}
                </p>
                <p className="mt-0.5 font-editorial text-xl">{item.title}</p>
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
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#252525]/95 p-4 text-[#FAF7F0] backdrop-blur-md sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={openItem.title}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-[#B39765]">
                  {openItem.category} &bull; {openItem.location}
                </p>
                <p className="font-editorial text-2xl">{openItem.title}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close lightbox"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-[#FAF7F0]"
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
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs text-[#FAF7F0]"
              >
                <ChevronLeft className="h-4 w-4" />
                Previous
              </button>
              <span className="text-xs text-[#FAF7F0]/70">
                {(lightboxIdx ?? 0) + 1} / {filtered.length}
              </span>
              <button
                type="button"
                onClick={next}
                aria-label="Next image"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs text-[#FAF7F0]"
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
