"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import { ServiceItem } from "@/types";
import {
  formatUkDate,
  isValidEmail,
  isValidUkPhone,
  isValidUkPostcode,
} from "@/lib/validation";

interface BookingWizardProps {
  services: ServiceItem[];
  initialServiceSlug?: string;
  initialType?: string;
  initialLocation?: string;
}

const EVENT_TYPES = [
  "Wedding Reception",
  "Baraat / Morning Ceremony",
  "Mehndi / Sangeet Evening",
  "Corporate Gala / Awards Dinner",
  "Corporate Team-Building Workshop",
  "Diwali / Cultural Celebration",
  "University / School Event",
  "Private Celebration",
];

const BUDGET_OPTIONS = [
  "£500 – £1,000",
  "£1,000 – £2,000",
  "£2,000 – £4,000",
  "£4,000 – £7,500",
  "£7,500+",
  "Request Bespoke Quotation",
];

export function BookingWizard({
  services,
  initialServiceSlug,
  initialType,
  initialLocation,
}: BookingWizardProps) {
  const preselectedService = services.find((s) => s.slug === initialServiceSlug);

  const [step, setStep] = useState(1);
  const [selectedServices, setSelectedServices] = useState<string[]>(
    preselectedService ? [preselectedService.title] : []
  );
  const [eventType, setEventType] = useState(
    initialType === "corporate"
      ? "Corporate Gala / Awards Dinner"
      : initialType === "wedding"
      ? "Wedding Reception"
      : ""
  );
  const [eventDate, setEventDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("Evening (18:00 – 23:00)");
  const [location, setLocation] = useState(initialLocation || "");
  const [postcode, setPostcode] = useState("");
  const [guestCount, setGuestCount] = useState("");
  const [budgetGbp, setBudgetGbp] = useState("Request Bespoke Quotation");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [requirements, setRequirements] = useState("");
  const [website, setWebsite] = useState("");

  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<{
    reference: string;
    acknowledgementNote: string;
  } | null>(null);

  const toggleService = (title: string) => {
    setSelectedServices((prev) =>
      prev.includes(title) ? prev.filter((s) => s !== title) : [...prev, title]
    );
  };

  const validateStep = (currentStep: number): boolean => {
    setError("");
    if (currentStep === 1 && selectedServices.length === 0) {
      setError("Please select at least one entertainment service.");
      return false;
    }
    if (currentStep === 2 && !eventType) {
      setError("Please choose your event type.");
      return false;
    }
    if (currentStep === 3 && !eventDate) {
      setError("Please select your preferred event date.");
      return false;
    }
    if (currentStep === 4) {
      if (!location.trim()) {
        setError("Please enter your event city or venue name.");
        return false;
      }
      if (!postcode.trim() || !isValidUkPostcode(postcode)) {
        setError("Please enter a valid UK postcode (e.g. SW1A 1AA).");
        return false;
      }
    }
    if (currentStep === 5 && !guestCount.trim()) {
      setError("Please enter your approximate guest count.");
      return false;
    }
    if (currentStep === 6) {
      if (!contactName.trim()) {
        setError("Please enter your full name.");
        return false;
      }
      if (!isValidEmail(email)) {
        setError("Please enter a valid email address.");
        return false;
      }
      if (!isValidUkPhone(phone)) {
        setError(
          "Please enter a valid UK phone number (starting with 0 or +44)."
        );
        return false;
      }
    }
    return true;
  };

  const nextStep = () => {
    if (validateStep(step)) {
      setStep((s) => Math.min(7, s + 1));
    }
  };

  const prevStep = () => {
    setError("");
    setStep((s) => Math.max(1, s - 1));
  };

  async function handleSubmit() {
    setError("");
    setSubmitting(true);
    const kind =
      eventType.toLowerCase().includes("corporate") ||
      eventType.toLowerCase().includes("university")
        ? "corporate"
        : eventType.toLowerCase().includes("wedding") ||
          eventType.toLowerCase().includes("baraat") ||
          eventType.toLowerCase().includes("sangeet")
        ? "wedding"
        : "general";

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind,
          services: selectedServices,
          eventType,
          eventDate,
          preferredTime,
          location,
          postcode: postcode.toUpperCase(),
          guestCount,
          budgetGbp,
          contactName,
          email,
          phone,
          companyName: companyName || undefined,
          requirements,
          website,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to submit enquiry.");
      } else {
        setConfirmation({
          reference: data.reference,
          acknowledgementNote: data.acknowledgementNote,
        });
      }
    } catch {
      setError("Network error while submitting enquiry.");
    } finally {
      setSubmitting(false);
    }
  }

  if (confirmation) {
    return (
      <div className="rounded-2xl border border-[#B39765]/40 bg-[#171513] p-8 text-[#F6F1E7] sm:p-10 editorial-shadow">
        <CheckCircle2 className="h-12 w-12 text-[#C8A45D]" />
        <p className="eyebrow mt-5">Enquiry Received</p>
        <h2 className="display-section mt-2 text-[#F6F1E7]">
          Thank You, {contactName}
        </h2>
        <div className="mt-6 rounded-xl border border-white/10 bg-[#171513] p-5">
          <p className="text-xs font-medium text-[#F6F1E7]/75">
            Unique Enquiry Reference
          </p>
          <p className="mt-1 font-editorial text-3xl text-[#C8A45D]">
            {confirmation.reference}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#F6F1E7]/75">
            {confirmation.acknowledgementNote}
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 text-sm text-[#F6F1E7]/75 sm:grid-cols-2">
          <p>
            <strong className="text-[#F6F1E7]">Services:</strong>{" "}
            {selectedServices.join(", ")}
          </p>
          <p>
            <strong className="text-[#F6F1E7]">Event Date:</strong>{" "}
            {formatUkDate(eventDate)}
          </p>
          <p>
            <strong className="text-[#F6F1E7]">Location:</strong> {location} (
            {postcode.toUpperCase()})
          </p>
          <p>
            <strong className="text-[#F6F1E7]">Status:</strong> New Enquiry
            (Provisional)
          </p>
        </div>

        <div className="mt-8">
          <Link
            href="/"
            className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#252525] px-7 py-3 text-xs font-semibold text-[#FAF7F0]"
          >
            Return to Homepage
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-[#171513] p-6 text-[#F6F1E7] sm:p-10 editorial-shadow">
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

      <div className="mb-8">
        <div className="flex items-center justify-between text-xs font-semibold text-[#C8A45D]">
          <span>Step {step} of 7</span>
          <span>UK Booking Enquiry</span>
        </div>
        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#252525]/10">
          <div
            className="h-full bg-[#722F37] transition-all duration-300"
            style={{ width: `${(step / 7) * 100}%` }}
          />
        </div>
      </div>

      {step === 1 && (
        <div>
          <h2 className="font-editorial text-3xl text-[#F6F1E7]">
            Select Your Entertainment Services
          </h2>
          <p className="mt-2 text-sm text-[#F6F1E7]/75">
            You may select multiple services for the same event.
          </p>
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {services.map((srv) => {
              const checked = selectedServices.includes(srv.title);
              return (
                <button
                  key={srv.slug}
                  type="button"
                  onClick={() => toggleService(srv.title)}
                  className={`flex min-h-[64px] items-center justify-between gap-3 rounded-xl border p-4 text-left transition-all ${
                    checked
                      ? "border-[#722F37] bg-[#171513] text-[#F6F1E7]"
                      : "border-white/10 bg-[#171513]/70 text-[#F6F1E7] hover:border-[#B39765]"
                  }`}
                >
                  <div>
                    <p className="font-editorial text-xl">{srv.title}</p>
                    <p className="text-xs text-[#F6F1E7]/75">{srv.shortTitle}</p>
                  </div>
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                      checked
                        ? "border-[#722F37] bg-[#722F37] text-[#FAF7F0]"
                        : "border-[#252525]/25"
                    }`}
                  >
                    {checked && <CheckCircle2 className="h-4 w-4" />}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {step === 2 && (
        <div>
          <h2 className="font-editorial text-3xl text-[#F6F1E7]">
            What Type of Event Are You Hosting?
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {EVENT_TYPES.map((type) => {
              const active = eventType === type;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => setEventType(type)}
                  className={`min-h-[54px] rounded-xl border px-4 py-3 text-left text-sm font-medium transition-all ${
                    active
                      ? "border-[#722F37] bg-[#171513] text-[#C8A45D]"
                      : "border-white/10 bg-[#171513]/70 text-[#F6F1E7] hover:border-[#B39765]"
                  }`}
                >
                  {type}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-5">
          <h2 className="font-editorial text-3xl text-[#F6F1E7]">
            Event Date &amp; Preferred Time
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#F6F1E7]/75">
                Event Date *
              </label>
              <input
                type="date"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                className="min-h-[48px] w-full rounded-lg border border-white/15 bg-[#0E0D0C] px-4 text-sm text-[#F6F1E7] focus:border-[#722F37] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#F6F1E7]/75">
                Preferred Time Window
              </label>
              <select
                value={preferredTime}
                onChange={(e) => setPreferredTime(e.target.value)}
                className="min-h-[48px] w-full rounded-lg border border-white/15 bg-[#0E0D0C] px-4 text-sm text-[#F6F1E7] focus:border-[#722F37] focus:outline-none"
              >
                <option>Morning (08:00 – 12:00)</option>
                <option>Afternoon (12:00 – 17:00)</option>
                <option>Evening (18:00 – 23:00)</option>
                <option>Full Day Programme</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="space-y-5">
          <h2 className="font-editorial text-3xl text-[#F6F1E7]">
            Event Location &amp; UK Postcode
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#F6F1E7]/75">
                City &amp; Venue Name *
              </label>
              <input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Derby / London"
                className="min-h-[48px] w-full rounded-lg border border-white/15 bg-[#0E0D0C] px-4 text-sm text-[#F6F1E7] focus:border-[#722F37] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#F6F1E7]/75">
                UK Postcode *
              </label>
              <input
                value={postcode}
                onChange={(e) => setPostcode(e.target.value)}
                placeholder="e.g. SW1A 1AA"
                className="min-h-[48px] w-full rounded-lg border border-white/15 bg-[#0E0D0C] px-4 text-sm uppercase text-[#F6F1E7] focus:border-[#722F37] focus:outline-none"
              />
            </div>
          </div>
        </div>
      )}

      {step === 5 && (
        <div className="space-y-5">
          <h2 className="font-editorial text-3xl text-[#F6F1E7]">
            Expected Attendance &amp; Estimated Budget (GBP)
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#F6F1E7]/75">
                Expected Guest Count *
              </label>
              <input
                value={guestCount}
                onChange={(e) => setGuestCount(e.target.value)}
                placeholder="e.g. 200 guests"
                className="min-h-[48px] w-full rounded-lg border border-white/15 bg-[#0E0D0C] px-4 text-sm text-[#F6F1E7] focus:border-[#722F37] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#F6F1E7]/75">
                Estimated Budget (GBP)
              </label>
              <select
                value={budgetGbp}
                onChange={(e) => setBudgetGbp(e.target.value)}
                className="min-h-[48px] w-full rounded-lg border border-white/15 bg-[#0E0D0C] px-4 text-sm text-[#F6F1E7] focus:border-[#722F37] focus:outline-none"
              >
                {BUDGET_OPTIONS.map((opt) => (
                  <option key={opt}>{opt}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}

      {step === 6 && (
        <div className="space-y-4">
          <h2 className="font-editorial text-3xl text-[#F6F1E7]">
            Your Contact Details
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#F6F1E7]/75">
                Full Name *
              </label>
              <input
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                placeholder="Your full name"
                className="min-h-[48px] w-full rounded-lg border border-white/15 bg-[#0E0D0C] px-4 text-sm text-[#F6F1E7] focus:border-[#722F37] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#F6F1E7]/75">
                Company / Family Name (Optional)
              </label>
              <input
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="Organisation or family name"
                className="min-h-[48px] w-full rounded-lg border border-white/15 bg-[#0E0D0C] px-4 text-sm text-[#F6F1E7] focus:border-[#722F37] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#F6F1E7]/75">
                Email Address *
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.co.uk"
                className="min-h-[48px] w-full rounded-lg border border-white/15 bg-[#0E0D0C] px-4 text-sm text-[#F6F1E7] focus:border-[#722F37] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#F6F1E7]/75">
                UK Phone Number *
              </label>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. +44 7411 496767"
                className="min-h-[48px] w-full rounded-lg border border-white/15 bg-[#0E0D0C] px-4 text-sm text-[#F6F1E7] focus:border-[#722F37] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#F6F1E7]/75">
              Additional Requirements
            </label>
            <textarea
              rows={3}
              value={requirements}
              onChange={(e) => setRequirements(e.target.value)}
              placeholder="Performance timings, music notes, or venue details..."
              className="w-full rounded-lg border border-white/15 bg-[#0E0D0C] p-3.5 text-sm text-[#F6F1E7] focus:border-[#722F37] focus:outline-none"
            />
          </div>
        </div>
      )}

      {step === 7 && (
        <div className="space-y-5">
          <h2 className="font-editorial text-3xl text-[#F6F1E7]">
            Review Your Enquiry
          </h2>
          <div className="space-y-2.5 rounded-xl border border-white/10 bg-[#171513] p-5 text-sm text-[#F6F1E7]">
            <p>
              <strong className="text-[#C8A45D]">Services:</strong>{" "}
              {selectedServices.join(", ")}
            </p>
            <p>
              <strong className="text-[#C8A45D]">Event Type:</strong> {eventType}
            </p>
            <p>
              <strong className="text-[#C8A45D]">Date &amp; Time:</strong>{" "}
              {formatUkDate(eventDate)} &bull; {preferredTime}
            </p>
            <p>
              <strong className="text-[#C8A45D]">Location:</strong> {location} (
              {postcode.toUpperCase()})
            </p>
            <p>
              <strong className="text-[#C8A45D]">Attendance &amp; Budget:</strong>{" "}
              {guestCount} &bull; {budgetGbp}
            </p>
            <p>
              <strong className="text-[#C8A45D]">Contact:</strong> {contactName}{" "}
              &bull; {email} &bull; {phone}
            </p>
            {requirements && (
              <p>
                <strong className="text-[#C8A45D]">Notes:</strong> {requirements}
              </p>
            )}
          </div>
          <p className="flex items-start gap-2 text-xs text-[#F6F1E7]/75">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A45D]" />
            Submitting an enquiry checks genuine availability and does not
            constitute a confirmed booking until agreed directly.
          </p>
        </div>
      )}

      {error && (
        <p className="mt-5 rounded-lg border border-red-300 bg-red-50 px-4 py-2.5 text-xs text-red-800">
          {error}
        </p>
      )}

      <div className="mt-8 flex items-center justify-between gap-4 border-t border-white/10 pt-6">
        {step > 1 ? (
          <button
            type="button"
            onClick={prevStep}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/15 bg-[#171513] px-5 py-2.5 text-xs font-semibold text-[#F6F1E7] hover:border-[#722F37]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>
        ) : (
          <div />
        )}

        {step < 7 ? (
          <button
            type="button"
            onClick={nextStep}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#252525] px-7 py-2.5 text-xs font-semibold text-[#FAF7F0] hover:bg-[#722F37]"
          >
            Continue
            <ArrowRight className="h-4 w-4" />
          </button>
        ) : (
          <button
            type="button"
            disabled={submitting}
            onClick={handleSubmit}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#722F37] px-8 py-3 text-xs font-semibold text-[#FAF7F0] hover:bg-[#252525] disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                Submit Booking Enquiry
                <CheckCircle2 className="h-4 w-4" />
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
