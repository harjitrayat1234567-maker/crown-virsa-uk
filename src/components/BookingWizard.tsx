"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Calendar as CalendarIcon,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Loader2,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { ServiceItem } from "@/types";
import { formatUkDate, isValidEmail, isValidUkPhone } from "@/lib/validation";

interface BookingWizardProps {
  services: ServiceItem[];
  whatsappNumber?: string;
  phone?: string;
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

const COUNTRY_CODES = [
  { code: "+44", label: "UK (+44)" },
  { code: "+91", label: "India (+91)" },
  { code: "+1", label: "US / Canada (+1)" },
  { code: "+61", label: "Australia (+61)" },
  { code: "+971", label: "UAE (+971)" },
];

const TIME_SLOTS = [
  { label: "08:00 – 09:00", tag: "Morning Arrival" },
  { label: "08:00 – 12:00", tag: "Morning Baraat" },
  { label: "12:00 – 17:00", tag: "Afternoon / Workshop" },
  { label: "17:00 – 20:00", tag: "Evening Entrance" },
  { label: "18:00 – 23:00", tag: "Evening Reception" },
  { label: "20:00 – 00:00", tag: "Night Showcase" },
  { label: "Full Day Programme (08:00 – 23:00)", tag: "All-Day Coverage" },
];

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function toIsoDate(year: number, month: number, day: number): string {
  const m = String(month + 1).padStart(2, "0");
  const d = String(day).padStart(2, "0");
  return `${year}-${m}-${d}`;
}

export function BookingWizard({
  services,
  whatsappNumber = "+44-7411496767",
  phone: agencyPhone = "+44-7411496767",
  initialServiceSlug,
  initialType,
  initialLocation,
}: BookingWizardProps) {
  const preselectedService = services.find((s) => s.slug === initialServiceSlug);

  const today = useMemo(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }, []);

