import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy (UK GDPR)",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-[#0B0B0D] pt-32 pb-24 text-[#F8F5EE]">
      <div className="mx-auto max-w-4xl space-y-6 px-4 sm:px-6 lg:px-10">
        <p className="eyebrow text-[#D4AF37]">UK GDPR Compliance</p>
        <h1 className="display-hero text-[#F8F5EE]">Privacy Policy</h1>
        <p className="text-sm leading-relaxed text-[#F8F5EE]/75">
          This website processes personal enquiry data in accordance with the
          UK General Data Protection Regulation (UK GDPR) and the Data
          Protection Act 2018.
        </p>
        <h2 className="font-editorial text-2xl text-[#D4AF37]">
          1. Data We Collect
        </h2>
        <p className="text-sm leading-relaxed text-[#F8F5EE]/75">
          When you submit a booking or corporate enquiry, we collect your name,
          contact email, UK telephone number, event date, venue postcode, and
          event requirements solely for the purpose of preparing a quotation and
          coordinating entertainment services.
        </p>
        <h2 className="font-editorial text-2xl text-[#D4AF37]">
          2. Lawful Basis &amp; Retention
        </h2>
        <p className="text-sm leading-relaxed text-[#F8F5EE]/75">
          We process enquiry data under legitimate interest and pre-contractual
          necessity. You may request access, correction, or erasure of your
          records at any time via our contact email.
        </p>
      </div>
    </section>
  );
}
