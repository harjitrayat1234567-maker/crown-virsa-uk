import React from "react";
import type { Metadata } from "next";
import { Phone, MessageCircle } from "lucide-react";
import { readStore } from "@/lib/store";
import { BookingWizard } from "@/components/BookingWizard";

export const metadata: Metadata = {
  title: "Enquire Now | Multi-Step UK Booking",
  description:
    "Submit your event enquiry to Punjab Bhangra Crew for weddings, dhol players, Bhangra performances, live singers, Band Baja, or corporate workshops.",
  alternates: { canonical: "/book" },
};

export const revalidate = 3600;

export default async function BookPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; type?: string; location?: string }>;
}) {
  const params = await searchParams;
  const store = await readStore();
  const telHref = `tel:${store.settings.phone.replace(/[^+\d]/g, "")}`;
  const cleanWa = (store.settings.whatsappNumber || store.settings.phone).replace(
    /[^\d]/g,
    ""
  );
  const quickWaText = [
    "Hi Punjab Bhangra Crew, I would like to check availability & get a quote (from £250).",
    params.location ? `City/Location: ${params.location}` : null,
    params.service ? `Service: ${params.service}` : null,
  ]
    .filter(Boolean)
    .join(" ");
  const quickWaHref = `https://wa.me/${cleanWa}?text=${encodeURIComponent(
    quickWaText
  )}`;

  return (
    <section className="bg-[#0E0D0C] pt-28 pb-24 text-[#F6F1E7] sm:pt-32">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
        <p className="eyebrow">Booking Enquiry</p>
        <h1 className="display-hero mt-2 text-[#F6F1E7]">
          Enquire About Your Event
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#F6F1E7]/75 sm:text-base">
          Message or call Harjit Singh directly in 1 tap for an instant quote,
          or complete the 5-step brief below to send your date and details to
          WhatsApp.
        </p>

        {/* 1-Tap Instant Contact Bar (Zero Friction) */}
        <div className="mt-6 flex flex-wrap items-center gap-3 rounded-2xl border border-[#C8A45D]/35 bg-[#171513] p-4 sm:p-5">
          <a
            href={quickWaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-2.5 text-xs font-semibold text-[#0E0D0C] transition-opacity hover:opacity-90 sm:flex-none"
          >
            <MessageCircle className="h-4 w-4" />
            1-Tap WhatsApp Quote
          </a>
          <a
            href={telHref}
            className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full border border-[#C8A45D] bg-[#0E0D0C] px-6 py-2.5 text-xs font-semibold text-[#C8A45D] hover:bg-[#C8A45D] hover:text-[#0E0D0C] sm:flex-none"
          >
            <Phone className="h-4 w-4" />
            Call {store.settings.phone}
          </a>
          <span className="w-full text-xs text-[#F6F1E7]/65 sm:w-auto">
            Direct with Harjit Singh &bull; Replies in minutes
          </span>
        </div>

        <div className="mt-8">
          <BookingWizard
            services={store.services}
            whatsappNumber={store.settings.whatsappNumber || store.settings.phone}
            phone={store.settings.phone}
            initialServiceSlug={params.service}
            initialType={params.type}
            initialLocation={params.location}
          />
        </div>
      </div>
    </section>
  );
}
