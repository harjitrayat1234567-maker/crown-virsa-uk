"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface HeroSectionProps {
  headline: string;
  subheadline: string;
}

export function HeroSection({ headline, subheadline }: HeroSectionProps) {
  const reduced = useReducedMotion();

  return (
    <section className="bg-[#FAF7F0] pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-10">
        {/* Editorial Left Copy */}
        <div className="lg:col-span-6">
          <motion.p
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="eyebrow"
          >
            Punjab Bhangra Crew &bull; United Kingdom
          </motion.p>

          <motion.h1
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="display-hero mt-4 text-[#252525]"
          >
            {headline}
          </motion.h1>

          <motion.p
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-xl text-base leading-relaxed text-[#625D55] sm:text-lg"
          >
            {subheadline}
          </motion.p>

          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <Link
              href="/book"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#252525] px-7 py-3 text-sm font-semibold text-[#FAF7F0] transition-colors hover:bg-[#722F37]"
            >
              Enquire Now
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            <Link
              href="#services"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#B39765] bg-[#F5F0E7] px-7 py-3 text-sm font-semibold text-[#252525] transition-colors hover:border-[#722F37] hover:text-[#722F37]"
            >
              Explore Our Services
            </Link>
          </motion.div>
        </div>

        {/* Authentic Performance Photography Right */}
        <motion.div
          initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#B39765]/30 bg-[#EDE5D8] editorial-shadow sm:aspect-[16/11] lg:aspect-[5/4]">
            <Image
              src="/images/authentic/78b1fcf7-fa85-4b28-b702-508ee140cd17.jpg"
              alt="Punjab Bhangra Crew performing in traditional Punjabi costumes in the United Kingdom"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