  const [calMonth, setCalMonth] = useState(today.getMonth());
  const [calYear, setCalYear] = useState(today.getFullYear());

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
  const [contactName, setContactName] = useState("");
  const [countryCode, setCountryCode] = useState("+44");
  const [localPhone, setLocalPhone] = useState("");
  const [email, setEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [requirements, setRequirements] = useState("");

  const [eventDate, setEventDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("18:00 – 23:00");
  const [customTime, setCustomTime] = useState("");
  const [useCustomTime, setUseCustomTime] = useState(false);

  const [website, setWebsite] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<{
    reference: string;
    acknowledgementNote: string;
    waUrl: string;
  } | null>(null);

  const fullPhone = useMemo(() => {
    const cleanCode = countryCode.trim().startsWith("+")
      ? countryCode.trim()
      : `+${countryCode.trim()}`;
    const digitsOnly = localPhone.replace(/[^\d]/g, "").replace(/^0+/, "");
    return `${cleanCode}${digitsOnly}`;
  }, [countryCode, localPhone]);

  const activeTimeSlot = useCustomTime
    ? customTime.trim() || "Custom Time (To be confirmed)"
    : preferredTime;

  const isCurrentMonth =
    calYear === today.getFullYear() && calMonth === today.getMonth();

  const calendarDays = useMemo(() => {
    const firstOfMonth = new Date(calYear, calMonth, 1);
    const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
    const startOffset = (firstOfMonth.getDay() + 6) % 7;
    const cells: (number | null)[] = Array(startOffset).fill(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(d);
    return cells;
  }, [calMonth, calYear]);

  const prevMonth = () => {
    if (isCurrentMonth) return;
    if (calMonth === 0) {
      setCalMonth(11);
      setCalYear((y) => y - 1);
    } else {
      setCalMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (calMonth === 11) {
      setCalMonth(0);
      setCalYear((y) => y + 1);
    } else {
      setCalMonth((m) => m + 1);
    }
  };

  const toggleService = (title: string) => {
    setSelectedServices((prev) =>
      prev.includes(title) ? prev.filter((s) => s !== title) : [...prev, title]
    );
  };

  const buildWhatsAppUrl = (refCode: string) => {
    const cleanWa = (whatsappNumber || agencyPhone).replace(/[^\d]/g, "");
    const lines = [
      `Hello Punjab Bhangra Crew, I would like to submit a booking enquiry:`,
      ``,
      `Reference: ${refCode}`,
      `Name: ${contactName}`,
      `Phone: ${fullPhone}`,
      email ? `Email: ${email}` : null,
      companyName ? `Company / Family: ${companyName}` : null,
      `Services: ${selectedServices.join(", ")}`,
      initialLocation ? `City / Location: ${initialLocation}` : null,
      `Event Type: ${eventType}`,
      `Event Date: ${formatUkDate(eventDate)}`,
      `Time Slot: ${activeTimeSlot}`,
      requirements ? `Notes: ${requirements}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    return `https://wa.me/${cleanWa}?text=${encodeURIComponent(lines)}`;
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
    if (currentStep === 3) {
      if (!contactName.trim()) {
        setError("Please enter your full name.");
        return false;
      }
      if (!/^\+[1-9]\d{0,3}$/.test(countryCode.trim())) {
        setError("Please enter a valid country code starting with + (e.g. +44 or +91).");
        return false;
      }
      if (!isValidUkPhone(fullPhone)) {
        setError(
          `Please enter a valid phone number after ${countryCode} (for UK +44 enter 9–10 digits without leading 0, e.g. 7411496767).`
        );
        return false;
      }
      if (email.trim() && !isValidEmail(email)) {
        setError("Please enter a valid email address or leave it blank.");
        return false;
      }
    }
    if (currentStep === 4) {
      if (!eventDate) {
        setError("Please select an upcoming date from the calendar.");
        return false;
      }
      if (useCustomTime && !customTime.trim()) {
        setError("Please enter your custom time slot (e.g. 14:00 – 18:00).");
        return false;
      }
    }
    return true;
  };

  const nextStep = () => {
    if (validateStep(step)) {
      setStep((s) => Math.min(5, s + 1));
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
          preferredTime: activeTimeSlot,
          location: initialLocation || "UK Event",
          postcode: "",
          guestCount: "To be discussed",
          budgetGbp: "Direct Quote",
          contactName,
          email: email.trim(),
          phone: fullPhone,
          companyName: companyName || undefined,
          requirements,
          website,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to submit enquiry.");
      } else {
        const waUrl = buildWhatsAppUrl(data.reference);
        setConfirmation({
          reference: data.reference,
          acknowledgementNote: data.acknowledgementNote,
          waUrl,
        });
        const popup = window.open(waUrl, "_blank", "noopener,noreferrer");
        if (!popup) {
          window.location.assign(waUrl);
        }
      }
    } catch {
      setError("Network error while submitting enquiry.");
    } finally {
      setSubmitting(false);
    }
  }

  if (confirmation) {
    return (
      <div className="rounded-2xl border border-[#C8A45D]/40 bg-[#171513] p-8 text-[#F6F1E7] sm:p-10">
        <CheckCircle2 className="h-12 w-12 text-[#C8A45D]" />
        <p className="eyebrow mt-5 text-[#C8A45D]">Enquiry Ready</p>
        <h2 className="display-section mt-2 text-[#F6F1E7]">
          Thank You, {contactName}
        </h2>
        <div className="mt-6 rounded-xl border border-white/10 bg-[#0E0D0C] p-5">
          <p className="text-xs text-[#F6F1E7]/65">Unique Enquiry Reference</p>
          <p className="mt-1 font-editorial text-3xl text-[#C8A45D]">
            {confirmation.reference}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#F6F1E7]/80">
            {confirmation.acknowledgementNote}
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 text-sm text-[#F6F1E7]/75 sm:grid-cols-2">
          <p>
            <strong className="text-[#F6F1E7]">Services:</strong>{" "}
            {selectedServices.join(", ")}
          </p>
          <p>
            <strong className="text-[#F6F1E7]">Date &amp; Slot:</strong>{" "}
            {formatUkDate(eventDate)} ({activeTimeSlot})
          </p>
          <p>
            <strong className="text-[#F6F1E7]">Customer:</strong> {contactName}
          </p>
          <p>
            <strong className="text-[#F6F1E7]">Phone:</strong> {fullPhone}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-3.5">
          <a
            href={confirmation.waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#25D366] px-7 py-3 text-xs font-semibold text-[#0E0D0C] transition-opacity hover:opacity-90"
          >
            Send Booking Details on WhatsApp
          </a>
          <a
            href={`tel:${agencyPhone.replace(/[^+\d]/g, "")}`}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#C8A45D] px-6 py-3 text-xs font-semibold text-[#C8A45D]"
          >
            <Phone className="h-4 w-4" />
            Call {agencyPhone}
          </a>
          <Link
            href="/"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-xs font-semibold text-[#F6F1E7]"
          >
            Return Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-white/15 bg-[#171513] p-6 text-[#F6F1E7] sm:p-10">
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

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between text-xs font-semibold text-[#C8A45D]">
          <span>Step {step} of 5</span>
          <span>UK Booking Enquiry</span>
        </div>
        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full bg-[#C8A45D] transition-all duration-300"
            style={{ width: `${(step / 5) * 100}%` }}
          />
        </div>
      </div>

      {/* Step 1: Services */}
      {step === 1 && (
        <div>
          <h2 className="font-editorial text-3xl text-[#F6F1E7]">
            Select Your Entertainment Services
          </h2>
          <p className="mt-2 text-sm text-[#F6F1E7]/70">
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
                      ? "border-[#C8A45D] bg-[#C8A45D]/15 text-[#F6F1E7]"
                      : "border-white/12 bg-[#0E0D0C] text-[#F6F1E7]/85 hover:border-[#C8A45D]/50"
                  }`}
                >
                  <div>
                    <p className="font-editorial text-xl">{srv.title}</p>
                    <p className="text-xs text-[#F6F1E7]/60">{srv.shortTitle}</p>
                  </div>
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                      checked
                        ? "border-[#C8A45D] bg-[#C8A45D] text-[#0E0D0C]"
                        : "border-white/25"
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
                      ? "border-[#C8A45D] bg-[#C8A45D]/15 text-[#C8A45D]"
                      : "border-white/12 bg-[#0E0D0C] text-[#F6F1E7]/85 hover:border-[#C8A45D]/50"
                  }`}
                >
                  {type}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Step 3: Name & Phone with Country Code */}
      {step === 3 && (
        <div className="space-y-4">
          <h2 className="font-editorial text-3xl text-[#F6F1E7]">
            Your Name &amp; Contact Number
          </h2>
          <p className="text-xs text-[#F6F1E7]/65">
            Select your country code (e.g. +44 for UK, +91 for India) and enter
            your valid phone number.
          </p>

          <div>
            <label className="mb-1.5 block text-xs text-[#F6F1E7]/70">
              Full Name *
            </label>
            <input
              required
              value={contactName}
              onChange={(e) => setContactName(e.target.value)}
              placeholder="Your full name"
              className="min-h-[48px] w-full rounded-lg border border-white/15 bg-[#0E0D0C] px-4 text-sm text-[#F6F1E7] focus:border-[#C8A45D] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs text-[#F6F1E7]/70">
              Phone / WhatsApp Number (Country Code Required) *
            </label>
            <div className="flex flex-col gap-2.5 sm:flex-row">
              <select
                aria-label="Country code"
                value={countryCode}
                onChange={(e) => setCountryCode(e.target.value)}
                className="min-h-[48px] rounded-lg border border-white/15 bg-[#0E0D0C] px-3 text-sm text-[#C8A45D] focus:border-[#C8A45D] focus:outline-none sm:w-44"
              >
                {COUNTRY_CODES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.label}
                  </option>
                ))}
              </select>
              <input
                type="tel"
                required
                value={localPhone}
                onChange={(e) => setLocalPhone(e.target.value)}
                placeholder={
                  countryCode === "+44"
                    ? "7411 496767"
                    : countryCode === "+91"
                    ? "98765 43210"
                    : "Phone number"
                }
                className="min-h-[48px] flex-1 rounded-lg border border-white/15 bg-[#0E0D0C] px-4 text-sm text-[#F6F1E7] focus:border-[#C8A45D] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs text-[#F6F1E7]/70">
                Email Address (Optional)
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.co.uk"
                className="min-h-[48px] w-full rounded-lg border border-white/15 bg-[#0E0D0C] px-4 text-sm text-[#F6F1E7] focus:border-[#C8A45D] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs text-[#F6F1E7]/70">
                Company / Family Name (Optional)
              </label>
              <input
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="Organisation or family name"
                className="min-h-[48px] w-full rounded-lg border border-white/15 bg-[#0E0D0C] px-4 text-sm text-[#F6F1E7] focus:border-[#C8A45D] focus:outline-none"
              />
            </div>
          </div>
        </div>
      )}

      {/* Step 4: Future-Only Calendar + Time Slots */}
      {step === 4 && (
        <div className="space-y-7">
          <div>
            <h2 className="font-editorial text-3xl text-[#F6F1E7]">
              Select Upcoming Date &amp; Time Slot
            </h2>
            <p className="mt-1.5 text-sm text-[#F6F1E7]/70">
              Past dates are disabled. Choose an upcoming date and your
              preferred time window.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="rounded-2xl border border-white/15 bg-[#0E0D0C] p-5 lg:col-span-6">
              <div className="mb-4 flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-editorial text-xl text-[#C8A45D]">
                  <CalendarIcon className="h-4 w-4" />
                  {MONTHS[calMonth]} {calYear}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={isCurrentMonth}
                    onClick={prevMonth}
                    aria-label="Previous month"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#F6F1E7] disabled:opacity-25 hover:border-[#C8A45D]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={nextMonth}
                    aria-label="Next month"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#F6F1E7] hover:border-[#C8A45D]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-medium text-[#F6F1E7]/50">
                {WEEKDAYS.map((w) => (
                  <div key={w} className="py-1.5">
                    {w}
                  </div>
                ))}
              </div>

              <div className="mt-1 grid grid-cols-7 gap-1">
                {calendarDays.map((day, idx) => {
                  if (day === null) {
                    return <div key={`empty-${idx}`} />;
                  }
                  const cellDate = new Date(calYear, calMonth, day);
                  const isPast = cellDate < today;
                  const iso = toIsoDate(calYear, calMonth, day);
                  const isSelected = eventDate === iso;

                  if (isPast) {
                    return (
                      <div
                        key={iso}
                        aria-disabled="true"
                        className="flex h-10 items-center justify-center text-xs text-[#F6F1E7]/20 line-through select-none"
                      >
                        {day}
                      </div>
                    );
                  }

                  return (
                    <button
                      key={iso}
                      type="button"
                      onClick={() => setEventDate(iso)}
                      className={`flex h-10 items-center justify-center rounded-lg text-xs font-semibold transition-all ${
                        isSelected
                          ? "bg-[#C8A45D] text-[#0E0D0C] shadow-md"
                          : "text-[#F6F1E7] hover:bg-white/10"
                      }`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>

              {eventDate && (
                <p className="mt-4 border-t border-white/10 pt-3 text-xs text-[#C8A45D]">
                  Selected Date: <strong>{formatUkDate(eventDate)}</strong>
                </p>
              )}
            </div>

            <div className="space-y-3 lg:col-span-6">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#C8A45D]">
                <Clock className="h-3.5 w-3.5" />
                Choose Time Slot
              </p>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                {TIME_SLOTS.map((slot) => {
                  const active = !useCustomTime && preferredTime === slot.label;
                  return (
                    <button
                      key={slot.label}
                      type="button"
                      onClick={() => {
                        setUseCustomTime(false);
                        setPreferredTime(slot.label);
                      }}
                      className={`flex min-h-[46px] items-center justify-between rounded-xl border px-4 py-2.5 text-left transition-all ${
                        active
                          ? "border-[#C8A45D] bg-[#C8A45D]/15 text-[#F6F1E7]"
                          : "border-white/12 bg-[#0E0D0C] text-[#F6F1E7]/85 hover:border-[#C8A45D]/50"
                      }`}
                    >
                      <span className="text-xs font-semibold">{slot.label}</span>
                      <span className="text-[11px] text-[#C8A45D]/85">
                        {slot.tag}
                      </span>
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={() => setUseCustomTime(true)}
                  className={`flex min-h-[46px] items-center justify-between rounded-xl border px-4 py-2.5 text-left transition-all ${
                    useCustomTime
                      ? "border-[#C8A45D] bg-[#C8A45D]/15 text-[#F6F1E7]"
                      : "border-white/12 bg-[#0E0D0C] text-[#F6F1E7]/85 hover:border-[#C8A45D]/50"
                  }`}
                >
                  <span className="text-xs font-semibold">
                    Custom Time Window
                  </span>
                  <span className="text-[11px] text-[#C8A45D]/85">
                    Specify hours
                  </span>
                </button>
              </div>

              {useCustomTime && (
                <input
                  value={customTime}
                  onChange={(e) => setCustomTime(e.target.value)}
                  placeholder="e.g. 14:30 – 19:00"
                  className="min-h-[46px] w-full rounded-xl border border-[#C8A45D]/50 bg-[#0E0D0C] px-4 text-sm text-[#F6F1E7] focus:outline-none"
                />
              )}
            </div>
          </div>
        </div>
      )}

      {/* Step 5: Review & Submit to WhatsApp */}
      {step === 5 && (
        <div className="space-y-5">
          <h2 className="font-editorial text-3xl text-[#F6F1E7]">
            Review &amp; Send to WhatsApp
          </h2>
          <div className="space-y-2.5 rounded-xl border border-white/10 bg-[#0E0D0C] p-5 text-sm text-[#F6F1E7]">
            <p>
              <strong className="text-[#C8A45D]">Customer:</strong> {contactName}{" "}
              &bull; {fullPhone}
              {email ? ` • ${email}` : ""}
            </p>
            <p>
              <strong className="text-[#C8A45D]">Services:</strong>{" "}
              {selectedServices.join(", ")}
            </p>
            <p>
              <strong className="text-[#C8A45D]">Event Type:</strong> {eventType}
            </p>
            <p>
              <strong className="text-[#C8A45D]">Date &amp; Time Slot:</strong>{" "}
              {formatUkDate(eventDate)} &bull; {activeTimeSlot}
            </p>
          </div>

          <div>
            <label className="mb-1.5 block text-xs text-[#F6F1E7]/70">
              Additional Notes (Optional)
            </label>
            <textarea
              rows={2}
              value={requirements}
              onChange={(e) => setRequirements(e.target.value)}
              placeholder="Any special requests or song preferences..."
              className="w-full rounded-lg border border-white/15 bg-[#0E0D0C] p-3.5 text-sm text-[#F6F1E7] focus:border-[#C8A45D] focus:outline-none"
            />
          </div>

          <p className="flex items-start gap-2 text-xs text-[#F6F1E7]/65">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A45D]" />
            Clicking below logs your reference number and opens WhatsApp with
            your complete booking brief ready to send directly to Punjab Bhangra
            Crew.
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
            className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-xs font-semibold text-[#F6F1E7] hover:border-[#C8A45D]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>
        ) : (
          <div />
        )}

        {step < 5 ? (
          <button
            type="button"
            onClick={nextStep}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#C8A45D] px-7 py-2.5 text-xs font-semibold text-[#0E0D0C] hover:bg-[#dcc084]"
          >
            Continue
            <ArrowRight className="h-4 w-4" />
          </button>
        ) : (
          <button
            type="button"
            disabled={submitting}
            onClick={handleSubmit}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#25D366] px-8 py-3 text-xs font-semibold text-[#0E0D0C] hover:opacity-90 disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Preparing WhatsApp...
              </>
            ) : (
              <>Submit &amp; Send on WhatsApp</>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
