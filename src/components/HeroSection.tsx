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
    <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-[#0B0B0D] pt-24 pb-16 sm:pb-24">
      {/* Background Cinematic Photography with Subtle Movement */}
      <motion.div
        initial={reduced ? { scale: 1 } : { scale: 1.07 }}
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

      {/* Editorial Gradient Scrims */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#0B0B0D] via-[#0B0B0D]/55 to-[#0B0B0D]/40" />
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#0B0B0D]/85 via-[#0B0B0D]/35 to-transparent" />

      {/* Content */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl">
          <motion.p
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="eyebrow text-[#D4AF37]"
          >
            London • Birmingham • Manchester • Nationwide UK
          </motion.p>

          <motion.h1
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="display-hero mt-5 text-[#F8F5EE]"
          >
            {headline}
          </motion.h1>

          <motion.p
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-[#F8F5EE]/85 sm:text-lg"
          >
            {subheadline}
          </motion.p>

          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.48 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton>
              <Link
                href="/book"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#D4AF37] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#0B0B0D] transition-all hover:bg-[#e5c458]"
              >
                Book Your Event
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </MagneticButton>

            <Link
              href="#services"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#F8F5EE]/35 bg-white/5 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F8F5EE] backdrop-blur-md transition-all hover:border-[#D4AF37] hover:text-[#D4AF37]"
            >
              Explore Our Services
            </Link>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.a
          href="#brand-intro"
          initial={reduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          aria-label="Scroll to brand introduction"
          className="mt-14 hidden items-center gap-3 text-xs uppercase tracking-[0.22em] text-[#F8F5EE]/65 transition-colors hover:text-[#D4AF37] sm:inline-flex"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D4AF37]/40">
            <ArrowDown className="h-3.5 w-3.5 text-[#D4AF37]" />
          </span>
          Discover the Agency
        </motion.a>
      </div>
    </section>
  );
}
