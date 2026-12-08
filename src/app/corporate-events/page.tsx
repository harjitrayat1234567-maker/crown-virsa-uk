import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Users } from "lucide-react";
import { CorporateEnquiryForm } from "@/components/CorporateEnquiryForm";
import { readStore } from "@/lib/store";

export const metadata: Metadata = {
  title: "Corporate Entertainment & Bhangra Workshops UK",
  description:
    "Interactive corporate Bhangra workshops, employee engagement, cultural awareness events, Diwali celebrations, and live performances across the UK.",
  alternates: { canonical: "/corporate-events" },
};

export const dynamic = "force-dynamic";

export default async function CorporateEventsPage() {
  const store = await readStore();

  const corporateUseCases = [
    {
      title: "Employee Engagement & Team Building",
      desc: "Interactive Bhangra workshops that invite colleagues of all abilities to share rhythm, movement, and laughter during away days and offsites.",
    },
    {
      title: "Cultural Awareness & Workplace Celebrations",
      desc: "Authentic programming for Diwali, Vaisakhi, and workplace cultural programmes, delivered with respect and cultural context.",
    },
    {
      title: "Corporate Galas & Award Ceremonies",
      desc: "Energetic dhol openings and choreographed Bhangra stage performances to lift the atmosphere at annual dinners and awards nights.",
    },
    {
      title: "Conferences & Interactive Energisers",
      desc: "Focused 30-to-60 minute group participation sessions to re-energise delegates between conference keynotes.",
    },
    {
      title: "Product Launches & Event Experiences",
      desc: "Coordinated performers and percussionists aligned with your event schedule and staging requirements.",
    },
    {
      title: "Schools, Colleges & Universities",
      desc: "Educational cultural demonstrations and interactive workshops for student societies, freshers weeks, and enrichment days.",
    },
  ];

  return (
    <>
      <section className="bg-[#0E0D0C] pt-28 pb-16 text-[#F6F1E7] sm:pt-32 sm:pb-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-10">
          <div className="lg:col-span-6">
            <p className="eyebrow">Corporate, Agencies &amp; Education</p>
            <h1 className="display-hero mt-3 text-[#F6F1E7]">
              Bring Energy, Culture and Connection to Your Corporate Events.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#F6F1E7]/75 sm:text-lg">
              Punjab Bhangra Crew partners with UK businesses, HR teams, event
              organisers, and educational institutions to deliver interactive
              team-building workshops and live cultural performances.
            </p>
            <div className="mt-8">
              <a
                href="#corporate-enquiry"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#252525] px-7 py-3 text-xs font-semibold text-[#FAF7F0] hover:bg-[#722F37]"
              >
                Request a Corporate Quote
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[3/2] overflow-hidden rounded-2xl border border-[#C8A45D]/30 editorial-shadow">
              <Image
                src="/images/authentic/45bd24dc-d495-4eb3-ad46-1268090484a8.jpg"
                alt="Editorial visual of a UK corporate celebration with live Punjabi performers"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#171513] py-16 text-[#F6F1E7] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <p className="eyebrow">B2B &amp; Institutional Programmes</p>
          <h2 className="display-section mt-2 max-w-3xl text-[#F6F1E7]">
            Designed for Group Participation &amp; Workplace Culture
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {corporateUseCases.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-[#0E0D0C] p-7"
              >
                <span className="font-editorial text-2xl text-[#B39765]">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 font-editorial text-2xl text-[#F6F1E7]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#F6F1E7]/75">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-[#C8A45D]/35 bg-[#0E0D0C] p-7">
            <p className="eyebrow">Event Logistics &amp; Documentation</p>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#F6F1E7]/75">
              {store.settings.insuranceNote} We do not display unverified client
              logos or fabricated corporate contracts.
            </p>
          </div>
        </div>
      </section>

      <section
        id="corporate-enquiry"
        className="bg-[#171513] py-16 text-[#F6F1E7] sm:py-24"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-5">
            <p className="eyebrow">Corporate Enquiries</p>
            <h2 className="display-section mt-2 text-[#F6F1E7]">
              Request a Corporate Quote
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#F6F1E7]/75">
              Share your event date, expected attendance, and objectives. We
              will review availability and respond with a tailored proposal.
            </p>
            <div className="mt-6 space-y-3 rounded-2xl border border-white/10 bg-[#0E0D0C] p-6 text-sm">
              <div className="flex items-center gap-2.5 text-[#F6F1E7]">
                <Users className="h-4 w-4 text-[#C8A45D]" />
                <span>Adaptable for small teams and large conferences</span>
              </div>
              <p className="text-xs text-[#F6F1E7]/75">
                Direct Email: {store.settings.email} &bull; Phone:{" "}
                {store.settings.phone}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <CorporateEnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
