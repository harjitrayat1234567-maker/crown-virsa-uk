import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Booking & Cancellation Policy",
  alternates: { canonical: "/booking-policy" },
};

export default function BookingPolicyPage() {
  return (
    <section className="bg-[#0B0B0D] pt-32 pb-24 text-[#F8F5EE]">
      <div className="mx-auto max-w-4xl space-y-6 px-4 sm:px-6 lg:px-10">
        <p className="eyebrow text-[#D4AF37]">Clear Commitments</p>
        <h1 className="display-hero text-[#F8F5EE]">
          Booking &amp; Cancellation Policy
        </h1>
        <p className="text-sm leading-relaxed text-[#F8F5EE]/75">
          1. Provisional Enquiries: Submitting an enquiry assigns a unique
          reference number and places no obligation on either party until a
          formal GBP proposal is accepted.
        </p>
        <p className="text-sm leading-relaxed text-[#F8F5EE]/75">
          2. Date Reservation: Dates are reserved exclusively upon receipt of a
          signed booking schedule and booking deposit, with the remaining balance
          payable prior to the event date as stated in your agreement.
        </p>
        <p className="text-sm leading-relaxed text-[#F8F5EE]/75">
          3. Rescheduling &amp; Cancellation: Notice periods, postponement terms,
          and refund schedules are set out transparently in your individual
          booking contract prior to payment.
        </p>
      </div>
    </section>
  );
}
