import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { LocationItem, ServiceItem, SiteSettings } from "@/types";

interface FooterProps {
  settings: SiteSettings;
  services: ServiceItem[];
  locations: LocationItem[];
}

export function Footer({ settings, services, locations }: FooterProps) {
  return (
    <footer className="border-t border-[#D4AF37]/25 bg-[#0B0B0D] text-[#F8F5EE]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/60 bg-[#681D2C]/40 font-editorial text-lg font-semibold text-[#D4AF37]">
                CV
              </span>
              <div>
                <p className="font-editorial text-2xl text-[#F8F5EE]">
                  {settings.brandName}
                </p>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#D4AF37]">
                  {settings.tagline}
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#F8F5EE]/70">
              Delivering distinguished Punjabi live entertainment, dhol
              percussion, Bhangra showcases, and corporate workshops across the
              United Kingdom.
            </p>
            <div className="mt-6 space-y-2.5 text-sm text-[#F8F5EE]/80">
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                <span>{settings.phone}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                <span>{settings.email}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                <span>{settings.officeAddress}</span>
              </p>
            </div>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <p className="eyebrow text-[#D4AF37]">Entertainment Services</p>
            <ul className="mt-5 space-y-2.5 text-sm text-[#F8F5EE]/75">
              {services.map((srv) => (
                <li key={srv.slug}>
                  <Link
                    href={`/services/${srv.slug}`}
                    className="inline-flex items-center gap-1 transition-colors hover:text-[#D4AF37]"
                  >
                    {srv.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Agency & UK Coverage */}
          <div className="lg:col-span-2">
            <p className="eyebrow text-[#D4AF37]">Agency</p>
            <ul className="mt-5 space-y-2.5 text-sm text-[#F8F5EE]/75">
              <li>
                <Link href="/corporate-events" className="hover:text-[#D4AF37]">
                  Corporate Events
                </Link>
              </li>
              <li>
                <Link href="/weddings" className="hover:text-[#D4AF37]">
                  Luxury Weddings
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-[#D4AF37]">
                  Performance Gallery
                </Link>
              </li>
              <li>
                <Link href="/locations" className="hover:text-[#D4AF37]">
                  UK Coverage
                </Link>
              </li>
              <li>
                <Link href="/journal" className="hover:text-[#D4AF37]">
                  Journal
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#D4AF37]">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#D4AF37]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Booking & Locations */}
          <div className="lg:col-span-3">
            <p className="eyebrow text-[#D4AF37]">Verified UK Cities</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {locations.slice(0, 8).map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/locations/${loc.slug}`}
                  className="rounded-full border border-white/15 px-3 py-1 text-xs text-[#F8F5EE]/75 transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37]"
                >
                  {loc.city}
                </Link>
              ))}
            </div>
            <div className="mt-7 rounded-xl border border-[#D4AF37]/25 bg-white/[0.03] p-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF37]">
                <ShieldCheck className="h-4 w-4" />
                UK Standards
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#F8F5EE]/65">
                {settings.insuranceNote}
              </p>
              <Link
                href="/book"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF37] hover:underline"
              >
                Start Booking Enquiry
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Compliance Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#F8F5EE]/55 md:flex-row md:items-center">
          <div className="space-y-1">
            <p>
              © {new Date().getFullYear()} {settings.brandName}. All rights
              reserved. United Kingdom.
            </p>
            <p>{settings.companyRegistrationNote}</p>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-[#D4AF37]">
              Privacy Policy
            </Link>
            <Link href="/cookie-policy" className="hover:text-[#D4AF37]">
              Cookie Policy
            </Link>
            <Link href="/terms" className="hover:text-[#D4AF37]">
              Terms &amp; Conditions
            </Link>
            <Link href="/booking-policy" className="hover:text-[#D4AF37]">
              Booking &amp; Cancellation Policy
            </Link>
            <Link href="/admin" className="text-[#D4AF37]/80 hover:text-[#D4AF37]">
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
