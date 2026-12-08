import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Booking & Cancellation Policy",
  alternates: { canonical: "/booking-policy" },
};

export default function BookingPolicyPage() {
  return (
    <section className="bg-[#0E0D0C] pt-28 pb-24 text-[#F6F1E7] sm:pt-32">
      <div className="mx-auto max-w-4xl space-y-6 px-4 sm:px-6 lg:px-10">
        <p className="eyebrow">Clear Commitments</p>
        <h1 className="display-hero text-[#F6F1E7]">
          Booking &amp; Cancellation Policy
        </h1>
        <p className="text-sm leading-relaxed text-[#F6F1E7]/75">
          1. Provisional Enquiries: Submitting an enquiry assigns a unique
          reference number and places no obligation on either party until a
          formal quotation is accepted.
        </p>
        <p className="text-sm leading-relaxed text-[#F6F1E7]/75">
          2. Date Reservation: Dates are reserved upon direct written
          confirmation and deposit settlement as agreed with Punjab Bhangra
          Crew.
        </p>
        <p className="text-sm leading-relaxed text-[#F6F1E7]/75">
          3. Rescheduling &amp; Cancellation: Notice periods and postponement
          terms are set out transparently in your individual booking confirmation.
        </p>
      </div>
    </section>
  );
}
