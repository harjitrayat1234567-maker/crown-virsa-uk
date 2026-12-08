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
  "Luxury Wedding / Reception",
  "Baraat / Morning Ceremony",
  "Mehndi / Sangeet Evening",
  "Corporate Gala / Awards Dinner",
  "Corporate Team-Building Workshop",
  "Diwali / Cultural Celebration",
  "University / School Event",
  "Private Milestone Celebration",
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
      ? "Luxury Wedding / Reception"
      : ""
  );
  const [eventDate, setEventDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("Evening (18:00 – 23:00)");
  const [location, setLocation] = useState(initialLocation || "");
  const [postcode, setPostcode] = useState("");
  const [guestCount, setGuestCount] = useState("");
  const [budgetGbp, setBudgetGbp] = useState("£1,000 – £2,000");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [requirements, setRequirements] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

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
      <div className="rounded-2xl border border-[#D4AF37]/40 bg-[#141418] p-8 sm:p-10 text-[#F8F5EE]">
        <CheckCircle2 className="h-12 w-12 text-[#D4AF37]" />
        <p className="eyebrow mt-5 text-[#D4AF37]">Enquiry Received</p>
        <h2 className="display-section mt-2 text-[#F8F5EE]">
          Thank You, {contactName}
        </h2>
        <div className="mt-6 rounded-xl border border-white/10 bg-[#0B0B0D] p-5">
          <p className="text-xs uppercase tracking-[0.18em] text-[#F8F5EE]/60">
            Unique Enquiry Reference
          </p>
          <p className="mt-1 font-editorial text-3xl text-[#D4AF37]">
            {confirmation.reference}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#F8F5EE]/80">
            {confirmation.acknowledgementNote}
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 text-sm text-[#F8F5EE]/75 sm:grid-cols-2">
          <p>
            <strong className="text-[#F8F5EE]">Services:</strong>{" "}
            {selectedServices.join(", ")}
          </p>
          <p>
            <strong className="text-[#F8F5EE]">Event Date:</strong>{" "}
            {formatUkDate(eventDate)}
          </p>
          <p>
            <strong className="text-[#F8F5EE]">Location:</strong> {location} (
            {postcode.toUpperCase()})
          </p>
          <p>
            <strong className="text-[#F8F5EE]">Status:</strong> New Enquiry
            (Provisional)
          </p>
        </div>

        <div className="mt-8">
          <Link
            href="/"
            className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#D4AF37] px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B0B0D]"
          >
            Return to Homepage
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#141418] p-6 sm:p-10 text-[#F8F5EE]">
      {/* Honeypot */}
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

      {/* Step Progress */}
      <div className="mb-8">
        <div className="flex items-center justify-between text-xs uppercase tracking-[0.18em] text-[#D4AF37]">
          <span>Step {step} of 7</span>
          <span>UK Booking Enquiry</span>
        </div>
        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full bg-[#D4AF37] transition-all duration-300"
            style={{ width: `${(step / 7) * 100}%` }}
          />
        </div>
      </div>

      {/* Step 1: Services (Multi-select) */}
      {step === 1 && (
        <div>
          <h2 className="font-editorial text-3xl text-[#F8F5EE]">
            Select Your Entertainment Services
          </h2>
          <p className="mt-2 text-sm text-[#F8F5EE]/70">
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
                      ? "border-[#D4AF37] bg-[#D4AF37]/15 text-[#F8F5EE]"
                      : "border-white/12 bg-[#0B0B0D]/70 text-[#F8F5EE]/80 hover:border-[#D4AF37]/45"
                  }`}
                >
                  <div>
                    <p className="font-editorial text-xl">{srv.title}</p>
                    <p className="text-xs text-[#F8F5EE]/60">{srv.shortTitle}</p>
                  </div>
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                      checked
                        ? "border-[#D4AF37] bg-[#D4AF37] text-[#0B0B0D]"
                        : "border-white/30"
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

      {/* Step 2: Event Type */}
      {step === 2 && (
        <div>
          <h2 className="font-editorial text-3xl text-[#F8F5EE]">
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
                  className={`min-h-[54px] rounded-xl border px-4 py-3 text-left text-sm transition-all ${
                    active
                      ? "border-[#D4AF37] bg-[#D4AF37]/15 text-[#F8F5EE]"
                      : "border-white/12 bg-[#0B0B0D]/70 text-[#F8F5EE]/80 hover:border-[#D4AF37]/45"
                  }`}
                >
                  {type}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Step 3: Event Date & Preferred Time */}
      {step === 3 && (
        <div className="space-y-5">
          <h2 className="font-editorial text-3xl text-[#F8F5EE]">
            Event Date &amp; Preferred Time
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[#F8F5EE]/70">
                Event Date *
              </label>
              <input
                type="date"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                className="min-h-[48px] w-full rounded-lg border border-white/15 bg-[#0B0B0D] px-4 text-sm text-[#F8F5EE] focus:border-[#D4AF37] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[#F8F5EE]/70">
                Preferred Time Window
              </label>
              <select
                value={preferredTime}
                onChange={(e) => setPreferredTime(e.target.value)}
                className="min-h-[48px] w-full rounded-lg border border-white/15 bg-[#0B0B0D] px-4 text-sm text-[#F8F5EE] focus:border-[#D4AF37] focus:outline-none"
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

      {/* Step 4: Location & UK Postcode */}
      {step === 4 && (
        <div className="space-y-5">
          <h2 className="font-editorial text-3xl text-[#F8F5EE]">
            Event Location &amp; UK Postcode
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[#F8F5EE]/70">
                City &amp; Venue Name *
              </label>
              <input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Claridge's, Mayfair, London"
                className="min-h-[48px] w-full rounded-lg border border-white/15 bg-[#0B0B0D] px-4 text-sm text-[#F8F5EE] focus:border-[#D4AF37] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[#F8F5EE]/70">
                UK Postcode *
              </label>
              <input
                value={postcode}
                onChange={(e) => setPostcode(e.target.value)}
                placeholder="e.g. W1K 4HR"
                className="min-h-[48px] w-full rounded-lg border border-white/15 bg-[#0B0B0D] px-4 text-sm uppercase text-[#F8F5EE] focus:border-[#D4AF37] focus:outline-none"
              />
            </div>
          </div>
        </div>
      )}

      {/* Step 5: Guest Count & Budget in GBP */}
      {step === 5 && (
        <div className="space-y-5">
          <h2 className="font-editorial text-3xl text-[#F8F5EE]">
            Expected Attendance &amp; Estimated Budget (GBP)
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[#F8F5EE]/70">
                Expected Guest Count *
              </label>
              <input
                value={guestCount}
                onChange={(e) => setGuestCount(e.target.value)}
                placeholder="e.g. 250 guests"
                className="min-h-[48px] w-full rounded-lg border border-white/15 bg-[#0B0B0D] px-4 text-sm text-[#F8F5EE] focus:border-[#D4AF37] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[#F8F5EE]/70">
                Estimated Budget (GBP)
              </label>
              <select
                value={budgetGbp}
                onChange={(e) => setBudgetGbp(e.target.value)}
                className="min-h-[48px] w-full rounded-lg border border-white/15 bg-[#0B0B0D] px-4 text-sm text-[#F8F5EE] focus:border-[#D4AF37] focus:outline-none"
              >
                {BUDGET_OPTIONS.map((opt) => (
                  <option key={opt}>{opt}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Step 6: Contact Details & Requirements */}
      {step === 6 && (
        <div className="space-y-4">
          <h2 className="font-editorial text-3xl text-[#F8F5EE]">
            Your Contact Details
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[#F8F5EE]/70">
                Full Name *
              </label>
              <input
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                placeholder="Your full name"
                className="min-h-[48px] w-full rounded-lg border border-white/15 bg-[#0B0B0D] px-4 text-sm text-[#F8F5EE] focus:border-[#D4AF37] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[#F8F5EE]/70">
                Company / Family Name (Optional)
              </label>
              <input
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="Organisation or family name"
                className="min-h-[48px] w-full rounded-lg border border-white/15 bg-[#0B0B0D] px-4 text-sm text-[#F8F5EE] focus:border-[#D4AF37] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[#F8F5EE]/70">
                Email Address *
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.co.uk"
                className="min-h-[48px] w-full rounded-lg border border-white/15 bg-[#0B0B0D] px-4 text-sm text-[#F8F5EE] focus:border-[#D4AF37] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[#F8F5EE]/70">
                UK Phone Number *
              </label>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 07700 900000 or +44 20 7946 0000"
                className="min-h-[48px] w-full rounded-lg border border-white/15 bg-[#0B0B0D] px-4 text-sm text-[#F8F5EE] focus:border-[#D4AF37] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[#F8F5EE]/70">
              Additional Requirements
            </label>
            <textarea
              rows={3}
              value={requirements}
              onChange={(e) => setRequirements(e.target.value)}
              placeholder="Wardrobe preferences, song requests, sound limiters, or schedule notes..."
              className="w-full rounded-lg border border-white/15 bg-[#0B0B0D] p-3.5 text-sm text-[#F8F5EE] focus:border-[#D4AF37] focus:outline-none"
            />
          </div>
        </div>
      )}

      {/* Step 7: Review & Submit */}
      {step === 7 && (
        <div className="space-y-5">
          <h2 className="font-editorial text-3xl text-[#F8F5EE]">
            Review Your Enquiry
          </h2>
          <div className="space-y-3 rounded-xl border border-white/10 bg-[#0B0B0D] p-5 text-sm">
            <p>
              <strong className="text-[#D4AF37]">Services:</strong>{" "}
              {selectedServices.join(", ")}
            </p>
            <p>
              <strong className="text-[#D4AF37]">Event Type:</strong> {eventType}
            </p>
            <p>
              <strong className="text-[#D4AF37]">Date &amp; Time:</strong>{" "}
              {formatUkDate(eventDate)} • {preferredTime}
            </p>
            <p>
              <strong className="text-[#D4AF37]">Location:</strong> {location} (
              {postcode.toUpperCase()})
            </p>
            <p>
              <strong className="text-[#D4AF37]">Attendance &amp; Budget:</strong>{" "}
              {guestCount} • {budgetGbp}
            </p>
            <p>
              <strong className="text-[#D4AF37]">Contact:</strong> {contactName} •{" "}
              {email} • {phone}
            </p>
            {requirements && (
              <p>
                <strong className="text-[#D4AF37]">Notes:</strong> {requirements}
              </p>
            )}
          </div>
          <p className="flex items-start gap-2 text-xs text-[#F8F5EE]/65">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
            Submitting an enquiry checks genuine availability and does not
            constitute a confirmed booking until agreed in writing.
          </p>
        </div>
      )}

      {error && (
        <p className="mt-5 rounded-lg border border-red-400/35 bg-red-950/40 px-4 py-2.5 text-xs text-red-200">
          {error}
        </p>
      )}

      {/* Navigation Buttons */}
      <div className="mt-8 flex items-center justify-between gap-4 border-t border-white/10 pt-6">
        {step > 1 ? (
          <button
            type="button"
            onClick={prevStep}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F8F5EE] hover:border-[#D4AF37]"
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
            className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#D4AF37] px-7 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B0B0D] hover:bg-[#e5c458]"
          >
            Continue
            <ArrowRight className="h-4 w-4" />
          </button>
        ) : (
          <button
            type="button"
            disabled={submitting}
            onClick={handleSubmit}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#D4AF37] px-8 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#0B0B0D] hover:bg-[#e5c458] disabled:opacity-60"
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
