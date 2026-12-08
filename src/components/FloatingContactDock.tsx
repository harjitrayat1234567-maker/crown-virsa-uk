"use client";

import React from "react";
import { Phone, MessageCircle } from "lucide-react";

interface FloatingContactDockProps {
  phone: string;
  whatsappNumber: string;
}

export function FloatingContactDock({
  phone,
  whatsappNumber,
}: FloatingContactDockProps) {
  const telHref = `tel:${phone.replace(/[^+\d]/g, "")}`;
  const cleanWa = (whatsappNumber || phone).replace(/[^\d]/g, "");
  const waHref = `https://wa.me/${cleanWa}?text=${encodeURIComponent(
    "Hello Punjab Bhangra Crew, I would like to enquire about entertainment services for my upcoming event. Please share further information."
  )}`;

  return (
    <div
      aria-label="Quick Contact Actions"
      className="fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 sm:right-5 lg:flex"
    >
      <a
        href={telHref}
        aria-label={`Call ${phone}`}
        title={`Call ${phone}`}
        className="group flex h-12 items-center justify-end gap-2.5 rounded-full border border-[#C8A45D]/40 bg-[#141210]/90 px-3.5 text-[#F6F1E7] shadow-xl backdrop-blur-xl transition-all hover:border-[#C8A45D] hover:bg-[#C8A45D] hover:text-[#0E0D0C]"
      >
        <span className="max-w-0 overflow-hidden whitespace-nowrap text-xs font-semibold transition-all duration-300 group-hover:max-w-[120px]">
          Call Us
        </span>
        <Phone className="h-4 w-4 shrink-0 text-[#C8A45D] group-hover:text-[#0E0D0C]" />
      </a>

      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
        className="group flex h-12 items-center justify-end gap-2.5 rounded-full border border-[#25D366]/45 bg-[#141210]/90 px-3.5 text-[#F6F1E7] shadow-xl backdrop-blur-xl transition-all hover:border-[#25D366] hover:bg-[#25D366] hover:text-[#0E0D0C]"
      >
        <span className="max-w-0 overflow-hidden whitespace-nowrap text-xs font-semibold transition-all duration-300 group-hover:max-w-[120px]">
          WhatsApp
        </span>
        <MessageCircle className="h-4 w-4 shrink-0 text-[#25D366] group-hover:text-[#0E0D0C]" />
      </a>
    </div>
  );
}
