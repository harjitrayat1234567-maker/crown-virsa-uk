"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";

interface FAQAccordionProps {
  items: { id?: string; question: string; answer: string }[];
  theme?: "dark" | "ivory";
}

export function FAQAccordion({ items, theme = "dark" }: FAQAccordionProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const isDark = theme === "dark";

  return (
    <div className="divide-y divide-current/15 border-y border-current/15">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={item.id || item.question} className="py-5">
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex min-h-[44px] w-full items-center justify-between gap-4 text-left"
            >
              <span
                className={`font-editorial text-xl sm:text-2xl ${
                  isDark ? "text-[#F8F5EE]" : "text-[#0B0B0D]"
                }`}
              >
                {item.question}
              </span>
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                  isOpen
                    ? "border-[#D4AF37] bg-[#D4AF37] text-[#0B0B0D]"
                    : isDark
                    ? "border-white/20 text-[#D4AF37]"
                    : "border-[#0B0B0D]/20 text-[#681D2C]"
                }`}
              >
                {isOpen ? (
                  <Minus className="h-4 w-4" />
                ) : (
                  <Plus className="h-4 w-4" />
                )}
              </span>
            </button>
            {isOpen && (
              <p
                className={`mt-3 max-w-3xl text-sm leading-relaxed sm:text-base ${
                  isDark ? "text-[#F8F5EE]/75" : "text-[#0B0B0D]/75"
                }`}
              >
                {item.answer}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
