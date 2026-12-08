"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheck, Phone, MessageCircle } from "lucide-react";

interface MobileStickyCTAProps {
  phone: string;
  whatsappNumber?: string;
}

export function MobileStickyCTA({
  phone,
  whatsappNumber,
}: MobileStickyCTAProps) {
  const pathname = usePathname();
  if (pathname === "/book" || pathname.startsWith("/admin")) {
    return null;
  }

  const telHref = `tel:${phone.replace(/[^+\d]/g, "")}`;
  const cleanWa = whatsappNumber ? whatsappNumber.replace(/[^\d]/g, "") : "";
  const waHref = cleanWa
    ? `https://wa.me/${cleanWa}?text=${encodeURIComponent(
        "Hello Punjab Bhangra Crew, I would like to enquire about entertainment services for my upcoming event. Please share further information."
      )}`
    : "";

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 px-3 pb-safe lg:hidden">
      <div className="pointer-events-auto mx-auto flex max-w-md items-center gap-2 rounded-full border border-[#C8A45D]/40 bg-[#141210]/90 p-1.5 shadow-[0_14px_35px_rgba(0,0,0,0.55)] backdrop-blur-2xl">
        <a
          href={telHref}
          aria-label={`Call ${phone}`}
          className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 text-xs font-semibold text-[#F6F1E7]"
        >
          <Phone className="h-4 w-4 text-[#C8A45D]" />
          <span>Call</span>
        </a>

        {waHref && (
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp Enquiry"
            className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 text-xs font-semibold text-[#F6F1E7]"
          >
            <MessageCircle className="h-4 w-4 text-[#C8A45D]" />
            <span>WhatsApp</span>
          </a>
        )}

        <Link
          href="/book"
          className="flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-[#C8A45D] px-5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0E0D0C]"
        >
          <CalendarCheck className="h-4 w-4" />
          <span>Enquire Now</span>
        </Link>
      </div>
    </div>
  );
}
