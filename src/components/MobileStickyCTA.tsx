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
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#B39765]/30 bg-[#FAF7F0]/95 px-3 pt-2.5 pb-safe shadow-[0_-8px_28px_rgba(37,37,37,0.08)] backdrop-blur-md lg:hidden">
      <div className="mx-auto flex max-w-md items-center gap-2">
        <a
          href={telHref}
          aria-label={`Call ${phone}`}
          className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[#252525]/20 bg-[#F5F0E7] px-4 text-xs font-semibold text-[#252525]"
        >
          <Phone className="h-4 w-4 text-[#722F37]" />
          <span>Call</span>
        </a>

        {waHref && (
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp Enquiry"
            className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[#252525]/20 bg-[#F5F0E7] px-4 text-xs font-semibold text-[#252525]"
          >
            <MessageCircle className="h-4 w-4 text-[#722F37]" />
            <span>WhatsApp</span>
          </a>
        )}

        <Link
          href="/book"
          className="flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-[#252525] px-5 text-xs font-semibold text-[#FAF7F0]"
        >
          <CalendarCheck className="h-4 w-4 text-[#B39765]" />
          <span>Enquire Now</span>
        </Link>
      </div>
    </div>
  );
}
