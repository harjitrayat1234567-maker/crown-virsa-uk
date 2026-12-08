import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Phone } from "lucide-react";
import { FAQAccordion } from "@/components/FAQAccordion";
import { readStore } from "@/lib/store";
import { buildBreadcrumbSchema, SITE_URL } from "@/lib/schema";

export const metadata: Metadata = {
  title:
    "Asian, Punjabi & Sikh Wedding Entertainment UK | Dhol, Bhangra & Band Baja",
  description:
    "Book 5.0★ rated UK Asian & Punjabi wedding entertainment (Est. 2013 in Derby): Sikh Anand Karaj Baraat & Milni Dhol players, Band Baja, Jaggo & Boliyan nights, Sangeet choreography, live Punjabi singers, and Bhangra dancers.",
  keywords: [
    "Asian Wedding Entertainment UK",
    "Punjabi Wedding Entertainment UK",
    "Sikh Wedding Dhol Players UK",
    "Jaggo and Boliyan Performers UK",
    "Baraat Band Baja UK",
    "Hindu Wedding Dhol Players UK",
    "Wedding Bhangra Dancers UK",
  ],
  alternates: { canonical: "/weddings" },
};

export const dynamic = "force-dynamic";

const WEDDING_STATS = [
  { label: "Trusted UK Crew", value: "Since 2013" },
  { label: "Google Rating", value: "5.0 ★ (42)" },
  { label: "Ensemble Flexibility", value: "1–12+ Cast" },
  { label: "Sound-Limiter Safe", value: "100% Acoustic" },
];

const WEDDING_TRADITIONS = [
  {
    tradition: "Sikh Weddings — Baraat, Milni & Gurdwara Arrivals",
    body: "Honouring every cue of a Sikh wedding day: triumphant morning Baraat arrivals with Dhol players or ceremonial Band Baja, traditional Milni family introductions outside the Gurdwara or country estate, and unforgettable afternoon or evening reception entrances.",
    cues: [
      "Groom Baraat arrival & Milni garland fanfare",
      "Respectful coordination around Anand Karaj timings",
      "Couple grand reception entrance & Bhangra showcase",
    ],
  },
  {
    tradition: "Punjabi Pre-Wedding — Jaggo, Boliyan, Mehndi & Sangeet",
    body: "Praised directly in our Google Reviews for wedding Jaggo and Boliyan nights, we bring authentic folk rhythm, live Punjabi singing, Dhol accompaniment, and custom family Sangeet dance tuition that gets parents, cousins, and friends celebrating together.",
    cues: [
      "High-energy Jaggo pot entrance & traditional Boliyan",
      "Soulful acoustic folk/Sufi vocals for Mehndi nights",
      "Private couple & family Sangeet choreography sessions",
    ],
  },
  {
    tradition: "Hindu & Gujarati Weddings — Jaan, Mandap Welcome & Reception",
    body: "Mobile acoustic Band Baja brass and synchronised Dhol drummers to lead the groom's Jaan procession along manor driveways or city hotel forecourts, followed by evening reception sets seamlessly locked in with your wedding DJ.",
    cues: [
      "100% mobile cable-free Jaan / Baraat procession",
      "Coordination with horse, carriage, or supercar suppliers",
      "Bollywood, Garba-friendly & Bhangra evening DJ-Dhol fusion",
    ],
  },
  {
    tradition: "Muslim & Multicultural Fusion Weddings — Nikah, Walima & Cross-Cultural Celebrations",
    body: "Tailored entrances and inclusive interactive dancefloor moments for Nikah, Walima, and mixed-heritage British weddings where half the room is experiencing live Punjabi Dhol and Bhangra for the very first time.",
    cues: [
      "Dramatic Walima or fusion couple entrance fanfare",
      "Interactive Bhangra crowd call-outs welcoming all guests",
      "Wardrobe colours matched to your wedding theme",
    ],
  },
];

const WEDDING_CHAPTERS = [
  {
    moment: "01 • Morning Baraat & Band Baja",
    detail:
      "Ceremonial brass horns and live Dhol drummers leading the groom's party along manor driveways, hotel courtyards, or Gurdwara forecourts into the Milni welcome.",
    serviceHref: "/services/band-baja",
    serviceLabel: "Explore Band Baja",
  },
  {
    moment: "02 • Jaggo, Boliyan & Sangeet Nights",
    detail:
      "Authentic pre-wedding Punjabi folk singing, live Dhol beats for Jaggo processions, and private choreography coaching for family surprise performances.",
    serviceHref: "/services/live-singing",
    serviceLabel: "Explore Live Singing",
  },
  {
    moment: "03 • Bride & Groom Grand Entrance",
    detail:
      "Precision-timed solo, duo, or quartet Dhol players paired with costumed Bhangra dancers framing your walk to the dancefloor and cake-cutting cues.",
    serviceHref: "/services/dhol-players",
    serviceLabel: "Explore Dhol Players",
  },
  {
    moment: "04 • Reception Showcases & DJ-Dhol Fusion",
    detail:
      "Disciplined 4-to-8+ dancer Bhangra stage formations followed by live Dhol x Wedding DJ sets spanning Punjabi anthems, Bollywood, UK garage, and R&B.",
    serviceHref: "/services/bhangra-performances",
    serviceLabel: "Explore Bhangra Troupe",
  },
];

