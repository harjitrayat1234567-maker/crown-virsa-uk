import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck, Users } from "lucide-react";
import { readStore } from "@/lib/store";

export const metadata: Metadata = {
  title: "About Us | British-Punjabi Entertainment Collective",
  description:
    "Meet Crown & Virsa — a British luxury Punjabi entertainment agency delivering dhol players, Bhangra performers, vocalists, and corporate workshops across the UK.",
  alternates: { canonical: "/about" },
};

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const store = await readStore();
  const { settings } = store;

  const rosterSlots = [
    {
      role: "Lead Dhol Director",
      name: "[Performer Profile 1 — Editable]",
      bio: "Specialist in grand reception entrances, acoustic venue balancing, and synchronised multi-drummer formations across London and the Midlands.",
    },
    {
      role: "Principal Bhangra Choreographer",
      name: "[Performer Profile 2 — Editable]",
      bio: "Leads stage-crafted Bhangra showcases, private wedding Sangeet tuition, and interactive corporate team-building workshops.",
    },
    {
      role: "Musical & Vocal Director",
      name: "[Performer Profile 3 — Editable]",
      bio: "Curates live Punjabi, Sufi, and contemporary vocal sets, working with acoustic percussionists and full live wedding bands.",
    },
  ];

  return (
    <>
      <section className="bg-[#0B0B0D] pt-32 pb-20 text-[#F8F5EE]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-6">
            <p className="eyebrow text-[#D4AF37]">Our Collective</p>
            <h1 className="display-hero mt-4 text-[#F8F5EE]">
              {settings.brandIntroTitle}
            </h1>
            <p className="mt-6 text-base leading-relaxed text-[#F8F5EE]/80">
              {settings.brandIntroBody}
            </p>
            <div className="mt-8 rounded-2xl border border-[#D4AF37]/25 bg-[#141418] p-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF37]">
                <ShieldCheck className="h-4 w-4" />
                Business &amp; Insurance Transparency
              </div>
              <p className="mt-3 text-sm text-[#F8F5EE]/75">
                {settings.companyRegistrationNote}
              </p>
              <p className="mt-2 text-sm text-[#F8F5EE]/75">
                {settings.insuranceNote}
              </p>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="relative aspect-[3/2] overflow-hidden rounded-2xl border border-[#D4AF37]/30">
              <Image
                src="/images/service-performances.jpg"
                alt="Crown & Virsa Bhangra ensemble performing in royal maroon and gold attire"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F8F5EE] py-20 text-[#0B0B0D]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <p className="eyebrow text-[#681D2C]">Leadership &amp; Performers</p>
          <h2 className="display-section mt-3 text-[#0B0B0D]">
            Dedicated Artists &amp; Directors
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#0B0B0D]/65">
            Profile names below are marked as editable placeholders until
            populated with your verified artist biographies.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {rosterSlots.map((p) => (
              <div
                key={p.role}
                className="rounded-2xl border border-[#0B0B0D]/12 bg-white p-7 ivory-shadow"
              >
                <Users className="h-5 w-5 text-[#681D2C]" />
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#681D2C]">
                  {p.role}
                </p>
                <h3 className="mt-1 font-editorial text-2xl text-[#0B0B0D]">
                  {p.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#0B0B0D]/75">
                  {p.bio}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <Link
              href="/book"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#0B0B0D] px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#F8F5EE] hover:bg-[#681D2C]"
            >
              Discuss Your Event
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
