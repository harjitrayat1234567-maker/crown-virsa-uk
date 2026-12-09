import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Calendar, CheckCircle2, Phone, Users } from "lucide-react";
import { CorporateEnquiryForm } from "@/components/CorporateEnquiryForm";
import { FAQAccordion } from "@/components/FAQAccordion";
import { readStore } from "@/lib/store";
import { buildBreadcrumbSchema, SITE_URL } from "@/lib/schema";

export const metadata: Metadata = {
  title:
    "Corporate Bhangra Workshops, Team Building & Diwali Entertainment UK",
  description:
    "Book interactive corporate Bhangra workshops, workplace Diwali & Vaisakhi entertainment, South Asian Heritage Month showcases, conference energisers, and DEI team-building across the UK (Est. 2011, 5.0★ rated).",
  keywords: [
    "Corporate Bhangra Workshops UK",
    "Diwali Corporate Entertainment UK",
    "Vaisakhi Workplace Celebration UK",
    "South Asian Heritage Month Workshop UK",
    "Cultural Team Building UK",
    "Conference Energiser Bhangra",
    "Bhangra Dancers for Corporate Events",
  ],
  alternates: { canonical: "/corporate-events" },
};

export const dynamic = "force-dynamic";

const CORPORATE_STATS = [
  { label: "Established UK Crew", value: "Since 2011" },
  { label: "Workshop Duration", value: "30–90 Mins" },
  { label: "Live Show Option", value: "10–15 Mins" },
  { label: "Experience Needed", value: "0 Dance Exp" },
  { label: "Guide Price", value: "From £250" },
];

const CELEBRATION_FORMATS = [
  {
    number: "01",
    title: "Live Bhangra Show + Interactive Staff Workshop",
    duration: "45–75 mins total (10–15 min show + 30–45 min workshop)",
    summary:
      "Our most requested B2B format. Costumed Bhangra dancers and a live Punjabi Dhol player open with an electrifying 10–15 minute stage showcase before guiding your colleagues step by step into a joyful full-room routine.",
    highlights: [
      "Immediate visual spectacle in traditional Punjabi wardis",
      "Smooth transition from watching to whole-team participation",
      "Ideal for Diwali town halls, annual galas, and company offsites",
    ],
  },
  {
    number: "02",
    title: "Team-Building Bhangra Workshop",
    duration: "45–90 mins (flexible to your agenda)",
    summary:
      "Designed for HR teams, away days, and leadership offsites. We introduce the harvest roots of Punjabi Bhangra, break down approachable folk rhythms, and unite colleagues across departments in a shared group finale.",
    highlights: [
      "Zero prior dance experience or sportswear required",
      "Inclusive pacing for all ages, fitness levels, and office attire",
      "Optional live acoustic Dhol player for maximum energy",
    ],
  },
  {
    number: "03",
    title: "Workplace Diwali, Vaisakhi & DEI Cultural Showcases",
    duration: "30–90 mins or multi-slot office atrium activations",
    summary:
      "Created in partnership with Employee Resource Groups (ERGs) and Diversity, Equity & Inclusion leads to mark Diwali, Vaisakhi, and South Asian Heritage Month with authentic Punjabi cultural storytelling, live Dhol, and movement.",
    highlights: [
      "Respectful cultural context on Punjabi heritage and instruments",
      "Works in headquarters atriums, cafeterias, and town-hall spaces",
      "Can be paired with live Punjabi/Sufi vocals or roving Dhol",
    ],
  },
  {
    number: "04",
    title: "Conference Icebreaker & Post-Lunch Keynote Energiser",
    duration: "15–30 mins high-impact reset",
    summary:
      "Lift the energy of 50 to 500+ conference delegates between plenary keynotes. Facilitators lead rhythmic shoulder, clap, and standing Bhangra sequences right from auditorium aisles or breakout floors.",
    highlights: [
      "Works standing by conference seats — no floor clearing needed",
      "Instant post-lunch focus and morale boost",
      "Plug-and-play lapel/handheld mic and PA handover",
    ],
  },
  {
    number: "05",
    title: "Schools, Colleges & University Enrichment Days",
    duration: "Half-day or full-day sequential timetable blocks",
    summary:
      "Age-adapted cultural dance and live Dhol demonstrations for primary and secondary schools, college enrichment weeks, university societies, and Freshers showcases across the UK.",
    highlights: [
      "Clear step-by-step teaching praised across 42 Google Reviews",
      "Sequential 30–45 minute sessions aligned with school bell times",
      "Engaging introduction to Punjabi rhythm, folk steps, and teamwork",
    ],
  },
];

