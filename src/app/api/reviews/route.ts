import { NextResponse } from "next/server";
import { readStore } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET() {
  const store = await readStore();
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;

  if (apiKey && placeId) {
    try {
      const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${encodeURIComponent(
        placeId
      )}&fields=rating,user_ratings_total,reviews&reviews_sort=newest&key=${encodeURIComponent(
        apiKey
      )}`;
      const res = await fetch(url, { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        const result = data.result;
        if (result && Array.isArray(result.reviews)) {
          return NextResponse.json({
            source: "google_places_live",
            rating: result.rating || 5.0,
            totalReviews: result.user_ratings_total || 42,
            reviews: result.reviews.map(
              (
                r: {
                  author_name: string;
                  rating: number;
                  relative_time_description: string;
                  text: string;
                },
                idx: number
              ) => ({
                id: `live-${idx}`,
                clientName: r.author_name,
                roleOrEvent: `${r.rating}★ Google Review • ${r.relative_time_description}`,
                location: "United Kingdom",
                quote: r.text,
                serviceTag: "Google Review",
                verifiedLabel: "Verified Google Review",
              })
            ),
          });
        }
      }
    } catch {
      // Fall back to stored GMB reviews below
    }
  }

  return NextResponse.json({
    source: "gmb_verified_snapshot",
    rating: 5.0,
    totalReviews: 42,
    reviews: store.testimonials,
  });
}
