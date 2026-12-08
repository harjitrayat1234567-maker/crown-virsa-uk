import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { readStore, writeStore } from "@/lib/store";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  }
  const store = await readStore();
  return NextResponse.json(store);
}

export async function PATCH(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  }

  const body = await request.json();
  const store = await readStore();

  if (body.settings) {
    store.settings = { ...store.settings, ...body.settings };
  }
  if (Array.isArray(body.services)) {
    store.services = body.services;
  }
  if (Array.isArray(body.locations)) {
    store.locations = body.locations;
  }
  if (Array.isArray(body.gallery)) {
    store.gallery = body.gallery;
  }
  if (Array.isArray(body.testimonials)) {
    store.testimonials = body.testimonials;
  }
  if (Array.isArray(body.faqs)) {
    store.faqs = body.faqs;
  }
  if (Array.isArray(body.articles)) {
    store.articles = body.articles;
  }
  if (Array.isArray(body.enquiries)) {
    store.enquiries = body.enquiries;
  }
  if (body.enquiryUpdate && body.enquiryUpdate.id) {
    store.enquiries = store.enquiries.map((e) =>
      e.id === body.enquiryUpdate.id
        ? {
            ...e,
            ...(body.enquiryUpdate.status
              ? { status: body.enquiryUpdate.status }
              : {}),
            ...(body.enquiryUpdate.adminNotes !== undefined
              ? { adminNotes: body.enquiryUpdate.adminNotes }
              : {}),
          }
        : e
    );
  }

  await writeStore(store);
  return NextResponse.json({ ok: true, store });
}
