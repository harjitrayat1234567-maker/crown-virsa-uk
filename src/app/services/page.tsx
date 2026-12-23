import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Phone } from "lucide-react";
import { readStore } from "@/lib/store";
import { formatGbp } from "@/lib/validation";
import { buildBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title:
    "UK Bhangra Dancers, Dhol Players, Band Baja & Classes (From £250) | Services",
  description:
    "Explore all 6 Punjab Bhangra Crew UK services from £250: Dhol players, Bhangra dance troupes, Band Baja Baraat processions, live Punjabi singers, Bhangra classes & corporate workshops.",
  alternates: { canonical: "/services" },
};

export const revalidate = 3600;

export default async function ServicesIndexPage() {
  const store = await readStore();
  const telHref = `tel:${store.settings.phone.replace(/[^+\d]/g, "")}`;
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <section className="bg-[#0E0D0C] pt-28 pb-20 text-[#F6F1E7] sm:pt-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
            <div>
              <p className="eyebrow text-[#C8A45D]">
                Punjab Bhangra Crew &bull; Est. 2011 &bull; 5.0 ★ (42 Reviews)
              </p>
              <h1 className="display-hero mt-3 text-[#F6F1E7]">
                UK Punjabi Entertainment Services
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#F6F1E7]/75">
                All six disciplines start from £250 with direct booking via
                founder Harjit Singh — zero agency markup across 50+ UK cities.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={telHref}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#C8A45D] bg-[#171513] px-5 py-2.5 text-xs font-semibold text-[#C8A45D] hover:bg-[#C8A45D] hover:text-[#0E0D0C]"
              >
                <Phone className="h-3.5 w-3.5" />
                Call {store.settings.phone}
              </a>
              <Link
                href="/book"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#C8A45D] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#0E0D0C] hover:bg-[#dcc084]"
              >
                Get Instant Quote
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {store.services.map((service, index) => {
              const startingPrice = Math.min(
                ...service.packages.map((p) => p.priceFromGbp)
              );
              return (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#171513] transition-all duration-300 hover:border-[#C8A45D]/60"
                >
                  <div className="relative aspect-[3/2] overflow-hidden">
                    <Image
                      src={service.heroImage}
                      alt={service.heroAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      style={
                        service.heroObjectPosition
                          ? { objectPosition: service.heroObjectPosition }
                          : undefined
                      }
                    />
                    <span className="absolute top-3.5 left-3.5 rounded-full border border-white/20 bg-[#0E0D0C]/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C8A45D] backdrop-blur-md">
                      0{index + 1} &bull; From {formatGbp(startingPrice)}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h2 className="display-card text-[#F6F1E7] group-hover:text-[#C8A45D]">
                        {service.title}
                      </h2>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#F6F1E7]/75">
                        {service.tagline}
                      </p>
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#C8A45D]">
                      <span>View Packages &amp; Video</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