const WEDDING_FAQS = [
  {
    question:
      "How many Dhol players or Bhangra dancers should we book for our UK wedding?",
    answer:
      "As a practical UK rule: 1 Dhol player suits intimate celebrations of 50–120 guests; 2 synchronised Dhol players create balanced stereo presence for 120–280 guests; and 4 Dhol players (or Band Baja + 4–6 Bhangra dancers) suit 280–500+ guest country manor Baraats and large banqueting suites.",
  },
  {
    question:
      "Can your Dhol players perform alongside our booked wedding DJ?",
    answer:
      "Yes. We liaise directly with your wedding DJ and toastmaster before your big day to align entrance tracks, BPM transitions, and live DJ-Dhol dancefloor sets across Bhangra, Bollywood, garage, house, and commercial hits.",
  },
  {
    question:
      "What happens if our UK hotel or country estate has a strict sound limiter?",
    answer:
      "We regularly perform at historic UK manor houses and city hotels with decibel sound limiters. Our drummers adjust positioning (such as foyer/courtyard entrances or away from ceiling limiter microphones) and moderate playing dynamics so the limiter is never tripped.",
  },
  {
    question:
      "What is the wet-weather backup plan for an outdoor British Baraat or Band Baja?",
    answer:
      "Because our Dhol players and Band Baja musicians are 100% mobile and require zero mains power or cables, we can pivot seamlessly on the morning to porte-cochères, covered hotel colonnades, marquees, or indoor reception foyers if rain arrives.",
  },
  {
    question:
      "Do you perform at traditional Punjabi Jaggo and Boliyan pre-wedding nights?",
    answer:
      "Yes! Pre-wedding Jaggo, Boliyan, Ladies Sangeet, and Mehndi evenings are a core part of what Punjab Bhangra Crew has delivered since 2013—combining traditional folk rhythm, live vocals, and infectious family interaction.",
  },
  {
    question:
      "Can performers match their traditional outfits to our wedding colour scheme?",
    answer:
      "Yes. Let us know your bridal, groom, or reception palette when enquiring and we coordinate traditional Punjabi wardis, turbans (pagri), or Band Baja ceremonial uniforms accordingly.",
  },
  {
    question:
      "Can we bundle morning Band Baja, evening Dhol entrance, and Bhangra dancers into one package?",
    answer:
      "Yes. Booking multiple wedding moments under one Punjab Bhangra Crew brief simplifies logistics, keeps wardrobe cohesive across your weekend, and reduces duplicate travel costs.",
  },
  {
    question: "How far do you travel for UK Asian weddings?",
    answer:
      "Based in Derby (DE24 9AE) at the heart of the UK motorway network, we travel nationwide every weekend across Nottingham, Leicester, Birmingham, Wolverhampton, Coventry, London, Southall, Wembley, Slough, Manchester, Leeds, Bradford, Bristol, and Scotland.",
  },
];

