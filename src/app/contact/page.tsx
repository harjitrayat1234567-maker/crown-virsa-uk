import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { readStore } from "@/lib/store";

export const metadata: Metadata = {
  title: "Contact Us | UK Bookings & Corporate Desk",
  description:
    "Contact Crown & Virsa for luxury Punjabi entertainment bookings, wedding enquiries, and corporate partnerships across the United Kingdom.",
  alternates: { canonical: "/contact" },
};

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const store = await readStore();
  const { settings } = store;

  return (
    <section className="bg-[#0B0B0D] pt-32 pb-24 text-[#F8F5EE]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <p className="eyebrow text-[#D4AF37]">Get In Touch</p>
        <h1 className="display-hero mt-3 text-[#F8F5EE]">
          Direct Bookings &amp; Partnerships
        </h1>
        <p className="mt-4 max-w-2xl text-base text-[#F8F5EE]/75">
          All contact details below are editable in the Admin Dashboard. For the
          fastest quote, use our 7-step booking form.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-[#141418] p-7">
            <Phone className="h-5 w-5 text-[#D4AF37]" />
            <p className="mt-4 font-editorial text-2xl">Telephone</p>
            <p className="mt-2 text-sm text-[#F8F5EE]/75">{settings.phone}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#141418] p-7">
            <Mail className="h-5 w-5 text-[#D4AF37]" />
            <p className="mt-4 font-editorial text-2xl">Email Desks</p>
            <p className="mt-2 text-sm text-[#F8F5EE]/75">
              General: {settings.email}
            </p>
            <p className="mt-1 text-sm text-[#F8F5EE]/75">
              Corporate: {settings.corporateEmail}
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#141418] p-7">
            <MapPin className="h-5 w-5 text-[#D4AF37]" />
            <p className="mt-4 font-editorial text-2xl">Representation</p>
            <p className="mt-2 text-sm text-[#F8F5EE]/75">
              {settings.officeAddress}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap gap-4">
          <Link
            href="/book"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#D4AF37] px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#0B0B0D]"
          >
            Open 7-Step Booking Form
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link
            href="/corporate-events#corporate-enquiry"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/25 px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#F8F5EE]"
          >
            Corporate Enquiry Form
          </Link>
        </div>
      </div>
    </section>
  );
}
