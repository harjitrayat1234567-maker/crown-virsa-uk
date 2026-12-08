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
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 px-4 pb-safe lg:hidden">
      <div className="pointer-events-auto mx-auto max-w-md rounded-full border border-[#C8A45D]/40 bg-[#141210]/85 p-1.5 shadow-[0_14px_35px_rgba(0,0,0,0.55)] backdrop-blur-2xl">
        <Link
          href="/book"
          className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#C8A45D] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0E0D0C]"
        >
          <CalendarCheck className="h-4 w-4" />
          Book Your Event — Get Quote
        </Link>
      </div>
    </div>
  );
}