const HR_CALENDAR_OCCASIONS = [
  {
    window: "October – November",
    title: "Diwali Workplace Celebrations",
    detail:
      "Roving Dhol welcomes, costumed Bhangra showcases, and interactive lunch-and-learn workshops for office Diwali festivals.",
  },
  {
    window: "April",
    title: "Vaisakhi & Punjabi Harvest Festival",
    detail:
      "Celebrate the birthplace festival of Bhangra with authentic folk storytelling, traditional wardis, and live Dhol drumming.",
  },
  {
    window: "18 July – 17 August",
    title: "South Asian Heritage Month",
    detail:
      "Educational and participatory cultural programming for UK corporate ERGs, councils, museums, and public institutions.",
  },
  {
    window: "Year-Round",
    title: "Team Away Days & Leadership Offsites",
    detail:
      "Break down silos faster than traditional icebreakers with shared physical rhythm at country hotels or city conference venues.",
  },
  {
    window: "May & October",
    title: "Wellbeing, Mental Health & Inclusion Weeks",
    detail:
      "Uplifting, zero-judgment movement sessions that boost endorphins, connection, and psychological safety at work.",
  },
  {
    window: "November – December & Q1 Kickoffs",
    title: "Annual Awards Galas & Sales Kickoffs",
    detail:
      "Thunderous synchronised Dhol openings and 4-to-8 dancer Bhangra stage finales for black-tie corporate dinners.",
  },
];

const CORPORATE_FAQS = [
  {
    question:
      "Do employees need previous dance experience or gym clothes for a corporate Bhangra workshop?",
    answer:
      "No. Zero prior dance experience is required, and every workshop is paced so colleagues can participate comfortably in normal office or smart-casual conference attire and everyday flat or smart shoes.",
  },
  {
    question: "How long does a corporate Bhangra workshop or show last?",
    answer:
      "Conference energisers typically run 15–30 minutes, standalone team-building workshops run 45–60 minutes (up to 90 minutes for away days), and a combined Live Bhangra Show + Interactive Workshop usually spans 45–75 minutes.",
  },
  {
    question:
      "How much space do we need in our office, atrium, or hotel conference room?",
    answer:
      "For a hands-on workshop, roughly arm's-length spacing per participant in a clear meeting room, office atrium, or hotel suite works well. For large auditorium conferences, we can deliver seated-and-standing aisle energisers without moving chairs.",
  },
  {
    question: "What AV or sound equipment is needed from our venue?",
    answer:
      "A standard PA speaker system with AUX/Bluetooth playback and a wireless headset or handheld microphone for our lead facilitator is ideal for 30+ attendees. For smaller office rooms, let us know during booking and we will coordinate audio options.",
  },
  {
    question:
      "Can live Dhol drumming be performed inside a shared commercial office building?",
    answer:
      "Yes. Because the Punjabi Dhol is acoustic, we schedule drumming bursts around building guidelines—such as lunchtime atrium slots, ground-floor town halls, or dedicated event suites—and adjust playing dynamics to suit indoor spaces.",
  },
  {
    question:
      "Are your corporate Bhangra workshops inclusive for different ages, fitness levels, and accessibility needs?",
    answer:
      "Yes. Steps are modular, low-impact options are demonstrated throughout, and colleagues who prefer upper-body or seated rhythm participation can join every beat alongside standing colleagues.",
  },
  {
    question: "How many participants can join a single corporate session?",
    answer:
      "We run intimate sessions for 10–25 team members right up to 250+ conference delegates by scaling our facilitator and live Dhol lineup so everyone has a clear line of sight.",
  },
  {
    question:
      "Which UK cities do you cover for corporate workshops and Diwali events?",
    answer:
      "Dispatched from our central Derby (DE24) headquarters, we cover London (City, Canary Wharf, West End), Birmingham, Manchester, Leeds, Nottingham, Leicester, Coventry, Milton Keynes, Reading, Slough, Bristol, Edinburgh, Glasgow, and all UK business parks.",
  },
  {
    question: "How much does a corporate Bhangra workshop cost in the UK?",
    answer:
      "Guide UK pricing starts from £250 for workplace Bhangra icebreakers, from £550 for extended team-building sessions, from £890 for our Corporate Workshop + Live Dhol Immersion, and from £1,450+ for a multi-dancer Live Bhangra Show + Workshop. Fixed GBP quotes are issued directly based on location, date, and cast size.",
  },
  {
    question:
      "How early should HR teams book for Diwali, Vaisakhi, or South Asian Heritage Month?",
    answer:
      "Peak October–November Diwali dates, April Vaisakhi weeks, and July–August South Asian Heritage Month slots book rapidly across the UK. We recommend enquiring 4–10 weeks ahead, though we always check availability for last-minute corporate briefs.",
  },
];

