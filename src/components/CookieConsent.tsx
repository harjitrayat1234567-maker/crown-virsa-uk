"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Shield } from "lucide-react";

const CONSENT_KEY = "pbc_uk_cookie_consent";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CONSENT_KEY);
      if (!saved) {
        setVisible(true);
      }
    } catch {
      // ignore storage restrictions
    }
  }, []);

  const saveChoice = (analytics: boolean) => {
    try {
      localStorage.setItem(
        CONSENT_KEY,
        JSON.stringify({
          essential: true,
          analytics,
          updatedAt: new Date().toISOString(),
        })
      );
    } catch {
      // ignore
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie Preferences"
      className="fixed bottom-20 left-3 right-3 z-50 mx-auto max-w-lg rounded-2xl border border-[#B39765]/40 bg-[#FAF7F0] p-5 text-[#252525] shadow-xl lg:bottom-6 lg:left-auto lg:right-6"
    >
      <div className="flex items-start gap-3">
        <Shield className="mt-0.5 h-5 w-5 shrink-0 text-[#722F37]" />
        <div className="space-y-2">
          <p className="font-editorial text-xl font-semibold text-[#252525]">
            Privacy &amp; Cookie Preferences
          </p>
          <p className="text-xs leading-relaxed text-[#625D55]">
            We use strictly necessary cookies for security and enquiry form
            protection. Non-essential analytics cookies remain disabled unless
            you accept them. Read our{" "}
            <Link
              href="/cookie-policy"
              className="font-medium text-[#722F37] underline underline-offset-2"
            >
              Cookie Policy
            </Link>
            .
          </p>
          <div className="flex flex-wrap gap-2.5 pt-1.5">
            <button
              type="button"
              onClick={() => saveChoice(true)}
              className="min-h-[40px] rounded-full bg-[#252525] px-4 py-2 text-xs font-semibold text-[#FAF7F0] transition-colors hover:bg-[#722F37]"
            >
              Accept All
            </button>
            <button
              type="button"
              onClick={() => saveChoice(false)}
              className="min-h-[40px] rounded-full border border-[#252525]/20 bg-[#F5F0E7] px-4 py-2 text-xs font-semibold text-[#252525] transition-colors hover:border-[#722F37]"
            >
              Essential Only
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
