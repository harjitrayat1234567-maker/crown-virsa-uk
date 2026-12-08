import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <section className="bg-[#FAF7F0] pt-28 pb-24 text-[#252525] sm:pt-32">
      <div className="mx-auto max-w-4xl space-y-6 px-4 sm:px-6 lg:px-10">
        <p className="eyebrow">Agency Terms</p>
        <h1 className="display-hero text-[#252525]">Terms &amp; Conditions</h1>
        <p className="text-sm leading-relaxed text-[#625D55]">
          All enquiries submitted through punjabbhangracrew.com are requests for
          availability and quotation. No booking is confirmed until agreed
          directly in writing with Punjab Bhangra Crew.
        </p>
        <p className="text-sm leading-relaxed text-[#625D55]">
          These terms are governed by the laws of England and Wales.
        </p>
      </div>
    </section>
  );
}
