"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { MagneticButton } from "./MotionPrimitives";

interface HeroSectionProps {
  headline: string;
  subheadline: string;
}

export function HeroSection({ headline, subheadline }: HeroSectionProps) {
  const reduced = useReducedMotion();

  return (
    <section className="relative flex min-h-[92svh] sm:min-h-[100svh] items-end overflow-hidden bg-[#0E0D0C] pt-28 pb-14 sm:pb-24">
      <motion.div
        initial={reduced ? { scale: 1 } : { scale: 1.06 }}
        animate={{ scale: 1 }}
        transition={{ duration: 12, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <Image
          src="/images/hero-luxury-dhol.jpg"
          alt="British-Punjabi dhol percussionists performing in black and gold sherwanis inside a grand London luxury ballroom"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-80"
        />
      </motion.div>

      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#0E0D0C] via-[#0E0D0C]/50 to-[#0E0D0C]/35" />
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#0E0D0C]/85 via-[#0E0D0C]/30 to-transparent" />

      <div className="relative z-20 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl">
          <motion.p
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="eyebrow text-[#C8A45D]"
          >
            London &bull; Midlands &bull; Nationwide UK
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
                Book Your Event
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </MagneticButton>

            <Link
              href="#services"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#F6F1E7] backdrop-blur-xl transition-all hover:border-[#C8A45D] hover:text-[#C8A45D] sm:px-7"
            >
              Explore Services
            </Link>
          </motion.div>
        </div>

        <motion.a
          href="#brand-intro"
          initial={reduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          aria-label="Scroll to brand introduction"
          className="mt-14 hidden items-center gap-3 text-xs uppercase tracking-[0.22em] text-[#F6F1E7]/65 transition-colors hover:text-[#C8A45D] sm:inline-flex"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C8A45D]/40 bg-white/5 backdrop-blur-md">
            <ArrowDown className="h-3.5 w-3.5 text-[#C8A45D]" />
          </span>
          Discover the Collective
        </motion.a>
      </div>
    </section>
  );
}