export default async function CorporateEventsPage() {
  const store = await readStore();
  const telHref = `tel:${store.settings.phone.replace(/[^+\d]/g, "")}`;

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Corporate Events & Bhangra Workshops", path: "/corporate-events" },
  ]);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/corporate-events#service`,
    name: "Corporate Bhangra Workshops & Cultural Event Entertainment UK",
    description:
      "Interactive corporate Bhangra team-building workshops, workplace Diwali & Vaisakhi celebrations, South Asian Heritage Month programming, and conference energisers across the UK.",
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: { "@type": "Country", name: "United Kingdom" },
    offers: [
      {
        "@type": "Offer",
        name: "Workplace Bhangra Icebreaker Workshop",
        priceCurrency: "GBP",
        price: "250",
      },
      {
        "@type": "Offer",
        name: "Corporate Workshop & Live Dhol Immersion",
        priceCurrency: "GBP",
        price: "890",
      },
      {
        "@type": "Offer",
        name: "Live Bhangra Show + Interactive Corporate Workshop",
        priceCurrency: "GBP",
        price: "1450",
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: CORPORATE_FAQS.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* 1. Corporate Hero + Quotable Micro-Stats (#0E0D0C) */}
      <section className="bg-[#0E0D0C] pt-28 pb-16 text-[#F6F1E7] sm:pt-32 sm:pb-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-10">
          <div className="lg:col-span-7">
            <p className="eyebrow text-[#C8A45D]">
              UK Corporate, HR, DEI &amp; Education &bull; Est. 2011
            </p>
            <h1 className="display-hero mt-3 text-[#F6F1E7]">
              Corporate Bhangra Workshops, Team Building &amp; Cultural
              Entertainment UK
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#F6F1E7]/80 sm:text-lg">
              Led by Harjit Singh from our central Midlands base in Derby and
              touring nationwide to London, Birmingham, Manchester, Leeds, and
              50+ UK cities, Punjab Bhangra Crew delivers inclusive Bhangra
              workshops, live Dhol openings, and costumed stage showcases for
              workplaces, conferences, and universities.
            </p>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <a
                href="#corporate-enquiry"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#C8A45D] px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#0E0D0C] hover:bg-[#dcc084]"
              >
                Request a Corporate Quote
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={telHref}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#C8A45D]/50 bg-[#171513] px-6 py-3 text-xs font-semibold text-[#F6F1E7] hover:border-[#C8A45D]"
              >
                <Phone className="h-3.5 w-3.5 text-[#C8A45D]" />
                {store.settings.phone}
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[3/2] overflow-hidden rounded-2xl border border-[#C8A45D]/30 bg-[#171513] editorial-shadow">
              <Image
                src="/images/authentic/45bd24dc-d495-4eb3-ad46-1268090484a8.jpg"
                alt="Punjab Bhangra Crew performing under stage lighting for a UK celebration"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* 5-Stat Quotable B2B Fact Strip */}
        <div className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-10">
          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-5 sm:gap-4">
            {CORPORATE_STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/10 bg-[#171513] px-4 py-4"
              >
                <dt className="text-[10px] uppercase tracking-[0.14em] text-[#F6F1E7]/60">
                  {stat.label}
                </dt>
                <dd className="mt-1 font-editorial text-2xl font-semibold text-[#C8A45D] sm:text-3xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 2. Five Ways to Celebrate (Celebration Formats) (#171513) */}
      <section className="border-y border-white/10 bg-[#171513] py-16 text-[#F6F1E7] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <p className="eyebrow text-[#C8A45D]">Five Tailored B2B Formats</p>
          <h2 className="display-section mt-2 max-w-3xl text-[#F6F1E7]">
            Choose How Your Team Experiences Bhangra &amp; Live Dhol
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#F6F1E7]/75 sm:text-base">
            Every booking is adapted to your floorplan, agenda length, and
            internal communications goals — from 15-minute conference resets to
            flagship show-and-workshop takeovers.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {CELEBRATION_FORMATS.map((fmt) => (
              <div
                key={fmt.number}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0E0D0C] p-7"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-editorial text-2xl text-[#C8A45D]">
                      {fmt.number}
                    </span>
                    <span className="rounded-full border border-[#C8A45D]/35 bg-[#171513] px-3 py-1 text-[11px] font-medium text-[#C8A45D]">
                      {fmt.duration}
                    </span>
                  </div>
                  <h3 className="mt-3 font-editorial text-2xl text-[#F6F1E7] sm:text-3xl">
                    {fmt.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#F6F1E7]/75">
                    {fmt.summary}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs text-[#F6F1E7]/85 sm:text-sm">
                    {fmt.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A45D]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Six HR & Cultural Calendar Occasions + Sizing Table (#0E0D0C) */}
      <section className="bg-[#0E0D0C] py-16 text-[#F6F1E7] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <p className="eyebrow text-[#C8A45D]">UK Workplace Cultural Calendar</p>
          <h2 className="display-section mt-2 max-w-3xl text-[#F6F1E7]">
            Built for Key HR, ERG &amp; DEI Moments
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {HR_CALENDAR_OCCASIONS.map((occ) => (
              <div
                key={occ.title}
                className="rounded-2xl border border-white/10 bg-[#171513] p-6"
              >
                <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C8A45D]">
                  <Calendar className="h-3.5 w-3.5" />
                  {occ.window}
                </p>
                <h3 className="mt-2.5 font-editorial text-2xl text-[#F6F1E7]">
                  {occ.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#F6F1E7]/75">
                  {occ.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Corporate Group Sizing & Guide Pricing Table */}
          <div className="mt-16">
            <p className="eyebrow text-[#C8A45D]">HR Planning &amp; Budgeting</p>
            <h2 className="display-section mt-2 text-[#F6F1E7]">
              Corporate Cast Sizing &amp; Guide UK Pricing
            </h2>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-white/12 bg-[#171513]">
              <table className="w-full min-w-[700px] border-collapse text-left text-sm">
                <caption className="sr-only">
                  Corporate Bhangra Workshop and Show Pricing Guide in GBP
                </caption>
                <thead>
                  <tr className="border-b border-white/12 bg-[#0E0D0C]/70 text-xs uppercase tracking-[0.14em] text-[#C8A45D]">
                    <th className="px-5 py-4 font-semibold">
                      Team / Delegate Size
                    </th>
                    <th className="px-5 py-4 font-semibold">
                      Recommended Lineup
                    </th>
                    <th className="px-5 py-4 font-semibold">
                      Space &amp; AV Needed
                    </th>
                    <th className="px-5 py-4 font-semibold">
                      Guide UK Price (GBP)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  <tr>
                    <td className="px-5 py-4 font-medium text-[#F6F1E7]">
                      10–35 Staff (Team Away Day or Office Icebreaker)
                    </td>
                    <td className="px-5 py-4 text-[#F6F1E7]/85">
                      Lead Facilitator + Assistant
                    </td>
                    <td className="px-5 py-4 text-[#F6F1E7]/75">
                      Boardroom / Meeting Suite + Speaker Playback
                    </td>
                    <td className="px-5 py-4 font-semibold text-[#C8A45D]">
                      From £250
                    </td>
                  </tr>
                  <tr>
                    <td className="px-5 py-4 font-medium text-[#F6F1E7]">
                      35–100 Colleagues (Diwali, Vaisakhi or SAHM Town Hall)
                    </td>
                    <td className="px-5 py-4 text-[#F6F1E7]/85">
                      Workshop Facilitators + Live Punjabi Dhol Player
                    </td>
                    <td className="px-5 py-4 text-[#F6F1E7]/75">
                      Office Atrium / Hall + PA &amp; Wireless Mic
                    </td>
                    <td className="px-5 py-4 font-semibold text-[#C8A45D]">
                      From £890
                    </td>
                  </tr>
                  <tr>
                    <td className="px-5 py-4 font-medium text-[#F6F1E7]">
                      80–300+ Delegates (Conference Show + Workshop or Gala)
                    </td>
                    <td className="px-5 py-4 text-[#F6F1E7]/85">
                      4–6 Bhangra Dancers + 1–2 Live Dhol Players
                    </td>
                    <td className="px-5 py-4 text-[#F6F1E7]/75">
                      Stage / Dancefloor + Venue PA &amp; Handheld/Headset Mic
                    </td>
                    <td className="px-5 py-4 font-semibold text-[#C8A45D]">
                      From £1,450
                    </td>
                  </tr>
                  <tr>
                    <td className="px-5 py-4 font-medium text-[#F6F1E7]">
                      Schools, Colleges &amp; Universities (Multi-Session Day)
                    </td>
                    <td className="px-5 py-4 text-[#F6F1E7]/85">
                      Cultural Dance Educator (+ Optional Dhol Add-On)
                    </td>
                    <td className="px-5 py-4 text-[#F6F1E7]/75">
                      Sports Hall / Drama Studio + Sound System
                    </td>
                    <td className="px-5 py-4 font-semibold text-[#C8A45D]">
                      From £450
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-8 rounded-2xl border border-[#C8A45D]/35 bg-[#171513] p-6">
              <p className="eyebrow text-[#C8A45D]">
                Event Logistics &amp; Honest Credentials
              </p>
              <p className="mt-2 max-w-4xl text-sm leading-relaxed text-[#F6F1E7]/75">
                {store.settings.insuranceNote} Rated 5.0 ★ across 42 verified
                Google Reviews — we never display unverified corporate logos or
                fabricated client rosters.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 10 HR-Focused Corporate FAQs (#171513) */}
      <section className="border-y border-white/10 bg-[#171513] py-16 text-[#F6F1E7] sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10">
          <p className="eyebrow text-[#C8A45D]">HR &amp; Organiser FAQs</p>
          <h2 className="display-section mt-2 mb-8 text-[#F6F1E7]">
            Corporate Bhangra Workshop Questions Answered
          </h2>
          <FAQAccordion items={CORPORATE_FAQS} theme="dark" />
        </div>
      </section>

      {/* 5. Corporate Enquiry Form (#0E0D0C) */}
      <section
        id="corporate-enquiry"
        className="bg-[#0E0D0C] py-16 text-[#F6F1E7] sm:py-24"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-5">
            <p className="eyebrow text-[#C8A45D]">Corporate Enquiries</p>
            <h2 className="display-section mt-2 text-[#F6F1E7]">
              Request a Corporate Quote
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#F6F1E7]/75">
              Share your event date, UK office or venue city, expected
              attendance, and preferred format. We respond promptly with
              confirmed availability and a clear GBP quotation.
            </p>
            <div className="mt-6 space-y-3 rounded-2xl border border-white/10 bg-[#171513] p-6 text-sm">
              <div className="flex items-center gap-2.5 text-[#F6F1E7]">
                <Users className="h-4 w-4 text-[#C8A45D]" />
                <span>Adaptable from 10-person teams to 300+ conferences</span>
              </div>
              <p className="text-xs text-[#F6F1E7]/75">
                Direct Email: {store.settings.email} &bull; Phone / WhatsApp:{" "}
                {store.settings.phone}
              </p>
              <p className="pt-1 text-xs">
                Prefer instant WhatsApp?{" "}
                <Link
                  href="/book?service=bhangra-workshops"
                  className="font-semibold text-[#C8A45D] underline"
                >
                  Use our 5-Step Quick Brief &rarr;
                </Link>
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
