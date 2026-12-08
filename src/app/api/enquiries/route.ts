import { NextRequest, NextResponse } from "next/server";
import { readStore, writeStore } from "@/lib/store";
import {
  checkRateLimit,
  generateEnquiryReference,
  isValidEmail,
  isValidUkPhone,
  isValidUkPostcode,
} from "@/lib/validation";
import { EnquiryKind, EnquiryRecord } from "@/types";

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "unknown";

    if (!checkRateLimit(`enquiry:${ip}`, 10, 10 * 60 * 1000)) {
      return NextResponse.json(
        {
          error:
            "Too many enquiry attempts. Please wait a few minutes before submitting again.",
        },
        { status: 429 }
      );
    }

    const body = await request.json();

    // Honeypot anti-spam field
    if (body.website && String(body.website).trim().length > 0) {
      return NextResponse.json(
        { error: "Submission rejected." },
        { status: 400 }
      );
    }

    const services: string[] = Array.isArray(body.services)
      ? body.services.map(String).filter(Boolean)
      : [];
    const eventType = String(body.eventType || "").trim();
    const eventDate = String(body.eventDate || "").trim();
    const preferredTime = String(body.preferredTime || "").trim();
    const location = String(body.location || "").trim();
    const postcode = String(body.postcode || "").trim().toUpperCase();
    const guestCount = String(body.guestCount || "").trim();
    const budgetGbp = String(body.budgetGbp || "").trim();
    const contactName = String(body.contactName || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const companyName = body.companyName
      ? String(body.companyName).trim()
      : undefined;
    const partnershipInterest = Boolean(body.partnershipInterest);
    const requirements = String(body.requirements || "").trim();
    const kind: EnquiryKind =
      body.kind === "corporate" || body.kind === "wedding"
        ? body.kind
        : "general";

    if (services.length === 0) {
      return NextResponse.json(
        { error: "Please select at least one entertainment service." },
        { status: 400 }
      );
    }
    if (!eventDate || !location) {
      return NextResponse.json(
        { error: "Please provide the event date and event location." },
        { status: 400 }
      );
    }
    if (postcode && !isValidUkPostcode(postcode)) {
      return NextResponse.json(
        { error: "Please enter a valid UK postcode (e.g. SW1A 1AA)." },
        { status: 400 }
      );
    }
    if (!contactName) {
      return NextResponse.json(
        { error: "Please provide your full name." },
        { status: 400 }
      );
    }
    if (email && !isValidEmail(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }
    if (!isValidUkPhone(phone)) {
      return NextResponse.json(
        {
          error:
            "Please enter a valid UK phone number (starting with 0 or +44).",
        },
        { status: 400 }
      );
    }

    const store = await readStore();
    const reference = generateEnquiryReference();

    const record: EnquiryRecord = {
      id: `enq-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      reference,
      kind,
      status: "New Enquiry",
      createdAt: new Date().toISOString(),
      services,
      eventType: eventType || "Private / Bespoke Event",
      eventDate,
      preferredTime: preferredTime || "To be confirmed",
      location,
      postcode: postcode || "Not specified",
      guestCount: guestCount || "Not specified",
      budgetGbp: budgetGbp || "Bespoke Quote",
      contactName,
      email,
      phone,
      companyName,
      partnershipInterest,
      requirements,
    };

    store.enquiries.unshift(record);
    await writeStore(store);

    return NextResponse.json(
      {
        ok: true,
        reference,
        enquiry: {
          reference: record.reference,
          status: record.status,
          contactName: record.contactName,
          email: record.email,
          eventDate: record.eventDate,
          services: record.services,
        },
        acknowledgementNote: `Enquiry ${reference} has been logged. Dates remain provisional until reviewed and formally confirmed by our bookings director.`,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to process your enquiry at this time." },
      { status: 500 }
    );
  }
}
