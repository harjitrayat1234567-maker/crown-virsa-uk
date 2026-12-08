import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Asian & Punjabi Wedding Entertainment UK",
  description:
    "Bespoke wedding entertainment across the UK: Baraat Band Baja, dhol players, Mehndi & Sangeet choreography, live singers, and Bhangra performances.",
  alternates: { canonical: "/weddings" },
};

export default function WeddingsPage() {
  const weddingMoments = [
    {
      moment: "The Morning Baraat & Band Baja",
      detail:
        "Ceremonial brass musicians and live dhol players leading the groom's arrival to the Gurdwara, Mandir, or country estate.",
    },
    {
      moment: "Mehndi & Sangeet Nights",
      detail:
        "Live folk vocals, upbeat dhol sets, and private family dance choreography tailored for your Sangeet stage.",
    },
    {
      moment: "Bride & Groom Grand Entrance",
      detail:
        "Precision-timed dhol fanfare and choreographed Bhangra performers announcing your arrival into the reception.",
    },
    {
      moment: "Reception Showcases & Dancefloor",
      detail:
        "High-energy Bhangra performances and DJ-dhol fusion sets bringing every generation onto the floor.",
    },
  ];

  return (
    <>
      <section className="bg-[#0E0D0C] pt-28 pb-16 text-[#F6F1E7] sm:pt-32 sm:pb-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-10">
          <div className="lg:col-span-6">
            <p className="eyebrow">Asian, Punjabi &amp; Multicultural Weddings</p>
            <h1 className="display-hero mt-3 text-[#F6F1E7]">
              Celebrate Every Chapter with Rhythm, Colour &amp; Grace.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#F6F1E7]/75 sm:text-lg">
              From the morning Baraat to the final reception encore, Punjab
              Bhangra Crew brings authentic Punjabi music, dance, and
              ceremonial presence to weddings across the United Kingdom.
            </p>
            <div className="mt-8">
              <Link
                href="/book?type=wedding"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#722F37] px-7 py-3 text-xs font-semibold text-[#FAF7F0] hover:bg-[#252525]"
              >
                Request Custom Wedding Package
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[3/2] overflow-hidden rounded-2xl border border-[#C8A45D]/30 editorial-shadow">
              <Image
                src="/images/authentic/ce02467e-8a5d-40f8-91b0-a498c46c24c2.jpg"
                alt="Punjab Bhangra Crew in traditional wedding celebration attire"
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
          <p className="eyebrow">Your Wedding Journey</p>
          <h2 className="display-section mt-2 max-w-3xl text-[#F6F1E7]">
            Curated Across Every Ceremony &amp; Celebration
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {weddingMoments.map((item, idx) => (
              <div
                key={item.moment}
                className="rounded-2xl border border-white/10 bg-[#0E0D0C] p-7"
              >
                <span className="font-editorial text-2xl text-[#B39765]">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 font-editorial text-3xl text-[#F6F1E7]">
                  {item.moment}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#F6F1E7]/75 sm:text-base">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#171513] py-16 text-[#F6F1E7] sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-6">
            <div className="relative aspect-[3/2] overflow-hidden rounded-2xl border border-white/10 editorial-shadow">
              <Image
                src="/images/authentic/bb91d37e-c7b6-48d8-becf-5d51824fcd16.jpg"
                alt="Traditional Band Baja procession outside an English country estate"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="eyebrow">Multi-Event Coordination</p>
            <h2 className="display-section mt-2 text-[#F6F1E7]">
              Seamless Continuity Across Your Wedding Weekend
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#F6F1E7]/75 sm:text-base">
              Combine Band Baja, Dhol Players, Sangeet Choreography, Live
              Singing, and Bhangra Performers under one coordinated enquiry —
              ensuring consistent wardrobe and smooth timing with your wedding
              planner and DJ.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm text-[#F6F1E7]">
              {[
                "Customisable multi-service wedding enquiries in GBP",
                "Traditional outfits coordinated to your wedding palette",
                "Direct liaison with your toastmaster, DJ, and venue",
              ].map((pt) => (
                <li key={pt} className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C8A45D]" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/book?type=wedding"
              className="mt-8 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#252525] px-7 py-3 text-xs font-semibold text-[#FAF7F0] hover:bg-[#722F37]"
            >
              Build Your Wedding Enquiry
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
