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
  const [website, setWebsite] = useState("");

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
      <div className="rounded-2xl border border-[#B39765]/40 bg-[#171513] p-8 text-[#F6F1E7]">
        <CheckCircle2 className="h-10 w-10 text-[#C8A45D]" />
        <h3 className="mt-4 font-editorial text-3xl text-[#F6F1E7]">
          Corporate Enquiry Logged
        </h3>
        <p className="mt-2 text-sm text-[#F6F1E7]/75">
          Reference Number:{" "}
          <span className="font-semibold text-[#C8A45D]">{reference}</span>
        </p>
        <p className="mt-4 text-sm leading-relaxed text-[#F6F1E7]/75">
          Thank you, {contactName}. We have received your corporate enquiry for{" "}
          {companyName || "your organisation"} and will respond promptly with
          availability and a tailored GBP quotation.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-white/10 bg-[#171513] p-6 text-[#F6F1E7] sm:p-8 editorial-shadow"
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
            className="mb-1.5 block text-xs font-medium text-[#F6F1E7]/75"
          >
            Company / Organisation *
          </label>
          <input
            id="corp-company"
            name="companyName"
            required
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="e.g. Acme UK Ltd"
            className="min-h-[46px] w-full rounded-lg border border-white/15 bg-[#0E0D0C] px-3.5 text-sm text-[#F6F1E7] focus:border-[#722F37] focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="corp-contact"
            className="mb-1.5 block text-xs font-medium text-[#F6F1E7]/75"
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
            className="min-h-[46px] w-full rounded-lg border border-white/15 bg-[#0E0D0C] px-3.5 text-sm text-[#F6F1E7] focus:border-[#722F37] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="corp-email"
            className="mb-1.5 block text-xs font-medium text-[#F6F1E7]/75"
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
            className="min-h-[46px] w-full rounded-lg border border-white/15 bg-[#0E0D0C] px-3.5 text-sm text-[#F6F1E7] focus:border-[#722F37] focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="corp-phone"
            className="mb-1.5 block text-xs font-medium text-[#F6F1E7]/75"
          >
            UK Phone Number *
          </label>
          <input
            id="corp-phone"
            name="phone"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+44 7411 496767"
            className="min-h-[46px] w-full rounded-lg border border-white/15 bg-[#0E0D0C] px-3.5 text-sm text-[#F6F1E7] focus:border-[#722F37] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label
            htmlFor="corp-location"
            className="mb-1.5 block text-xs font-medium text-[#F6F1E7]/75"
          >
            Event City / Venue *
          </label>
          <input
            id="corp-location"
            name="location"
            required
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g. London"
            className="min-h-[46px] w-full rounded-lg border border-white/15 bg-[#0E0D0C] px-3.5 text-sm text-[#F6F1E7] focus:border-[#722F37] focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="corp-postcode"
            className="mb-1.5 block text-xs font-medium text-[#F6F1E7]/75"
          >
            UK Postcode
          </label>
          <input
            id="corp-postcode"
            name="postcode"
            value={postcode}
            onChange={(e) => setPostcode(e.target.value)}
            placeholder="e.g. E14 5AB"
            className="min-h-[46px] w-full rounded-lg border border-white/15 bg-[#0E0D0C] px-3.5 text-sm uppercase text-[#F6F1E7] focus:border-[#722F37] focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="corp-date"
            className="mb-1.5 block text-xs font-medium text-[#F6F1E7]/75"
          >
            Event Date *
          </label>
          <input
            id="corp-date"
            name="eventDate"
            type="date"
            required
            value={eventDate}
            onChange={(e) => setEventDate(e.target.value)}
            className="min-h-[46px] w-full rounded-lg border border-white/15 bg-[#0E0D0C] px-3.5 text-sm text-[#F6F1E7] focus:border-[#722F37] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="corp-guests"
          className="mb-1.5 block text-xs font-medium text-[#F6F1E7]/75"
        >
          Expected Attendance
        </label>
        <input
          id="corp-guests"
          name="guestCount"
          value={guestCount}
          onChange={(e) => setGuestCount(e.target.value)}
          placeholder="e.g. 120 delegates"
          className="min-h-[46px] w-full rounded-lg border border-white/15 bg-[#0E0D0C] px-3.5 text-sm text-[#F6F1E7] focus:border-[#722F37] focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="corp-req"
          className="mb-1.5 block text-xs font-medium text-[#F6F1E7]/75"
        >
          Event Brief &amp; Requirements *
        </label>
        <textarea
          id="corp-req"
          name="requirements"
          required
          rows={4}
          value={requirements}
          onChange={(e) => setRequirements(e.target.value)}
          placeholder="Share your workplace celebration, workshop objectives, or preferred performance format..."
          className="w-full rounded-lg border border-white/15 bg-[#0E0D0C] p-3.5 text-sm text-[#F6F1E7] focus:border-[#722F37] focus:outline-none"
        />
      </div>

      <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-white/10 bg-[#171513] p-3.5 text-sm text-[#F6F1E7]">
        <input
          type="checkbox"
          checked={partnershipInterest}
          onChange={(e) => setPartnershipInterest(e.target.checked)}
          className="mt-1 h-4 w-4 accent-[#722F37]"
        />
        <span>
          Interested in an ongoing{" "}
          <strong className="text-[#C8A45D]">
            Corporate or Agency Partnership
          </strong>{" "}
          for recurring workplace celebrations or workshops.
        </span>
      </label>

      {error && (
        <p className="rounded-lg border border-red-300 bg-red-50 px-4 py-2.5 text-xs text-red-800">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#252525] px-7 py-3 text-xs font-semibold text-[#FAF7F0] transition-colors hover:bg-[#722F37] disabled:opacity-60"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Submitting...
          </>
        ) : (
          <>
            Request a Corporate Quote
            <ArrowUpRight className="h-4 w-4" />
          </>
        )}
      </button>
    </form>
  );
}