export default async function WeddingsPage() {
  const store = await readStore();
  const telHref = `tel:${store.settings.phone.replace(/[^+\d]/g, "")}`;

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Asian & Punjabi Wedding Entertainment", path: "/weddings" },
  ]);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/weddings#service`,
    name: "Asian, Punjabi & Sikh Wedding Entertainment UK",
    description:
      "Baraat Band Baja, Punjabi Dhol players, Jaggo & Boliyan performers, Sangeet choreography, live singers, and Bhangra dance troupes across the United Kingdom.",
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: { "@type": "Country", name: "United Kingdom" },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: WEDDING_FAQS.map((f) => ({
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

      {/* 1. Hero + Quotable Wedding Micro-Stats (#0E0D0C) */}
      <section className="bg-[#0E0D0C] pt-28 pb-16 text-[#F6F1E7] sm:pt-32 sm:pb-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-10">
          <div className="lg:col-span-6">
            <p className="eyebrow text-[#C8A45D]">
              Est. 2013 &bull; Sikh, Punjabi, Hindu, Muslim &amp; Fusion Weddings
            </p>
            <h1 className="display-hero mt-3 text-[#F6F1E7]">
              Asian, Punjabi &amp; Sikh Wedding Entertainment Across the UK
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#F6F1E7]/80 sm:text-lg">
              From vibrant Jaggo &amp; Boliyan nights and morning Band Baja
              Baraat processions to thunderous Dhol couple entrances and
              choreographed Bhangra reception showcases — Punjab Bhangra Crew
              brings 5.0 ★ rated heritage and stage discipline to every chapter
              of your wedding.
            </p>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link
                href="/book?type=wedding"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#C8A45D] px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#0E0D0C] hover:bg-[#dcc084]"
              >
                Build Custom Wedding Quote
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={telHref}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#C8A45D]/50 bg-[#171513] px-6 py-3 text-xs font-semibold text-[#F6F1E7] hover:border-[#C8A45D]"
              >
                <Phone className="h-3.5 w-3.5 text-[#C8A45D]" />
                {store.settings.phone}
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[3/2] overflow-hidden rounded-2xl border border-[#C8A45D]/30 bg-[#171513] editorial-shadow">
              <Image
                src="/images/authentic/ce02467e-8a5d-40f8-91b0-a498c46c24c2.jpg"
                alt="Punjab Bhangra Crew in traditional Punjabi wedding celebration attire"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-10">
          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {WEDDING_STATS.map((stat) => (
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

      {/* 2. Every Wedding Tradition Covered (#171513) */}
      <section className="border-y border-white/10 bg-[#171513] py-16 text-[#F6F1E7] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <p className="eyebrow text-[#C8A45D]">Every Tradition &amp; Ceremony</p>
          <h2 className="display-section mt-2 max-w-3xl text-[#F6F1E7]">
            Tailored to Your Cultural Traditions &amp; Venue
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#F6F1E7]/75 sm:text-base">
            We understand the ceremonial flow, family etiquette, and musical
            cues distinct to each tradition across British Gurdwaras, Mandirs,
            country estates, and luxury hotels.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {WEDDING_TRADITIONS.map((item) => (
              <div
                key={item.tradition}
                className="rounded-2xl border border-white/10 bg-[#0E0D0C] p-7"
              >
                <h3 className="font-editorial text-2xl text-[#C8A45D] sm:text-3xl">
                  {item.tradition}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#F6F1E7]/75">
                  {item.body}
                </p>
                <ul className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs text-[#F6F1E7]/85 sm:text-sm">
                  {item.cues.map((cue) => (
                    <li key={cue} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A45D]" />
                      <span>{cue}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Four Wedding Chapters + Guest-Count Sizing Table (#0E0D0C) */}
      <section className="bg-[#0E0D0C] py-16 text-[#F6F1E7] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <p className="eyebrow text-[#C8A45D]">Your Wedding Timeline</p>
          <h2 className="display-section mt-2 max-w-3xl text-[#F6F1E7]">
            Curated Across Every Chapter of the Celebration
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {WEDDING_CHAPTERS.map((item) => (
              <div
                key={item.moment}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#171513] p-7"
              >
                <div>
                  <h3 className="font-editorial text-2xl text-[#F6F1E7] sm:text-3xl">
                    {item.moment}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#F6F1E7]/75 sm:text-base">
                    {item.detail}
                  </p>
                </div>
                <Link
                  href={item.serviceHref}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#C8A45D] hover:underline"
                >
                  {item.serviceLabel}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>

          {/* Guest-Count-to-Performer Wedding Sizing Table */}
          <div className="mt-16">
            <p className="eyebrow text-[#C8A45D]">Wedding Planning Guide</p>
            <h2 className="display-section mt-2 text-[#F6F1E7]">
              Guest Count vs Recommended Performers &amp; Guide UK Cost
            </h2>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-white/12 bg-[#171513]">
              <table className="w-full min-w-[700px] border-collapse text-left text-sm">
                <caption className="sr-only">
                  UK Asian Wedding Entertainment Sizing and GBP Cost Guide
                </caption>
                <thead>
                  <tr className="border-b border-white/12 bg-[#0E0D0C]/70 text-xs uppercase tracking-[0.14em] text-[#C8A45D]">
                    <th className="px-5 py-4 font-semibold">
                      Wedding Guest Count &amp; Venue
                    </th>
                    <th className="px-5 py-4 font-semibold">
                      Recommended Lineup
                    </th>
                    <th className="px-5 py-4 font-semibold">
                      Key Moments Covered
                    </th>
                    <th className="px-5 py-4 font-semibold">
                      Guide UK Price (GBP)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  <tr>
                    <td className="px-5 py-4 font-medium text-[#F6F1E7]">
                      50–120 Guests (Jaggo, Mehndi or Boutique Reception)
                    </td>
                    <td className="px-5 py-4 text-[#F6F1E7]/85">
                      1 Solo Dhol Player (or Acoustic Vocal Duo)
                    </td>
                    <td className="px-5 py-4 text-[#F6F1E7]/75">
                      Jaggo Entrance / Couple Arrival + Dancefloor Set
                    </td>
                    <td className="px-5 py-4 font-semibold text-[#C8A45D]">
                      From £350 – £750
                    </td>
                  </tr>
                  <tr>
                    <td className="px-5 py-4 font-medium text-[#F6F1E7]">
                      120–250 Guests (Hotel Ballroom Wedding Reception)
                    </td>
                    <td className="px-5 py-4 text-[#F6F1E7]/85">
                      2 Synchronised Dhol Players (or 4 Bhangra Dancers)
                    </td>
                    <td className="px-5 py-4 text-[#F6F1E7]/75">
                      Grand Entrance Fanfare + Cake Cut / DJ Fusion Set
                    </td>
                    <td className="px-5 py-4 font-semibold text-[#C8A45D]">
                      From £650 – £950
                    </td>
                  </tr>
                  <tr>
                    <td className="px-5 py-4 font-medium text-[#F6F1E7]">
                      250–400 Guests (Country Manor Baraat + Evening Reception)
                    </td>
                    <td className="px-5 py-4 text-[#F6F1E7]/85">
                      Band Baja Morning OR 6 Bhangra Dancers + Live Dhol
                    </td>
                    <td className="px-5 py-4 text-[#F6F1E7]/75">
                      Morning Baraat &amp; Milni OR Headline Evening Showcase
                    </td>
                    <td className="px-5 py-4 font-semibold text-[#C8A45D]">
                      From £1,350 – £1,450
                    </td>
                  </tr>
                  <tr>
                    <td className="px-5 py-4 font-medium text-[#F6F1E7]">
                      400+ Guests (Full-Day Signature Royal Wedding Package)
                    </td>
                    <td className="px-5 py-4 text-[#F6F1E7]/85">
                      Morning Band Baja + Evening 6–8 Bhangra Crew &amp; Dhol
                    </td>
                    <td className="px-5 py-4 text-[#F6F1E7]/75">
                      Full Baraat Procession + Evening Entrance &amp; Stage Show
                    </td>
                    <td className="px-5 py-4 font-semibold text-[#C8A45D]">
                      From £2,400 – £2,950+
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Multi-Event Continuity Split */}
          <div className="mt-16 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="relative aspect-[3/2] overflow-hidden rounded-2xl border border-white/10 editorial-shadow">
                <Image
                  src="/images/authentic/bb91d37e-c7b6-48d8-becf-5d51824fcd16.jpg"
                  alt="Punjab Bhangra Crew performing outdoors at a UK celebration"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="eyebrow text-[#C8A45D]">Multi-Event Coordination</p>
              <h2 className="display-section mt-2 text-[#F6F1E7]">
                One Crew Across Your Entire Wedding Weekend
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#F6F1E7]/75 sm:text-base">
                Combine Band Baja, Dhol Players, Sangeet Choreography, Live
                Singing, and Bhangra Performers under one coordinated enquiry —
                ensuring consistent traditional wardrobe and seamless timing
                with your wedding planner, toastmaster, and DJ.
              </p>
              <ul className="mt-6 space-y-2.5 text-sm text-[#F6F1E7]">
                {[
                  "Customisable multi-day wedding bundles quoted in GBP",
                  "Traditional wardis & pagris matched to your wedding palette",
                  "Direct pre-event cue sheet check with your DJ and venue",
                ].map((pt) => (
                  <li key={pt} className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C8A45D]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/book?type=wedding"
                className="mt-8 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#C8A45D] px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#0E0D0C] hover:bg-[#dcc084]"
              >
                Start Your 5-Step Wedding Brief
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Wedding Planning FAQs (#171513) */}
      <section className="border-t border-white/10 bg-[#171513] py-16 text-[#F6F1E7] sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10">
          <p className="eyebrow text-[#C8A45D]">Couple &amp; Planner Questions</p>
          <h2 className="display-section mt-2 mb-8 text-[#F6F1E7]">
            UK Asian &amp; Punjabi Wedding Entertainment FAQs
          </h2>
          <FAQAccordion items={WEDDING_FAQS} theme="dark" />
        </div>
      </section>
    </>
  );
}
