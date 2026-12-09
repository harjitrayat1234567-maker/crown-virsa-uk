"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  ChevronDown,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { LocationItem, ServiceItem, SiteSettings } from "@/types";

interface FooterProps {
  settings: SiteSettings;
  services: ServiceItem[];
  locations: LocationItem[];
}

export function Footer({ settings, services, locations }: FooterProps) {
  const [openSection, setOpenSection] = useState<
    "services" | "explore" | "cities" | null
  >(null);

  const toggle = (key: "services" | "explore" | "cities") => {
    setOpenSection((prev) => (prev === key ? null : key));
  };

  const telHref = `tel:${settings.phone.replace(/[^+\d]/g, "")}`;
  const mailHref = `mailto:${settings.email}`;

  return (
    <footer className="bg-[#0E0D0C] px-3 pt-10 pb-16 text-[#F6F1E7] sm:px-6 lg:px-10 lg:pb-12">
      <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/12 bg-white/[0.04] p-7 shadow-[0_24px_70px_rgba(0,0,0,0.45)] backdrop-blur-2xl sm:p-10 lg:p-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Official Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FAF7F0] p-1.5">
                <Image
                  src="/images/pbc-logo.png"
                  alt="Punjab Bhangra Crew official logo"
                  width={42}
                  height={46}
                  className="h-9 w-auto object-contain"
                />
              </span>
              <div>
                <p className="font-editorial text-2xl text-[#F6F1E7]">
                  {settings.brandName}
                </p>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#C8A45D]">
                  Est. 2011 &bull; United Kingdom
                </p>
              </div>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#F6F1E7]/70">
              High-energy Punjabi Bhangra performances, dhol players, live
              music, Band Baja, weekly Derby Bhangra classes, and corporate
              workshops led by {settings.founderName} across 50+ UK cities.
            </p>
            <div className="mt-6 space-y-2.5 text-sm text-[#F6F1E7]/80">
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#C8A45D]" />
                <a href={telHref} className="hover:text-[#C8A45D]">
                  {settings.phone}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#C8A45D]" />
                <a href={mailHref} className="hover:text-[#C8A45D]">
                  {settings.email}
                </a>
              </p>
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A45D]" />
                <a
                  href={
                    settings.googleMapsUrl ||
                    "https://maps.app.goo.gl/TU35cLSbDCaHLckX9"
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C8A45D]"
                >
                  <span>{settings.officeAddress}</span>
                  <span className="mt-1 block text-xs font-medium text-[#C8A45D] underline underline-offset-2">
                    Current Location (Google Maps &bull; 5.0 ★ 42 Reviews)
                  </span>
                </a>
              </p>
            </div>
          </div>

          {/* MOBILE-ONLY Collapsible Dropdowns (< lg) */}
          <div className="space-y-3 lg:hidden">
            <div className="rounded-2xl border border-white/10 bg-white/[0.02]">
              <button
                type="button"
                onClick={() => toggle("services")}
                aria-expanded={openSection === "services"}
                className="flex min-h-[48px] w-full items-center justify-between px-5 py-3 text-left"
              >
                <span className="eyebrow text-[#C8A45D]">
                  Entertainment Services
                </span>
                <ChevronDown
                  className={`h-4 w-4 text-[#C8A45D] transition-transform duration-200 ${
                    openSection === "services" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openSection === "services" && (
                <ul className="space-y-2.5 border-t border-white/10 px-5 py-4 text-sm text-[#F6F1E7]/80">
                  {services.map((srv) => (
                    <li key={srv.slug}>
                      <Link
                        href={`/services/${srv.slug}`}
                        className="block py-1 transition-colors hover:text-[#C8A45D]"
                      >
                        {srv.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.02]">
              <button
                type="button"
                onClick={() => toggle("explore")}
                aria-expanded={openSection === "explore"}
                className="flex min-h-[48px] w-full items-center justify-between px-5 py-3 text-left"
              >
                <span className="eyebrow text-[#C8A45D]">Explore</span>
                <ChevronDown
                  className={`h-4 w-4 text-[#C8A45D] transition-transform duration-200 ${
                    openSection === "explore" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openSection === "explore" && (
                <ul className="grid grid-cols-2 gap-2.5 border-t border-white/10 px-5 py-4 text-sm text-[#F6F1E7]/80">
                  <li>
                    <Link href="/corporate-events" className="hover:text-[#C8A45D]">
                      Corporate Events
                    </Link>
                  </li>
                  <li>
                    <Link href="/weddings" className="hover:text-[#C8A45D]">
                      Weddings
                    </Link>
                  </li>
                  <li>
                    <Link href="/journal" className="hover:text-[#C8A45D]">
                      UK Guides &amp; Blog
                    </Link>
                  </li>
                  <li>
                    <Link href="/gallery" className="hover:text-[#C8A45D]">
                      Image Gallery
                    </Link>
                  </li>
                  <li>
                    <Link href="/gallery#videos" className="hover:text-[#C8A45D]">
                      Video Gallery
                    </Link>
                  </li>
                  <li>
                    <Link href="/locations" className="hover:text-[#C8A45D]">
                      UK Locations
                    </Link>
                  </li>
                  <li>
                    <Link href="/about" className="hover:text-[#C8A45D]">
                      About Us
                    </Link>
                  </li>
                  <li>
                    <Link href="/contact" className="hover:text-[#C8A45D]">
                      Contact
                    </Link>
                  </li>
                </ul>
              )}
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.02]">
              <button
                type="button"
                onClick={() => toggle("cities")}
                aria-expanded={openSection === "cities"}
                className="flex min-h-[48px] w-full items-center justify-between px-5 py-3 text-left"
              >
                <span className="eyebrow text-[#C8A45D]">
                  Verified UK Cities ({locations.length})
                </span>
                <ChevronDown
                  className={`h-4 w-4 text-[#C8A45D] transition-transform duration-200 ${
                    openSection === "cities" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openSection === "cities" && (
                <div className="flex flex-wrap gap-2 border-t border-white/10 px-5 py-4">
                  {locations.map((loc) => (
                    <Link
                      key={loc.slug}
                      href={`/locations/${loc.slug}`}
                      className="rounded-full border border-white/15 bg-white/[0.03] px-3 py-1 text-xs text-[#F6F1E7]/80 transition-colors hover:border-[#C8A45D] hover:text-[#C8A45D]"
                    >
                      {loc.city}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* DESKTOP Always-Open Columns (lg+) */}
          <div className="hidden lg:col-span-3 lg:block">
            <p className="eyebrow text-[#C8A45D]">Entertainment Services</p>
            <ul className="mt-5 space-y-2.5 text-sm text-[#F6F1E7]/75">
              {services.map((srv) => (
                <li key={srv.slug}>
                  <Link
                    href={`/services/${srv.slug}`}
                    className="inline-flex items-center gap-1 transition-colors hover:text-[#C8A45D]"
                  >
                    {srv.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden lg:col-span-2 lg:block">
            <p className="eyebrow text-[#C8A45D]">Explore</p>
            <ul className="mt-5 space-y-2.5 text-sm text-[#F6F1E7]/75">
              <li>
                <Link href="/corporate-events" className="hover:text-[#C8A45D]">
                  Corporate Events
                </Link>
              </li>
              <li>
                <Link href="/weddings" className="hover:text-[#C8A45D]">
                  Weddings
                </Link>
              </li>
              <li>
                <Link href="/journal" className="hover:text-[#C8A45D]">
                  UK Guides &amp; Blog
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-[#C8A45D]">
                  Image Gallery
                </Link>
              </li>
              <li>
                <Link href="/gallery#videos" className="hover:text-[#C8A45D]">
                  Video Gallery
                </Link>
              </li>
              <li>
                <Link href="/locations" className="hover:text-[#C8A45D]">
                  UK Locations
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#C8A45D]">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#C8A45D]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Verified UK Cities (Desktop) + Booking Card */}
          <div className="lg:col-span-3">
            <div className="hidden lg:block">
              <p className="eyebrow text-[#C8A45D]">Featured UK Hubs</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {locations.slice(0, 12).map((loc) => (
                  <Link
                    key={loc.slug}
                    href={`/locations/${loc.slug}`}
                    className="rounded-full border border-white/15 bg-white/[0.03] px-3 py-1 text-xs text-[#F6F1E7]/75 transition-colors hover:border-[#C8A45D] hover:text-[#C8A45D]"
                  >
                    {loc.city}
                  </Link>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#C8A45D]/25 bg-white/[0.04] p-5 backdrop-blur-md lg:mt-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#C8A45D]">
                <ShieldCheck className="h-4 w-4" />
                UK Bookings
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-[#F6F1E7]/70">
                {settings.insuranceNote}
              </p>
              <Link
                href="/book"
                className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full bg-[#C8A45D] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#0E0D0C] hover:bg-[#dcc084]"
              >
                Enquire Online
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Desktop-Visible & Crawler-Indexed Complete UK Service Locations Mesh */}
        <details className="group mt-10 rounded-2xl border border-white/10 bg-white/[0.02] px-5 py-4">
          <summary className="flex cursor-pointer list-none items-center justify-between text-xs font-semibold uppercase tracking-[0.16em] text-[#C8A45D]">
            <span>
              All {locations.length} UK Cities &amp; Asian Wedding Service Areas
            </span>
            <ChevronDown className="h-4 w-4 text-[#C8A45D] transition-transform duration-200 group-open:rotate-180" />
          </summary>
          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 border-t border-white/10 pt-4 text-xs text-[#F6F1E7]/70">
            {locations.map((loc) => (
              <Link
                key={loc.slug}
                href={`/locations/${loc.slug}`}
                className="transition-colors hover:text-[#C8A45D]"
              >
                Dhol &amp; Bhangra {loc.city}
              </Link>
            ))}
          </div>
        </details>

        {/* Bottom Legal, Social Logos & Credit Bar */}
        <div className="mt-10 flex flex-col gap-6 border-t border-white/10 pt-8 text-xs text-[#F6F1E7]/60 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1">
            <p>
              &copy; {new Date().getFullYear()} {settings.brandName} (
              punjabbhangracrew.com). All rights reserved.
            </p>
            <p className="font-medium text-[#C8A45D]">
              <a
                href="https://www.codeorbit.cloud/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[#C8A45D]/50 underline-offset-4 transition-colors hover:text-[#dcc084] hover:decoration-[#dcc084]"
              >
                Created by CodeOrbit.cloud
              </a>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-[#C8A45D]">
              Privacy Policy
            </Link>
            <Link href="/cookie-policy" className="hover:text-[#C8A45D]">
              Cookie Policy
            </Link>
            <Link href="/terms" className="hover:text-[#C8A45D]">
              Terms
            </Link>
            <Link href="/booking-policy" className="hover:text-[#C8A45D]">
              Booking Policy
            </Link>

            {/* Instagram & Facebook Logos */}
            <div className="flex items-center gap-2.5 pl-1">
              <a
                href={
                  settings.instagramUrl ||
                  "https://www.instagram.com/punjab_bhangra_crew?avpt=MTJvYzJwN2ptOXNtbw%3D%3D&utm_source=qr"
                }
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Punjab Bhangra Crew on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-[#F6F1E7] transition-all hover:border-[#C8A45D] hover:text-[#C8A45D]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href={settings.facebookUrl || "https://www.facebook.com/"}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Punjab Bhangra Crew on Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-[#F6F1E7] transition-all hover:border-[#C8A45D] hover:text-[#C8A45D]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
