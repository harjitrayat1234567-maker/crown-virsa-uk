"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Star } from "lucide-react";
import { MagneticButton } from "./MotionPrimitives";

interface HeroSectionProps {
  headline: string;
  subheadline: string;
}

const HERO_MOTION_IMAGES = [
  {
    src: "/images/authentic/78b1fcf7-fa85-4b28-b702-508ee140cd17.jpg",
    alt: "Punjab Bhangra Crew Bhangra dancers and Punjabi Dhol players performing in traditional attire across the UK",
  },
  {
    src: "/images/authentic/c064c5e8-970a-46f3-ad0f-ea8c61e63725.jpg",
    alt: "Punjab Bhangra Crew stage formation in traditional Punjabi wardis",
  },
  {
    src: "/images/authentic/ce02467e-8a5d-40f8-91b0-a498c46c24c2.jpg",
    alt: "Punjab Bhangra Crew wedding celebration attire in the UK",
  },
  {
    src: "/images/authentic/bb91d37e-c7b6-48d8-becf-5d51824fcd16.jpg",
    alt: "Punjab Bhangra Crew performing outdoors in Derby, United Kingdom",
  },
  {
    src: "/images/authentic/e2a5042a-795c-43e1-94fd-2b79e3b85300.jpg",
    alt: "Punjab Bhangra Crew live community stage showcase in the UK",
  },
];

export function HeroSection({ headline, subheadline }: HeroSectionProps) {
  const reduced = useReducedMotion();
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_MOTION_IMAGES.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [reduced]);

  const heroStats = [
    {
      value: "Since 2011",
      label: "Active UK Crew & Derby HQ",
    },
    {
      value: "5.0 ★ (42)",
      label: "Verified Google Reviews",
    },
    {
      value: "1–12+ Cast",
      label: "Solo Dhol to Full Band Baja",
    },
    {
      value: "50+ UK Cities",
      label: "Midlands, London & Nationwide",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#0E0D0C] pt-0 pb-8 sm:flex sm:min-h-[100svh] sm:items-end sm:pt-28 sm:pb-20">
      {/* Continuous 5-Photo Cinematic Motion Reel: starts right at y=0 and dissolves smoothly via shadow gradients */}
      <div className="relative z-0 aspect-[4/3] w-full overflow-hidden sm:absolute sm:inset-0 sm:aspect-auto sm:h-full">
        {HERO_MOTION_IMAGES.map((img, idx) => {
          const isActive = idx === activeSlide;
          return (
            <motion.div
              key={img.src}
              initial={false}
              animate={{
                opacity: isActive ? 1 : 0,
                scale: reduced ? 1 : isActive ? 1.05 : 1,
              }}
              transition={{
                opacity: { duration: 1.3, ease: "easeInOut" },
                scale: { duration: 5.5, ease: "easeOut" },
              }}
              className="absolute inset-0"
              aria-hidden={!isActive}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                priority={idx === 0}
                sizes="100vw"
                className="object-cover object-top opacity-95 sm:object-center sm:opacity-75"
              />
            </motion.div>
          );
        })}

        {/* Soft top shadow behind navbar + seamless multi-stop bottom shadow fade on mobile (zero hard line) */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#0E0D0C]/80 via-[#0E0D0C]/30 to-transparent sm:hidden" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0E0D0C] via-[#0E0D0C]/75 to-transparent sm:hidden" />
      </div>

      {/* Desktop/Laptop overlay gradients */}
      <div className="pointer-events-none absolute inset-0 z-10 hidden bg-gradient-to-t from-[#0E0D0C] via-[#0E0D0C]/60 to-[#0E0D0C]/35 sm:block" />
      <div className="pointer-events-none absolute inset-0 z-10 hidden bg-gradient-to-r from-[#0E0D0C]/85 via-[#0E0D0C]/40 to-transparent sm:block" />

      <div className="relative z-20 mx-auto -mt-8 w-full max-w-7xl px-4 sm:mt-0 sm:px-6 lg:px-10">
        <div className="max-w-3xl">
          <motion.p
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[#C8A45D] sm:text-[0.72rem] sm:tracking-[0.22em]"
          >
            Punjab Bhangra Crew &bull; Est. 2011 in Derby &bull; Nationwide UK
          </motion.p>

          <motion.h1
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-2.5 font-editorial text-[1.75rem] leading-[1.06] font-medium tracking-[-0.02em] text-[#F6F1E7] sm:mt-4 sm:text-[clamp(2.35rem,5.2vw,5.1rem)] sm:leading-[1.03]"
          >
            {headline}
          </motion.h1>

          <motion.p
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 max-w-2xl text-xs leading-relaxed text-[#F6F1E7]/85 sm:mt-5 sm:text-lg"
          >
            {subheadline}
          </motion.p>

          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.48 }}
            className="mt-4 flex flex-wrap items-center gap-2 sm:mt-9 sm:gap-4"
          >
            <MagneticButton>
              <Link
                href="/book"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#C8A45D] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#0E0D0C] transition-all hover:bg-[#dcc084] sm:min-h-[48px] sm:gap-2 sm:px-7 sm:py-3 sm:text-xs sm:tracking-[0.18em]"
              >
                Enquire Now
                <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </Link>
            </MagneticButton>

            <Link
              href="#services"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#F6F1E7] backdrop-blur-xl transition-all hover:border-[#C8A45D] hover:text-[#C8A45D] sm:min-h-[48px] sm:gap-2 sm:px-7 sm:py-3 sm:text-xs sm:tracking-[0.18em]"
            >
              Explore Our Services
            </Link>

            <a
              href="#reviews"
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[#C8A45D]/40 bg-[#141210]/75 px-3 py-1.5 text-[11px] font-medium text-[#F6F1E7] backdrop-blur-md transition-colors hover:border-[#C8A45D] sm:min-h-[44px] sm:gap-2 sm:px-4 sm:py-2 sm:text-xs"
            >
              <span className="flex items-center gap-0.5 text-[#C8A45D]">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="h-3 w-3 fill-current sm:h-3.5 sm:w-3.5" />
                ))}
              </span>
              <span>5.0 ★ (42 Google Reviews)</span>
            </a>
          </motion.div>
        </div>

        {/* Quotable Semantic Key-Facts Micro-Stats Strip */}
        <motion.dl
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.6 }}
          className="mt-5 grid max-w-4xl grid-cols-2 gap-2 sm:mt-11 sm:grid-cols-4 sm:gap-4"
        >
          {heroStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-white/12 bg-[#141210]/75 px-3 py-2 backdrop-blur-md sm:rounded-2xl sm:px-4 sm:py-3.5"
            >
              <dt className="text-[9px] uppercase tracking-[0.1em] text-[#F6F1E7]/65 sm:text-[11px] sm:tracking-[0.14em]">
                {stat.label}
              </dt>
              <dd className="mt-0.5 font-editorial text-lg font-semibold text-[#C8A45D] sm:mt-1 sm:text-3xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </motion.dl>

        <motion.a
          href="#marquee"
          initial={reduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          aria-label="Scroll to performance showcase"
          className="mt-10 hidden items-center gap-3 text-xs uppercase tracking-[0.22em] text-[#F6F1E7]/65 transition-colors hover:text-[#C8A45D] sm:inline-flex"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C8A45D]/40 bg-white/5 backdrop-blur-md">
            <ArrowDown className="h-3.5 w-3.5 text-[#C8A45D]" />
          </span>
          Discover Punjab Bhangra Crew
        </motion.a>
      </div>
    </section>
  );
}
