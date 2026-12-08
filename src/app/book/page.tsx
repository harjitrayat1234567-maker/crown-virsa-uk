import React from "react";
import type { Metadata } from "next";
import { readStore } from "@/lib/store";
import { BookingWizard } from "@/components/BookingWizard";

export const metadata: Metadata = {
  title: "Book Your Event | Multi-Step UK Enquiry",
  description:
    "Request a bespoke GBP quotation for dhol players, Bhangra dancers, live Punjabi singers, Band Baja, or corporate workshops across the United Kingdom.",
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
    <section className="bg-[#0B0B0D] pt-32 pb-24 text-[#F8F5EE]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
        <p className="eyebrow text-[#D4AF37]">Bespoke UK Quotations</p>
        <h1 className="display-hero mt-3 text-[#F8F5EE]">Book Your Event</h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#F8F5EE]/75 sm:text-base">
          Complete the seven-step brief below. You will receive a unique
          reference number immediately, followed by a tailored GBP proposal
          within 24 hours.
        </p>

        <div className="mt-10">
          <BookingWizard
            services={store.services}
            initialServiceSlug={params.service}
            initialType={params.type}
            initialLocation={params.location}
          />
        </div>
      </div>
    </section>
  );
}
