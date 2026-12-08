import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <section className="bg-[#0E0D0C] pt-28 pb-24 text-[#F6F1E7] sm:pt-32">
      <div className="mx-auto max-w-4xl space-y-6 px-4 sm:px-6 lg:px-10">
        <p className="eyebrow">Agency Terms</p>
        <h1 className="display-hero text-[#F6F1E7]">Terms &amp; Conditions</h1>
        <p className="text-sm leading-relaxed text-[#F6F1E7]/75">
          All enquiries submitted through punjabbhangracrew.com are requests for
          availability and quotation. No booking is confirmed until agreed
          directly in writing with Punjab Bhangra Crew.
        </p>
        <p className="text-sm leading-relaxed text-[#F6F1E7]/75">
          These terms are governed by the laws of England and Wales.
        </p>
      </div>
    </section>
  );
}
