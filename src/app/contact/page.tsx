import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { readStore } from "@/lib/store";

export const metadata: Metadata = {
  title: "Contact & Booking | Punjab Bhangra Crew",
  description:
    "Contact Punjab Bhangra Crew on +44-7411496767 or contact@punjabbhangracrew.com for UK weddings, corporate events, and cultural celebrations.",
  alternates: { canonical: "/contact" },
};

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const store = await readStore();
  const { settings } = store;

  const telHref = `tel:${settings.phone.replace(/[^+\d]/g, "")}`;
  const mailHref = `mailto:${settings.email}`;
  const cleanWa = settings.whatsappNumber
    ? settings.whatsappNumber.replace(/[^\d]/g, "")
    : "";
  const waHref = cleanWa
    ? `https://wa.me/${cleanWa}?text=${encodeURIComponent(
        "Hello Punjab Bhangra Crew, I would like to enquire about entertainment services for my upcoming event. Please share further information."
      )}`
    : "";

  return (
    <section className="bg-[#0E0D0C] pt-28 pb-24 text-[#F6F1E7] sm:pt-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <p className="eyebrow">Contact &amp; Booking</p>
        <h1 className="display-hero mt-3 text-[#F6F1E7]">
          Bring Punjab Bhangra Crew to Your Event
        </h1>
        <p className="mt-4 max-w-2xl text-base text-[#F6F1E7]/75">
          For availability, cast size, and performance enquiries across the
          United Kingdom, reach us directly below or complete our 7-step booking
          enquiry form.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          <a
            href={telHref}
            className="rounded-2xl border border-white/10 bg-[#171513] p-7 transition-colors hover:border-[#722F37]"
          >
            <Phone className="h-5 w-5 text-[#C8A45D]" />
            <p className="mt-4 font-editorial text-2xl text-[#F6F1E7]">
              Click to Call
            </p>
            <p className="mt-2 text-sm font-medium text-[#C8A45D]">
              {settings.phone}
            </p>
            <p className="mt-1 text-xs text-[#F6F1E7]/75">
              Direct telephone enquiries
            </p>
          </a>

          <a
            href={mailHref}
            className="rounded-2xl border border-white/10 bg-[#171513] p-7 transition-colors hover:border-[#722F37]"
          >
            <Mail className="h-5 w-5 text-[#C8A45D]" />
            <p className="mt-4 font-editorial text-2xl text-[#F6F1E7]">
              Email Enquiry
            </p>
            <p className="mt-2 break-all text-sm font-medium text-[#C8A45D]">
              {settings.email}
            </p>
            <p className="mt-1 text-xs text-[#F6F1E7]/75">
              Weddings, corporate &amp; general enquiries
            </p>
          </a>

          <div className="rounded-2xl border border-white/10 bg-[#171513] p-7">
            <MapPin className="h-5 w-5 text-[#C8A45D]" />
            <p className="mt-4 font-editorial text-2xl text-[#F6F1E7]">
              Current Location
            </p>
            <p className="mt-2 text-sm text-[#F6F1E7]/75">
              {settings.officeAddress}
            </p>
            <a
              href={
                settings.googleMapsUrl ||
                "https://maps.app.goo.gl/TU35cLSbDCaHLckX9"
              }
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#C8A45D] underline underline-offset-2"
            >
              Open Current Location on Google Maps
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            {waHref && (
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 block text-xs font-semibold text-[#C8A45D] hover:underline"
              >
                <span className="inline-flex items-center gap-1.5">
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp Enquiry
                </span>
              </a>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-wrap gap-4">
          <Link
            href="/book"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#252525] px-7 py-3 text-xs font-semibold text-[#FAF7F0] hover:bg-[#722F37]"
          >
            Open 7-Step Booking Form
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link
            href="/corporate-events#corporate-enquiry"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#B39765] bg-[#171513] px-7 py-3 text-xs font-semibold text-[#F6F1E7] hover:border-[#722F37]"
          >
            Corporate Enquiry Form
          </Link>
        </div>
      </div>
    </section>
  );
}
