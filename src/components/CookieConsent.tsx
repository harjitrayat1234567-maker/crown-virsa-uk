"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Shield } from "lucide-react";

const CONSENT_KEY = "cv_uk_cookie_consent";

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
      className="fixed bottom-20 left-4 right-4 z-50 mx-auto max-w-xl rounded-2xl border border-[#D4AF37]/35 bg-[#141418]/95 p-5 text-[#F8F5EE] shadow-2xl backdrop-blur-xl lg:bottom-6 lg:left-auto lg:right-6"
    >
      <div className="flex items-start gap-3">
        <Shield className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
        <div className="space-y-2">
          <p className="font-editorial text-lg text-[#F8F5EE]">
            Your Privacy &amp; Cookie Preferences (UK GDPR / PECR)
          </p>
          <p className="text-xs leading-relaxed text-[#F8F5EE]/75">
            We use essential cookies for security and enquiry form protection.
            Optional analytics cookies remain disabled unless you choose to
            accept them. Read our{" "}
            <Link
              href="/cookie-policy"
              className="text-[#D4AF37] underline underline-offset-2"
            >
              Cookie Policy
            </Link>
            .
          </p>
          <div className="flex flex-wrap gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => saveChoice(true)}
              className="min-h-[40px] rounded-full bg-[#D4AF37] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B0B0D] transition-colors hover:bg-[#e3c356]"
            >
              Accept All
            </button>
            <button
              type="button"
              onClick={() => saveChoice(false)}
              className="min-h-[40px] rounded-full border border-white/25 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#F8F5EE] transition-colors hover:border-[#D4AF37]"
            >
              Essential Only
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
