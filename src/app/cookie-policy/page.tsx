import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy (UK PECR)",
  alternates: { canonical: "/cookie-policy" },
};

export default function CookiePolicyPage() {
  return (
    <section className="bg-[#0E0D0C] pt-28 pb-24 text-[#F6F1E7] sm:pt-32">
      <div className="mx-auto max-w-4xl space-y-6 px-4 sm:px-6 lg:px-10">
        <p className="eyebrow">PECR &amp; Consent</p>
        <h1 className="display-hero text-[#F6F1E7]">Cookie Policy</h1>
        <p className="text-sm leading-relaxed text-[#F6F1E7]/75">
          In line with the UK Privacy and Electronic Communications Regulations
          (PECR), only strictly necessary cookies (such as administrator session
          authentication and consent preference storage) are active by default.
        </p>
        <p className="text-sm leading-relaxed text-[#F6F1E7]/75">
          Non-essential analytics or marketing cookies are never activated
          without your explicit prior consent via the cookie banner.
        </p>
      </div>
    </section>
  );
}
