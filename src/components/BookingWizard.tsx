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
  MessageCircle,
  Phone,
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

const TIME_SLOTS = [
  { label: "08:00 – 09:00", tag: "Morning Arrival" },
  { label: "08:00 – 12:00", tag: "Morning Baraat" },
  { label: "12:00 – 17:00", tag: "Afternoon / Workshop" },
  { label: "17:00 – 20:00", tag: "Evening Entrance" },
  { label: "18:00 – 23:00", tag: "Evening Reception" },
  { label: "20:00 – 00:00", tag: "Night Showcase" },
  { label: "Full Day Programme (08:00 – 23:00)", tag: "All-Day Coverage" },
];

const BUDGET_OPTIONS = [
  "£500 – £1,000",
  "£1,000 – £2,000",
  "£2,000 – £4,000",
  "£4,000 – £7,500",
  "£7,500+",
  "Request Bespoke Quotation",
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
  const [eventDate, setEventDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("18:00 – 23:00");
  const [customTime, setCustomTime] = useState("");
  const [useCustomTime, setUseCustomTime] = useState(false);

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
    waUrl: string;
  } | null>(null);

  const activeTimeSlot = useCustomTime
    ? customTime.trim() || "Custom Time (To be confirmed)"
    : preferredTime;

  const isCurrentMonth =
    calYear === today.getFullYear() && calMonth === today.getMonth();

  const calendarDays = useMemo(() => {
    const firstOfMonth = new Date(calYear, calMonth, 1);
    const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
    // Monday-first offset (0 = Mon ... 6 = Sun)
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
      `Phone: ${phone}`,
      email ? `Email: ${email}` : null,
      companyName ? `Company / Family: ${companyName}` : null,
      `Services: ${selectedServices.join(", ")}`,
      `Event Type: ${eventType}`,
      `Event Date: ${formatUkDate(eventDate)}`,
      `Time Slot: ${activeTimeSlot}`,
      `Location: ${location}${postcode ? ` (${postcode.toUpperCase()})` : ""}`,
      `Guests: ${guestCount || "To be confirmed"}`,
      `Budget: ${budgetGbp}`,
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
      if (!eventDate) {
        setError("Please select an upcoming date from the calendar.");
        return false;
      }
      if (useCustomTime && !customTime.trim()) {
        setError("Please enter your custom time slot (e.g. 14:00 – 18:00).");
        return false;
      }
    }
    if (currentStep === 4) {
      if (!location.trim()) {
        setError("Please enter your event city or venue.");
        return false;
      }
      if (postcode.trim() && !isValidUkPostcode(postcode)) {
        setError("Please enter a valid UK postcode (e.g. SW1A 1AA) or leave it blank.");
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
      if (!isValidUkPhone(phone)) {
        setError(
          "Please enter a valid UK phone number (starting with 0 or +44)."
        );
        return false;
      }
      if (email.trim() && !isValidEmail(email)) {
        setError("Please enter a valid email address or leave it blank.");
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
          preferredTime: activeTimeSlot,
          location,
          postcode: postcode.trim() ? postcode.toUpperCase() : "",
          guestCount,
          budgetGbp,
          contactName,
          email: email.trim(),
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
        const waUrl = buildWhatsAppUrl(data.reference);
        setConfirmation({
          reference: data.reference,
          acknowledgementNote: data.acknowledgementNote,
          waUrl,
        });
        window.open(waUrl, "_blank", "noopener,noreferrer");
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
          <p className="text-xs text-[#F6F1E7]/65">
            Unique Enquiry Reference
          </p>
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
            <strong className="text-[#F6F1E7]">Location:</strong> {location}
          </p>
          <p>
            <strong className="text-[#F6F1E7]">Phone:</strong> {phone}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-3.5">
          <a
            href={confirmation.waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#25D366] px-7 py-3 text-xs font-semibold text-[#0E0D0C] transition-opacity hover:opacity-90"
          >
            <MessageCircle className="h-4 w-4" />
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
          <span>Step {step} of 7</span>
          <span>UK Booking Enquiry</span>
        </div>
        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full bg-[#C8A45D] transition-all duration-300"
            style={{ width: `${(step / 7) * 100}%` }}
          />
        </div>
      </div>

      {/* Step 1 */}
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

      {/* Step 2 */}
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

      {/* Step 3: Interactive Future-Only Calendar + Professional Time Slots */}
      {step === 3 && (
        <div className="space-y-7">
          <div>
            <h2 className="font-editorial text-3xl text-[#F6F1E7]">
              Select Upcoming Date &amp; Time Slot
            </h2>
            <p className="mt-1.5 text-sm text-[#F6F1E7]/70">
              Past dates are automatically hidden/disabled. Choose an upcoming
              date and your preferred time window.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Custom Luxury Calendar */}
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

            {/* Interactive Time Slots */}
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
                  <span className="text-xs font-semibold">Custom Time Window</span>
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

      {/* Step 4: Location */}
      {step === 4 && (
        <div className="space-y-5">
          <h2 className="font-editorial text-3xl text-[#F6F1E7]">
            Event Location &amp; Venue
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs text-[#F6F1E7]/70">
                City or Venue Name *
              </label>
              <input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Derby / London / Venue Name"
                className="min-h-[48px] w-full rounded-lg border border-white/15 bg-[#0E0D0C] px-4 text-sm text-[#F6F1E7] focus:border-[#C8A45D] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs text-[#F6F1E7]/70">
                UK Postcode (Optional)
              </label>
              <input
                value={postcode}
                onChange={(e) => setPostcode(e.target.value)}
                placeholder="e.g. SW1A 1AA"
                className="min-h-[48px] w-full rounded-lg border border-white/15 bg-[#0E0D0C] px-4 text-sm uppercase text-[#F6F1E7] focus:border-[#C8A45D] focus:outline-none"
              />
            </div>
          </div>
        </div>
      )}

      {/* Step 5: Guest Count & Budget */}
      {step === 5 && (
        <div className="space-y-5">
          <h2 className="font-editorial text-3xl text-[#F6F1E7]">
            Expected Attendance &amp; Estimated Budget (GBP)
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs text-[#F6F1E7]/70">
                Expected Guest Count *
              </label>
              <input
                value={guestCount}
                onChange={(e) => setGuestCount(e.target.value)}
                placeholder="e.g. 200 guests"
                className="min-h-[48px] w-full rounded-lg border border-white/15 bg-[#0E0D0C] px-4 text-sm text-[#F6F1E7] focus:border-[#C8A45D] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs text-[#F6F1E7]/70">
                Estimated Budget (GBP)
              </label>
              <select
                value={budgetGbp}
                onChange={(e) => setBudgetGbp(e.target.value)}
                className="min-h-[48px] w-full rounded-lg border border-white/15 bg-[#0E0D0C] px-4 text-sm text-[#F6F1E7] focus:border-[#C8A45D] focus:outline-none"
              >
                {BUDGET_OPTIONS.map((opt) => (
                  <option key={opt}>{opt}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Step 6: Mandatory Name & Phone Number */}
      {step === 6 && (
        <div className="space-y-4">
          <h2 className="font-editorial text-3xl text-[#F6F1E7]">
            Your Name &amp; Contact Number
          </h2>
          <p className="text-xs text-[#F6F1E7]/65">
            Your name and UK phone number are required so our team can confirm
            availability directly and send your booking summary to WhatsApp.
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
                UK Phone / WhatsApp Number *
              </label>
              <input
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 07411 496767 or +44 7411 496767"
                className="min-h-[48px] w-full rounded-lg border border-white/15 bg-[#0E0D0C] px-4 text-sm text-[#F6F1E7] focus:border-[#C8A45D] focus:outline-none"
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

          <div>
            <label className="mb-1.5 block text-xs text-[#F6F1E7]/70">
              Additional Requirements (Optional)
            </label>
            <textarea
              rows={3}
              value={requirements}
              onChange={(e) => setRequirements(e.target.value)}
              placeholder="Performance timings, music notes, or venue details..."
              className="w-full rounded-lg border border-white/15 bg-[#0E0D0C] p-3.5 text-sm text-[#F6F1E7] focus:border-[#C8A45D] focus:outline-none"
            />
          </div>
        </div>
      )}

      {/* Step 7: Review & Direct WhatsApp Submission */}
      {step === 7 && (
        <div className="space-y-5">
          <h2 className="font-editorial text-3xl text-[#F6F1E7]">
            Review &amp; Send to WhatsApp
          </h2>
          <div className="space-y-2.5 rounded-xl border border-white/10 bg-[#0E0D0C] p-5 text-sm text-[#F6F1E7]">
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
            <p>
              <strong className="text-[#C8A45D]">Location:</strong> {location}
              {postcode ? ` (${postcode.toUpperCase()})` : ""}
            </p>
            <p>
              <strong className="text-[#C8A45D]">Guests &amp; Budget:</strong>{" "}
              {guestCount} &bull; {budgetGbp}
            </p>
            <p>
              <strong className="text-[#C8A45D]">Customer:</strong> {contactName}{" "}
              &bull; {phone}
              {email ? ` • ${email}` : ""}
            </p>
            {requirements && (
              <p>
                <strong className="text-[#C8A45D]">Notes:</strong> {requirements}
              </p>
            )}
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

        {step < 7 ? (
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
              <>
                <MessageCircle className="h-4 w-4" />
                Submit &amp; Send on WhatsApp
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
