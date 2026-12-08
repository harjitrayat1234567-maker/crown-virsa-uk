"use client";

import React from "react";
import { Phone } from "lucide-react";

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
      className="fixed right-3 bottom-5 z-40 flex flex-col items-end gap-3 pb-safe sm:right-5 sm:bottom-6"
    >
      {/* WhatsApp Button (Top) with Official WhatsApp SVG Icon */}
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
        className="group flex h-12 w-12 items-center justify-center rounded-full border border-[#25D366]/60 bg-[#25D366] text-white shadow-[0_10px_28px_rgba(37,211,102,0.35)] transition-transform duration-200 hover:scale-105 lg:w-auto lg:gap-2.5 lg:px-4"
      >
        <svg
          viewBox="0 0 32 32"
          fill="currentColor"
          className="h-6 w-6 shrink-0"
          aria-hidden="true"
        >
          <path d="M16 3C8.82 3 3 8.82 3 16c0 2.29.6 4.53 1.74 6.5L3 29l6.68-1.71A12.93 12.93 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3zm0 23.62c-2.06 0-4.08-.56-5.84-1.61l-.42-.25-3.96 1.01 1.06-3.86-.27-.44A10.56 10.56 0 0 1 5.38 16C5.38 10.14 10.14 5.38 16 5.38S26.62 10.14 26.62 16 21.86 26.62 16 26.62zm5.8-7.92c-.32-.16-1.88-.93-2.17-1.03-.29-.11-.5-.16-.71.16-.21.32-.82 1.03-1.01 1.24-.18.21-.37.24-.69.08-.32-.16-1.34-.49-2.55-1.58-.94-.84-1.58-1.88-1.76-2.2-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.71-1.72-.98-2.36-.26-.62-.52-.54-.71-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66s1.15 3.08 1.31 3.3c.16.21 2.26 3.45 5.47 4.84.76.33 1.36.53 1.82.68.77.24 1.46.21 2.01.13.61-.09 1.88-.77 2.15-1.51.26-.74.26-1.38.18-1.51-.08-.13-.29-.21-.61-.37z" />
        </svg>
        <span className="hidden text-xs font-semibold tracking-wide lg:inline">
          WhatsApp
        </span>
      </a>

      {/* Call Button (Below WhatsApp) */}
      <a
        href={telHref}
        aria-label={`Call ${phone}`}
        title={`Call ${phone}`}
        className="group flex h-12 w-12 items-center justify-center rounded-full border border-[#C8A45D]/60 bg-[#141210]/95 text-[#C8A45D] shadow-[0_10px_28px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-transform duration-200 hover:scale-105 hover:bg-[#C8A45D] hover:text-[#0E0D0C] lg:w-auto lg:gap-2.5 lg:px-4"
      >
        <Phone className="h-5 w-5 shrink-0" />
        <span className="hidden text-xs font-semibold tracking-wide lg:inline">
          Call Us
        </span>
      </a>
    </div>
  );
}
