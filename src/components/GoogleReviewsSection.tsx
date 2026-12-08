"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, Star } from "lucide-react";
import { TestimonialItem } from "@/types";

interface GoogleReviewsSectionProps {
  initialReviews: TestimonialItem[];
  gmbUrl: string;
}

export function GoogleReviewsSection({
  initialReviews,
  gmbUrl,
}: GoogleReviewsSectionProps) {
  const [rating, setRating] = useState(5.0);
  const [totalReviews, setTotalReviews] = useState(42);
  const [reviews, setReviews] = useState<TestimonialItem[]>(initialReviews);

  useEffect(() => {
    fetch("/api/reviews", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data && Array.isArray(data.reviews) && data.reviews.length > 0) {
          setRating(data.rating || 5.0);
          setTotalReviews(data.totalReviews || 42);
          setReviews(data.reviews);
        }
      })
      .catch(() => {
        // Keep initial verified GMB snapshot
      });
  }, []);

  return (
    <div id="reviews" className="mt-14 scroll-mt-24 border-t border-white/10 pt-12">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C8A45D]/40 bg-[#171513] px-3.5 py-1.5 text-xs font-semibold text-[#C8A45D]">
            <span className="flex items-center gap-0.5 text-[#C8A45D]">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-current" />
              ))}
            </span>
            <span>
              {rating.toFixed(1)} ★ Rated on Google ({totalReviews} Verified
              Reviews &bull; 4.5+★)
            </span>
          </div>
          <h3 className="display-section mt-3 text-[#F6F1E7]">
            Verified Google Client Reviews
          </h3>
        </div>

        <a
          href={gmbUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#C8A45D]/45 bg-[#171513] px-5 py-2 text-xs font-semibold text-[#C8A45D] transition-colors hover:bg-[#C8A45D] hover:text-[#0E0D0C]"
        >
          View &amp; Leave a Google Review
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>

      <div className="mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 no-scrollbar lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible">
        {reviews.slice(0, 6).map((t) => (
          <figure
            key={t.id}
            className="flex w-[82vw] max-w-[340px] shrink-0 snap-start flex-col justify-between rounded-3xl border border-white/10 bg-[#171513] p-6 lg:w-full lg:max-w-none"
          >
            <div>
              <div className="mb-3 flex items-center gap-0.5 text-[#C8A45D]">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>
              <blockquote className="font-editorial text-lg leading-relaxed text-[#F6F1E7]">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
            </div>
            <figcaption className="mt-5 border-t border-white/10 pt-3.5">
              <p className="text-xs font-semibold text-[#C8A45D]">
                {t.clientName}
              </p>
              <p className="text-[11px] text-[#F6F1E7]/60">{t.roleOrEvent}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
