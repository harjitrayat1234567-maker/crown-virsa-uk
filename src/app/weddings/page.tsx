import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Heart } from "lucide-react";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Luxury Asian & Punjabi Wedding Entertainment UK",
  description:
    "Bespoke wedding entertainment for Asian, Punjabi, Indian, and multicultural weddings across the UK. Baraat Band Baja, dhol players, Sangeet shows, and live singers.",
  alternates: { canonical: "/weddings" },
};

export default function WeddingsPage() {
  const weddingMoments = [
    {
      moment: "The Morning Baraat & Band Baja",
      detail:
        "Ceremonial brass and synchronised dhol drummers leading the groom's procession with regal poise to the Gurdwara, Mandir, or manor courtyard.",
    },
    {
      moment: "Mehndi & Sangeet Nights",
      detail:
        "Acoustic folk vocalists, high-spirited dhol sets, and private family dance choreography that turn pre-wedding evenings into cherished memories.",
    },
    {
      moment: "Bride & Groom Grand Entrance",
      detail:
        "Precision-timed dhol fanfare and choreographed Bhangra escorts announcing your arrival into the reception ballroom.",
    },
    {
      moment: "Reception Headline & Dancefloor",
      detail:
        "Live Punjabi singers, stage-crafted Bhangra showcases, and DJ-dhol fusion sets keeping every generation on the floor.",
    },
  ];

  return (
    <>
      <section className="relative flex min-h-[75svh] items-end overflow-hidden bg-[#0B0B0D] pt-28 pb-16">
        <Image
          src="/images/wedding-entrance.jpg"
          alt="Bride and groom grand reception entrance flanked by Punjabi dhol players"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-75"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-[#0B0B0D]/55 to-[#0B0B0D]/35" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
          <p className="eyebrow text-[#D4AF37]">
            Asian, Punjabi &amp; Multicultural Weddings • UK
          </p>
          <h1 className="display-hero mt-4 max-w-4xl text-[#F8F5EE]">
            Celebrate Every Chapter with Honour, Rhythm &amp; Elegance.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#F8F5EE]/85 sm:text-lg">
            From the first morning beat of the Baraat to the final encore of your
            reception, we craft cohesive wedding entertainment tailored to your
            family, venue, and heritage.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/book?type=wedding"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#D4AF37] px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#0B0B0D] hover:bg-[#e5c458]"
            >
              Request Custom Wedding Package
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Storytelling Chapters (Ivory) */}
      <section className="bg-[#F8F5EE] py-20 text-[#0B0B0D] sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <Reveal>
            <p className="eyebrow text-[#681D2C]">Your Wedding Journey</p>
            <h2 className="display-section mt-3 max-w-3xl text-[#0B0B0D]">
              Curated Across Every Ceremony &amp; Celebration
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {weddingMoments.map((item, idx) => (
              <Reveal key={item.moment} delay={idx * 0.06}>
                <div className="h-full rounded-2xl border border-[#0B0B0D]/12 bg-white p-8 ivory-shadow">
                  <Heart className="h-5 w-5 text-[#681D2C]" />
                  <h3 className="mt-4 font-editorial text-3xl text-[#0B0B0D]">
                    {item.moment}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#0B0B0D]/75 sm:text-base">
                    {item.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Bespoke Wedding Combinations (Luxury Black) */}
      <section className="bg-[#0B0B0D] py-20 text-[#F8F5EE] sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-6">
            <div className="relative aspect-[3/2] overflow-hidden rounded-2xl border border-[#D4AF37]/30">
              <Image
                src="/images/service-band-baja.jpg"
                alt="Traditional Band Baja procession outside an English country estate"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="eyebrow text-[#D4AF37]">Multi-Day Coordination</p>
            <h2 className="display-section mt-3 text-[#F8F5EE]">
              One Agency. Seamless Wedding Continuity.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#F8F5EE]/75 sm:text-base">
              Combine Band Baja, Dhol Players, Sangeet Choreography, Live
              Singing, and Bhangra Performers under one dedicated bookings
              director — ensuring consistent wardrobe, punctual arrivals, and
              harmonised running orders with your wedding planner.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm text-[#F8F5EE]/85">
              {[
                "Customisable multi-service wedding bundles in GBP",
                "Colour-matched sherwanis & wardis to your wedding palette",
                "Direct liaison with your toastmaster, DJ, and venue",
              ].map((pt) => (
                <li key={pt} className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/book?type=wedding"
              className="mt-8 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#D4AF37] px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#0B0B0D] hover:bg-[#e5c458]"
            >
              Build Your Wedding Package
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
