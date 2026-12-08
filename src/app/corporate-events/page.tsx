import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import {
  Building2,
  FileCheck2,
  GraduationCap,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { CorporateEnquiryForm } from "@/components/CorporateEnquiryForm";
import { Reveal } from "@/components/MotionPrimitives";
import { readStore } from "@/lib/store";

export const metadata: Metadata = {
  title: "Corporate Entertainment & Bhangra Workshops UK",
  description:
    "Bring energy, culture and connection to your corporate events. B2B Punjabi entertainment, Diwali galas, DEI workshops, and agency partnerships across the UK.",
  alternates: { canonical: "/corporate-events" },
};

export const dynamic = "force-dynamic";

export default async function CorporateEventsPage() {
  const store = await readStore();

  const corporateUseCases = [
    {
      title: "Corporate Celebrations & Annual Parties",
      desc: "High-impact dhol openings, choreographed Bhangra showcases, and live vocalists for end-of-year balls and milestone dinners.",
    },
    {
      title: "Team-Building Bhangra Workshops",
      desc: "Interactive 45–90 minute sessions designed to energise away days, break silos, and build genuine team camaraderie.",
    },
    {
      title: "Cultural Diversity & Diwali Events",
      desc: "Authentic, respectful cultural programming for Diwali, Vaisakhi, and South Asian Heritage Month employee networks.",
    },
    {
      title: "Product Launches & Brand Activations",
      desc: "Synchronised performers and percussionists briefed to your brand palette, staging, and press-moment cues.",
    },
    {
      title: "Conferences & Award Ceremonies",
      desc: "Memorable walk-on fanfare, post-lunch conference energisers, and gala dinner headline acts.",
    },
    {
      title: "University & Educational Workshops",
      desc: "DBS-checked facilitators delivering curriculum-aligned workshops for schools, colleges, and university societies.",
    },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[72svh] items-end overflow-hidden bg-[#0B0B0D] pt-28 pb-16">
        <Image
          src="/images/corporate-gala.jpg"
          alt="Black-tie UK corporate gala featuring Punjabi dhol and Bhangra performers"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-70"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-[#0B0B0D]/60 to-[#0B0B0D]/40" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
          <p className="eyebrow text-[#D4AF37]">
            Corporate, Agencies &amp; Education • UK
          </p>
          <h1 className="display-hero mt-4 max-w-4xl text-[#F8F5EE]">
            Bring Energy, Culture and Connection to Your Corporate Events.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#F8F5EE]/85 sm:text-lg">
            Bespoke Punjabi live performances, team-building Bhangra workshops,
            and cultural entertainment delivered with British corporate
            reliability across London, Birmingham, Manchester, and nationwide.
          </p>
        </div>
      </section>

      {/* Corporate Capabilities (Ivory) */}
      <section className="bg-[#F8F5EE] py-20 text-[#0B0B0D] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <Reveal>
            <p className="eyebrow text-[#681D2C]">B2B &amp; Institutional</p>
            <h2 className="display-section mt-3 max-w-3xl text-[#0B0B0D]">
              Tailored Programmes for Organisations &amp; Event Agencies
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {corporateUseCases.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.05}>
                <div className="h-full rounded-2xl border border-[#0B0B0D]/12 bg-white p-7 ivory-shadow">
                  <Sparkles className="h-5 w-5 text-[#681D2C]" />
                  <h3 className="mt-4 font-editorial text-2xl text-[#0B0B0D]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#0B0B0D]/75">
                    {item.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Governance, Insurance & Safeguarding */}
          <div className="mt-16 rounded-2xl border border-[#681D2C]/20 bg-white p-8 ivory-shadow">
            <p className="eyebrow text-[#681D2C]">
              Governance, Insurance &amp; Venue Readiness
            </p>
            <h3 className="mt-3 font-editorial text-3xl text-[#0B0B0D]">
              Professional Standards Built for Corporate Procurement
            </h3>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#0B0B0D]/75">
              {store.settings.insuranceNote} We never fabricate client logos or
              third-party accreditations — compliance documentation is supplied
              directly with your formal booking pack.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: ShieldCheck,
                  title: "Public Liability",
                  text: "Coverage documentation provided for hotel, corporate, and festival venues.",
                },
                {
                  icon: FileCheck2,
                  title: "RAMS & PAT",
                  text: "Venue-specific Risk Assessments, Method Statements, and PAT certificates.",
                },
                {
                  icon: GraduationCap,
                  title: "Safeguarding & DBS",
                  text: "Enhanced DBS-checked facilitators for school and youth engagements.",
                },
                {
                  icon: Building2,
                  title: "Agency Invoicing",
                  text: "Clear GBP invoicing, PO support, and dedicated account coordination.",
                },
              ].map((std) => {
                const Icon = std.icon;
                return (
                  <div
                    key={std.title}
                    className="rounded-xl bg-[#F8F5EE] p-5"
                  >
                    <Icon className="h-5 w-5 text-[#681D2C]" />
                    <p className="mt-3 font-editorial text-xl text-[#0B0B0D]">
                      {std.title}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#0B0B0D]/70">
                      {std.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Corporate Enquiry Form (Luxury Black) */}
      <section
        id="corporate-enquiry"
        className="bg-[#0B0B0D] py-20 text-[#F8F5EE] sm:py-24"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-5">
            <p className="eyebrow text-[#D4AF37]">Corporate Bookings Desk</p>
            <h2 className="display-section mt-3 text-[#F8F5EE]">
              Request a B2B Proposal or Agency Partnership
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#F8F5EE]/75">
              Share your event date, expected attendance, and objectives. Our
              corporate coordinator will respond within one working day with
              availability, GBP pricing, and technical/RAMS details.
            </p>
            <div className="mt-8 space-y-4 rounded-2xl border border-white/10 bg-[#141418] p-6 text-sm text-[#F8F5EE]/80">
              <div className="flex items-center gap-3">
                <Users className="h-4 w-4 text-[#D4AF37]" />
                <span>Scalable from 15-person executive teams to 1,000+ galas</span>
              </div>
              <p className="text-xs text-[#F8F5EE]/60">
                Direct Corporate Email: {store.settings.corporateEmail}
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
