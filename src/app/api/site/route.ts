import { NextResponse } from "next/server";
import { readStore } from "@/lib/store";

export async function GET() {
  const store = await readStore();
  return NextResponse.json({
    settings: store.settings,
    services: store.services,
    locations: store.locations.filter((l) => l.active),
    gallery: store.gallery,
    testimonials: store.testimonials,
    faqs: store.faqs,
    articles: store.articles.filter((a) => a.published),
  });
}
