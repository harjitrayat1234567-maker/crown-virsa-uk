"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X, ArrowUpRight, Phone } from "lucide-react";
import { ServiceItem } from "@/types";

interface HeaderProps {
  brandName: string;
  phone: string;
  services: ServiceItem[];
}

export function Header({ brandName, phone, services }: HeaderProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services/dhol-players", hasMega: true },
    { label: "Corporate", href: "/corporate-events" },
    { label: "Weddings", href: "/weddings" },
    { label: "Gallery", href: "/gallery" },
    { label: "Videos", href: "/gallery#videos" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  const telHref = `tel:${phone.replace(/[^+\d]/g, "")}`;

  return (
    <>
      <header
        onMouseLeave={() => setMegaOpen(false)}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled || megaOpen
            ? "border-b border-[#B39765]/30 bg-[#FAF7F0]/95 shadow-[0_8px_30px_rgba(37,37,37,0.06)] backdrop-blur-md"
            : "border-b border-[#252525]/10 bg-[#FAF7F0]/88 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
          {/* Official Punjab Bhangra Crew Logo (Original Aspect Ratio Preserved) */}
          <Link
            href="/"
            className="flex items-center gap-3 focus:outline-none"
            aria-label={`${brandName} Home`}
          >
            <Image
              src="/images/pbc-logo.png"
              alt="Punjab Bhangra Crew official logo"
              width={48}
              height={52}
              priority
              className="h-12 w-auto object-contain"
            />
            <div className="flex flex-col">
              <span className="font-editorial text-xl font-semibold tracking-tight text-[#252525] sm:text-2xl">
                {brandName}
              </span>
              <span className="text-[11px] font-medium text-[#625D55]">
                United Kingdom
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {navItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : item.hasMega
                  ? pathname.startsWith("/services")
                  : pathname === item.href.split("#")[0];

              if (item.hasMega) {
                return (
                  <button
                    key={item.label}
                    type="button"
                    onMouseEnter={() => setMegaOpen(true)}
                    onClick={() => setMegaOpen((v) => !v)}
                    aria-expanded={megaOpen}
                    className={`flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                      isActive || megaOpen
                        ? "text-[#722F37]"
                        : "text-[#252525] hover:text-[#722F37]"
                    }`}
                  >
                    {item.label}
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        megaOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                );
              }

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onMouseEnter={() => setMegaOpen(false)}
                  className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-[#722F37]"
                      : "text-[#252525] hover:text-[#722F37]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTAs + Mobile Menu Button */}
          <div className="flex items-center gap-2.5">
            <a
              href={telHref}
              aria-label={`Call ${brandName} on ${phone}`}
              className="hidden min-h-[42px] items-center gap-1.5 rounded-full border border-[#252525]/15 px-3.5 py-2 text-xs font-medium text-[#252525] transition-colors hover:border-[#722F37] hover:text-[#722F37] xl:inline-flex"
            >
              <Phone className="h-3.5 w-3.5 text-[#722F37]" />
              <span>{phone}</span>
            </a>

            <Link
              href="/book"
              className="hidden min-h-[44px] items-center gap-1.5 rounded-full bg-[#252525] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#FAF7F0] transition-colors hover:bg-[#722F37] lg:inline-flex"
            >
              Enquire Now
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#252525]/20 bg-[#F5F0E7] text-[#252525] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Desktop Services Mega Menu */}
        <AnimatePresence>
          {megaOpen && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="hidden border-t border-[#B39765]/25 bg-[#FAF7F0] shadow-xl lg:block"
            >
              <div className="mx-auto grid max-w-7xl grid-cols-12 gap-8 px-10 py-8">
                <div className="col-span-3 flex flex-col justify-between border-r border-[#252525]/10 pr-6">
                  <div>
                    <p className="eyebrow">Our Services</p>
                    <h3 className="mt-2 font-editorial text-2xl text-[#252525]">
                      Authentic Punjabi Entertainment
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#625D55]">
                      Tailored performances, live music, and cultural workshops
                      for weddings, corporate events, and festivals across the UK.
                    </p>
                  </div>
                  <Link
                    href="/book"
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#722F37] hover:underline"
                  >
                    Request Availability
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="col-span-9 grid grid-cols-3 gap-4">
                  {services.map((srv) => (
                    <Link
                      key={srv.slug}
                      href={`/services/${srv.slug}`}
                      className="group flex items-start gap-3 rounded-xl border border-[#252525]/10 bg-[#F5F0E7] p-3 transition-colors hover:border-[#B39765]"
                    >
                      <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-lg">
                        <Image
                          src={srv.heroImage}
                          alt={srv.heroAlt}
                          fill
                          sizes="80px"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="font-editorial text-lg leading-tight text-[#252525] group-hover:text-[#722F37]">
                          {srv.shortTitle}
                        </p>
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#625D55]">
                          {srv.tagline}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Full-Screen Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 flex flex-col bg-[#FAF7F0] text-[#252525] lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <div className="flex h-20 items-center justify-between border-b border-[#252525]/10 px-4">
              <div className="flex items-center gap-2.5">
                <Image
                  src="/images/pbc-logo.png"
                  alt="Punjab Bhangra Crew logo"
                  width={38}
                  height={42}
                  className="h-10 w-auto object-contain"
                />
                <span className="font-editorial text-xl font-semibold text-[#252525]">
                  {brandName}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#252525]/20 bg-[#F5F0E7]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-6">
              <div className="space-y-1">
                {navItems
                  .filter((i) => !i.hasMega)
                  .map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="flex min-h-[48px] items-center justify-between border-b border-[#252525]/10 py-3 font-editorial text-2xl text-[#252525] hover:text-[#722F37]"
                    >
                      {item.label}
                      <ArrowUpRight className="h-4 w-4 text-[#B39765]" />
                    </Link>
                  ))}
              </div>

              <div className="mt-7">
                <p className="eyebrow">Entertainment Services</p>
                <div className="mt-3 flex gap-3 overflow-x-auto pb-2 no-scrollbar">
                  {services.map((srv) => (
                    <Link
                      key={srv.slug}
                      href={`/services/${srv.slug}`}
                      className="flex w-44 shrink-0 flex-col overflow-hidden rounded-xl border border-[#252525]/10 bg-[#F5F0E7]"
                    >
                      <div className="relative h-24 w-full">
                        <Image
                          src={srv.heroImage}
                          alt={srv.heroAlt}
                          fill
                          sizes="176px"
                          className="object-cover"
                        />
                      </div>
                      <span className="p-3 font-editorial text-base text-[#252525]">
                        {srv.shortTitle}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-[#252525]/10 bg-[#F5F0E7] p-4 pb-safe space-y-2.5">
              <a
                href={telHref}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#252525]/20 bg-[#FAF7F0] text-xs font-semibold text-[#252525]"
              >
                <Phone className="h-4 w-4 text-[#722F37]" />
                Call {phone}
              </a>
              <Link
                href="/book"
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#252525] px-6 py-3 text-xs font-semibold text-[#FAF7F0]"
              >
                Enquire Now
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
