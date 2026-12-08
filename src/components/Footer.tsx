import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { LocationItem, ServiceItem, SiteSettings } from "@/types";

interface FooterProps {
  settings: SiteSettings;
  services: ServiceItem[];
  locations: LocationItem[];
}

export function Footer({ settings, services, locations }: FooterProps) {
  const telHref = `tel:${settings.phone.replace(/[^+\d]/g, "")}`;
  const mailHref = `mailto:${settings.email}`;

  return (
    <footer className="border-t border-[#B39765]/30 bg-[#EDE5D8] text-[#252525] pb-24 lg:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Official Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/images/pbc-logo.png"
                alt="Punjab Bhangra Crew official logo"
                width={52}
                height={56}
                className="h-14 w-auto object-contain"
              />
              <div>
                <p className="font-editorial text-2xl font-semibold text-[#252525]">
                  {settings.brandName}
                </p>
                <p className="text-xs text-[#625D55]">{settings.tagline}</p>
              </div>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#625D55]">
              High-energy Punjabi Bhangra performances, dhol players, live
              music, Band Baja, and interactive cultural workshops led by{" "}
              {settings.founderName} across the United Kingdom.
            </p>
            <div className="mt-6 space-y-2.5 text-sm text-[#252525]">
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#722F37]" />
                <a href={telHref} className="hover:text-[#722F37]">
                  {settings.phone}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#722F37]" />
                <a href={mailHref} className="hover:text-[#722F37]">
                  {settings.email}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#722F37]" />
                <span className="text-[#625D55]">{settings.officeAddress}</span>
              </p>
            </div>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <p className="eyebrow">Entertainment Services</p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#625D55]">
              {services.map((srv) => (
                <li key={srv.slug}>
                  <Link
                    href={`/services/${srv.slug}`}
                    className="transition-colors hover:text-[#722F37]"
                  >
                    {srv.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore Links */}
          <div className="lg:col-span-2">
            <p className="eyebrow">Explore</p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#625D55]">
              <li>
                <Link href="/corporate-events" className="hover:text-[#722F37]">
                  Corporate Events
                </Link>
              </li>
              <li>
                <Link href="/weddings" className="hover:text-[#722F37]">
                  Weddings
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-[#722F37]">
                  Image Gallery
                </Link>
              </li>
              <li>
                <Link href="/gallery#videos" className="hover:text-[#722F37]">
                  Video Gallery
                </Link>
              </li>
              <li>
                <Link href="/locations" className="hover:text-[#722F37]">
                  UK Locations
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#722F37]">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#722F37]">
                  Contact &amp; Booking
                </Link>
              </li>
            </ul>
          </div>

          {/* Verified UK Cities & Booking */}
          <div className="lg:col-span-3">
            <p className="eyebrow">UK Service Areas</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {locations.slice(0, 8).map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/locations/${loc.slug}`}
                  className="rounded-full border border-[#252525]/15 bg-[#FAF7F0] px-3 py-1 text-xs text-[#252525] transition-colors hover:border-[#722F37] hover:text-[#722F37]"
                >
                  {loc.city}
                </Link>
              ))}
            </div>

            <div className="mt-6 rounded-xl border border-[#B39765]/35 bg-[#FAF7F0] p-4">
              <p className="font-editorial text-lg text-[#252525]">
                Planning an Event?
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#625D55]">
                {settings.insuranceNote}
              </p>
              <Link
                href="/book"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#722F37] hover:underline"
              >
                Enquire Online
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Legal, Social Logos & Credit Bar */}
        <div className="mt-12 flex flex-col gap-5 border-t border-[#252525]/15 pt-8 text-xs text-[#625D55] lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1">
            <p>
              &copy; {new Date().getFullYear()} {settings.brandName} (
              punjabbhangracrew.com). All rights reserved.
            </p>
            <p className="font-medium text-[#722F37]">
              Created by coderwithcloud
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-[#722F37]">
              Privacy Policy
            </Link>
            <Link href="/cookie-policy" className="hover:text-[#722F37]">
              Cookie Policy
            </Link>
            <Link href="/terms" className="hover:text-[#722F37]">
              Terms
            </Link>
            <Link href="/booking-policy" className="hover:text-[#722F37]">
              Booking Policy
            </Link>
            <Link href="/admin" className="font-medium text-[#252525] hover:text-[#722F37]">
              Admin
            </Link>

            {/* Instagram & Facebook Logos */}
            <div className="flex items-center gap-2.5 pl-1">
              <a
                href={
                  settings.instagramUrl ||
                  "https://www.instagram.com/punjab_bhangra_crew/"
                }
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Punjab Bhangra Crew on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#252525]/15 bg-[#FAF7F0] text-[#252525] transition-colors hover:border-[#722F37] hover:text-[#722F37]"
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
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#252525]/15 bg-[#FAF7F0] text-[#252525] transition-colors hover:border-[#722F37] hover:text-[#722F37]"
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
