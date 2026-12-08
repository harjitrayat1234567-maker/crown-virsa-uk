"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";

const AUTHENTIC_MARQUEE_IMAGES = [
  {
    src: "/images/authentic/78b1fcf7-fa85-4b28-b702-508ee140cd17.jpg",
    alt: "Punjab Bhangra Crew members in colourful traditional Punjabi attire",
    caption: "Crew Portrait",
  },
  {
    src: "/images/authentic/bb91d37e-c7b6-48d8-becf-5d51824fcd16.jpg",
    alt: "Punjab Bhangra Crew performing at an outdoor celebration in Derby",
    caption: "Punjab Meets Derby",
  },
  {
    src: "/images/authentic/c064c5e8-970a-46f3-ad0f-ea8c61e63725.jpg",
    alt: "Punjab Bhangra Crew live stage moment in traditional wardis",
    caption: "Live Stage Energy",
  },
  {
    src: "/images/authentic/ce02467e-8a5d-40f8-91b0-a498c46c24c2.jpg",
    alt: "Punjab Bhangra Crew formal group celebration",
    caption: "Traditional Dress",
  },
  {
    src: "/images/authentic/e2a5042a-795c-43e1-94fd-2b79e3b85300.jpg",
    alt: "Punjab Bhangra Crew performing on a community stage",
    caption: "Community Stage",
  },
  {
    src: "/images/authentic/8c3ff814-2a68-4d2f-894d-fcd3ce2a06d4.jpg",
    alt: "Bhangra dancers in motion at an outdoor UK event",
    caption: "Bhangra in Motion",
  },
  {
    src: "/images/authentic/a96c02ae-8081-45d9-8038-67eb6b7f2400.jpg",
    alt: "Punjab Bhangra Crew indoor evening performance",
    caption: "Evening Showcase",
  },
  {
    src: "/images/authentic/b7d99482-af83-4936-a7da-74b760fa5236.jpg",
    alt: "Coordinated outdoor Bhangra formation by Punjab Bhangra Crew",
    caption: "Outdoor Formation",
  },
];

export function SeamlessMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <section
      id="marquee"
      aria-label="Authentic Punjab Bhangra Crew Performance Photography"
      className="overflow-hidden border-b border-[#C8A45D]/15 bg-[#171513] py-10 text-[#F6F1E7] sm:py-14"
    >
      <div className="mx-auto mb-6 flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
        <div>
          <p className="eyebrow text-[#C8A45D]">Authentic Performances</p>
          <p className="mt-1 font-editorial text-2xl text-[#F6F1E7] sm:text-3xl">
            Punjab Bhangra Crew in Motion
          </p>
        </div>

        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          aria-label={paused ? "Resume image carousel" : "Pause image carousel"}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#C8A45D]/40 bg-white/5 px-4 py-2 text-xs font-medium text-[#C8A45D] transition-colors hover:bg-[#C8A45D] hover:text-[#0E0D0C]"
        >
          {paused ? (
            <>
              <Play className="h-3.5 w-3.5" />
              <span>Play</span>
            </>
          ) : (
            <>
              <Pause className="h-3.5 w-3.5" />
              <span>Pause</span>
            </>
          )}
        </button>
      </div>

      <div
        className={`marquee-container relative w-full overflow-hidden ${
          paused ? "marquee-paused" : ""
        }`}
      >
        <div className="marquee-track">
          {[0, 1].map((dupIndex) => (
            <div
              key={dupIndex}
              aria-hidden={dupIndex === 1}
              className="flex shrink-0 items-center gap-4 pr-4 sm:gap-6 sm:pr-6"
            >
              {AUTHENTIC_MARQUEE_IMAGES.map((item) => (
                <figure
                  key={`${dupIndex}-${item.src}`}
                  className="group relative h-[220px] w-[300px] shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-[#0E0D0C] sm:h-[270px] sm:w-[380px]"
                >
                  <Image
                    src={item.src}
                    alt={dupIndex === 0 ? item.alt : ""}
                    fill
                    sizes="(max-width: 640px) 300px, 380px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0E0D0C]/85 via-[#0E0D0C]/25 to-transparent px-4 pt-8 pb-3 text-xs font-medium text-[#F6F1E7]">
                    {item.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
