"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Star } from "lucide-react";
import { MagneticButton } from "./MotionPrimitives";

interface HeroSectionProps {
  headline: string;
  subheadline: string;
}

export function HeroSection({ headline, subheadline }: HeroSectionProps) {
  const reduced = useReducedMotion();

  const heroStats = [
    {
      value: "Since 2013",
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
    <section className="relative flex min-h-[92svh] items-end overflow-hidden bg-[#0E0D0C] pt-28 pb-14 sm:min-h-[100svh] sm:pb-20">
      <motion.div
        initial={reduced ? { scale: 1 } : { scale: 1.06 }}
        animate={{ scale: 1 }}
        transition={{ duration: 12, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <Image
          src="/images/authentic/78b1fcf7-fa85-4b28-b702-508ee140cd17.jpg"
          alt="Punjab Bhangra Crew Bhangra dancers and Punjabi Dhol players performing in traditional attire across the UK"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-75"
        />
      </motion.div>

      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#0E0D0C] via-[#0E0D0C]/60 to-[#0E0D0C]/35" />
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#0E0D0C]/85 via-[#0E0D0C]/40 to-transparent" />

      <div className="relative z-20 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl">
          <motion.p
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="eyebrow text-[#C8A45D]"
          >
            Punjab Bhangra Crew &bull; Est. 2013 in Derby &bull; Nationwide UK
          </motion.p>

          <motion.h1
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="display-hero mt-4 text-[#F6F1E7]"
          >
            {headline}
          </motion.h1>

          <motion.p
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-2xl text-sm leading-relaxed text-[#F6F1E7]/85 sm:text-lg"
          >
            {subheadline}
          </motion.p>

          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.48 }}
            className="mt-7 flex flex-wrap items-center gap-3 sm:mt-9 sm:gap-4"
          >
            <MagneticButton>
              <Link
                href="/book"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#C8A45D] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#0E0D0C] transition-all hover:bg-[#dcc084] sm:px-7"
              >
                Enquire Now
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </MagneticButton>

            <Link
              href="#services"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#F6F1E7] backdrop-blur-xl transition-all hover:border-[#C8A45D] hover:text-[#C8A45D] sm:px-7"
            >
              Explore Our Services
            </Link>

            <a
              href="#reviews"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#C8A45D]/40 bg-[#141210]/75 px-4 py-2 text-xs font-medium text-[#F6F1E7] backdrop-blur-md transition-colors hover:border-[#C8A45D]"
            >
              <span className="flex items-center gap-0.5 text-[#C8A45D]">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" />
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
          className="mt-9 grid max-w-4xl grid-cols-2 gap-3 sm:mt-11 sm:grid-cols-4 sm:gap-4"
        >
          {heroStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/12 bg-[#141210]/75 px-4 py-3.5 backdrop-blur-md"
            >
              <dt className="text-[11px] uppercase tracking-[0.14em] text-[#F6F1E7]/65">
                {stat.label}
              </dt>
              <dd className="mt-1 font-editorial text-2xl font-semibold text-[#C8A45D] sm:text-3xl">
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
