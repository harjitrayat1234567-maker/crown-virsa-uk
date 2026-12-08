import React from "react";
import type { Metadata } from "next";
import { readStore } from "@/lib/store";
import { BookingWizard } from "@/components/BookingWizard";

export const metadata: Metadata = {
  title: "Enquire Now | Multi-Step UK Booking",
  description:
    "Submit your event enquiry to Punjab Bhangra Crew for weddings, dhol players, Bhangra performances, live singers, Band Baja, or corporate workshops.",
  alternates: { canonical: "/book" },
};

export const dynamic = "force-dynamic";

export default async function BookPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; type?: string; location?: string }>;
}) {
  const params = await searchParams;
  const store = await readStore();

  return (
    <section className="bg-[#0E0D0C] pt-28 pb-24 text-[#F6F1E7] sm:pt-32">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
        <p className="eyebrow">Booking Enquiry</p>
        <h1 className="display-hero mt-2 text-[#F6F1E7]">
          Enquire About Your Event
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#F6F1E7]/75 sm:text-base">
          Complete the seven-step brief below. You will receive a unique
          reference number immediately, and final availability and timings will
          be confirmed directly with you.
        </p>

        <div className="mt-10">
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
