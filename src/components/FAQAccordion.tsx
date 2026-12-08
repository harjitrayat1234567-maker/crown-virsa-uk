"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";

interface FAQAccordionProps {
  items: { id?: string; question: string; answer: string }[];
  theme?: "dark" | "ivory";
}

export function FAQAccordion({ items, theme = "ivory" }: FAQAccordionProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const isDark = theme === "dark";

  return (
    <div
      className={`divide-y border-y ${
        isDark
          ? "divide-white/15 border-white/15"
          : "divide-[#252525]/15 border-[#252525]/15"
      }`}
    >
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
                  isDark ? "text-[#FAF7F0]" : "text-[#252525]"
                }`}
              >
                {item.question}
              </span>
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                  isOpen
                    ? "border-[#722F37] bg-[#722F37] text-[#FAF7F0]"
                    : isDark
                    ? "border-white/20 text-[#B39765]"
                    : "border-[#252525]/20 text-[#722F37]"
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
                  isDark ? "text-[#FAF7F0]/80" : "text-[#625D55]"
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
