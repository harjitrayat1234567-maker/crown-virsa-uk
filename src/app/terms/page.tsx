import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <section className="bg-[#0B0B0D] pt-32 pb-24 text-[#F8F5EE]">
      <div className="mx-auto max-w-4xl space-y-6 px-4 sm:px-6 lg:px-10">
        <p className="eyebrow text-[#D4AF37]">Agency Terms</p>
        <h1 className="display-hero text-[#F8F5EE]">Terms &amp; Conditions</h1>
        <p className="text-sm leading-relaxed text-[#F8F5EE]/75">
          All enquiries submitted through this website are requests for
          availability and quotation. No booking is confirmed until a written
          service agreement is executed and the agreed deposit is received.
        </p>
        <p className="text-sm leading-relaxed text-[#F8F5EE]/75">
          These terms are governed by the laws of England and Wales.
        </p>
      </div>
    </section>
  );
}
