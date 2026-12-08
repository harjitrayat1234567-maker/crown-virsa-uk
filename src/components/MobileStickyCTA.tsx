"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheck } from "lucide-react";

export function MobileStickyCTA() {
  const pathname = usePathname();
  if (pathname === "/book" || pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#D4AF37]/30 bg-[#0B0B0D]/95 px-4 pt-3 pb-safe backdrop-blur-lg lg:hidden">
      <Link
        href="/book"
        className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#D4AF37] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B0B0D] shadow-lg"
      >
        <CalendarCheck className="h-4 w-4" />
        Book Your Event — Request Quote
      </Link>
    </div>
  );
}
