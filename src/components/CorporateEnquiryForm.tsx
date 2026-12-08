"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2, ArrowUpRight } from "lucide-react";

export function CorporateEnquiryForm() {
  const [companyName, setCompanyName] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [postcode, setPostcode] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [guestCount, setGuestCount] = useState("");
  const [requirements, setRequirements] = useState("");
  const [partnershipInterest, setPartnershipInterest] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [reference, setReference] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "corporate",
          services: ["Corporate Entertainment / Bhangra Workshop"],
          eventType: partnershipInterest
            ? "Corporate Partnership & Event"
            : "Corporate Event",
          companyName,
          contactName,
          email,
          phone,
          location,
          postcode,
          eventDate,
          guestCount,
          budgetGbp: "Corporate Proposal",
          requirements,
          partnershipInterest,
          website,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to submit corporate enquiry.");
      } else {
        setReference(data.reference);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (reference) {
    return (
      <div className="rounded-2xl border border-[#D4AF37]/40 bg-[#141418] p-8 text-[#F8F5EE]">
        <CheckCircle2 className="h-10 w-10 text-[#D4AF37]" />
        <h3 className="mt-4 font-editorial text-3xl text-[#F8F5EE]">
          Corporate Enquiry Logged
        </h3>
        <p className="mt-2 text-sm text-[#F8F5EE]/75">
          Reference Number:{" "}
          <span className="font-semibold text-[#D4AF37]">{reference}</span>
        </p>
        <p className="mt-4 text-sm leading-relaxed text-[#F8F5EE]/75">
          Thank you, {contactName}. Our B2B accounts desk has received your brief
          for {companyName || "your organisation"} and will respond with a
          tailored GBP proposal and compliance pack within one working day.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-[#D4AF37]/25 bg-[#141418] p-6 sm:p-8 text-[#F8F5EE]"
    >
      <input
        type="text"
        name="website"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="corp-company"
            className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[#F8F5EE]/70"
          >
            Company / Organisation *
          </label>
          <input
            id="corp-company"
            name="companyName"
            required
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="e.g. Acme UK Holdings Ltd"
            className="min-h-[46px] w-full rounded-lg border border-white/15 bg-[#0B0B0D] px-3.5 text-sm text-[#F8F5EE] focus:border-[#D4AF37] focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="corp-contact"
            className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[#F8F5EE]/70"
          >
            Contact Person *
          </label>
          <input
            id="corp-contact"
            name="contactName"
            required
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
            placeholder="Full name"
            className="min-h-[46px] w-full rounded-lg border border-white/15 bg-[#0B0B0D] px-3.5 text-sm text-[#F8F5EE] focus:border-[#D4AF37] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="corp-email"
            className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[#F8F5EE]/70"
          >
            Business Email *
          </label>
          <input
            id="corp-email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.co.uk"
            className="min-h-[46px] w-full rounded-lg border border-white/15 bg-[#0B0B0D] px-3.5 text-sm text-[#F8F5EE] focus:border-[#D4AF37] focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="corp-phone"
            className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[#F8F5EE]/70"
          >
            UK Phone Number *
          </label>
          <input
            id="corp-phone"
            name="phone"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+44 20 7946 0000"
            className="min-h-[46px] w-full rounded-lg border border-white/15 bg-[#0B0B0D] px-3.5 text-sm text-[#F8F5EE] focus:border-[#D4AF37] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[#F8F5EE]/70">
            Event City / Venue *
          </label>
          <input
            required
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g. Canary Wharf, London"
            className="min-h-[46px] w-full rounded-lg border border-white/15 bg-[#0B0B0D] px-3.5 text-sm text-[#F8F5EE] focus:border-[#D4AF37] focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[#F8F5EE]/70">
            UK Postcode
          </label>
          <input
            value={postcode}
            onChange={(e) => setPostcode(e.target.value)}
            placeholder="e.g. E14 5AB"
            className="min-h-[46px] w-full rounded-lg border border-white/15 bg-[#0B0B0D] px-3.5 text-sm uppercase text-[#F8F5EE] focus:border-[#D4AF37] focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[#F8F5EE]/70">
            Event Date *
          </label>
          <input
            type="date"
            required
            value={eventDate}
            onChange={(e) => setEventDate(e.target.value)}
            className="min-h-[46px] w-full rounded-lg border border-white/15 bg-[#0B0B0D] px-3.5 text-sm text-[#F8F5EE] focus:border-[#D4AF37] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[#F8F5EE]/70">
          Expected Attendance
        </label>
        <input
          value={guestCount}
          onChange={(e) => setGuestCount(e.target.value)}
          placeholder="e.g. 150 delegates"
          className="min-h-[46px] w-full rounded-lg border border-white/15 bg-[#0B0B0D] px-3.5 text-sm text-[#F8F5EE] focus:border-[#D4AF37] focus:outline-none"
        />
      </div>

      <div>
        <label className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[#F8F5EE]/70">
          Event Brief &amp; Requirements *
        </label>
        <textarea
          required
          rows={4}
          value={requirements}
          onChange={(e) => setRequirements(e.target.value)}
          placeholder="Tell us about your programme, workshop goals, AV setup, or preferred performance format..."
          className="w-full rounded-lg border border-white/15 bg-[#0B0B0D] p-3.5 text-sm text-[#F8F5EE] focus:border-[#D4AF37] focus:outline-none"
        />
      </div>

      <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-white/10 bg-[#0B0B0D]/60 p-3.5 text-sm text-[#F8F5EE]/80">
        <input
          type="checkbox"
          checked={partnershipInterest}
          onChange={(e) => setPartnershipInterest(e.target.checked)}
          className="mt-1 h-4 w-4 accent-[#D4AF37]"
        />
        <span>
          We are interested in an ongoing{" "}
          <strong className="text-[#D4AF37]">
            Corporate or Agency Partnership
          </strong>{" "}
          for recurring events, DEI programmes, or preferred supplier status.
        </span>
      </label>

      {error && (
        <p className="rounded-lg border border-red-400/30 bg-red-950/40 px-4 py-2.5 text-xs text-red-200">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#D4AF37] px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#0B0B0D] transition-colors hover:bg-[#e5c458] disabled:opacity-60"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Submitting Enquiry...
          </>
        ) : (
          <>
            Submit Corporate Enquiry
            <ArrowUpRight className="h-4 w-4" />
          </>
        )}
      </button>
    </form>
  );
}
