"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X, ArrowUpRight, Phone } from "lucide-react";
import { ServiceItem } from "@/types";
import { MagneticButton } from "./MotionPrimitives";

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
    const onScroll = () => setScrolled(window.scrollY > 28);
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
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4"
      >
        <div
          className={`mx-auto flex h-16 max-w-7xl items-center justify-between rounded-full border px-4 transition-all duration-500 sm:h-[68px] sm:px-6 ${
            scrolled || megaOpen
              ? "border-[#C8A45D]/35 bg-[#141210]/88 shadow-[0_18px_45px_rgba(0,0,0,0.48)] backdrop-blur-2xl"
              : "border-white/15 bg-[#141210]/60 shadow-[0_10px_30px_rgba(0,0,0,0.28)] backdrop-blur-xl"
          }`}
        >
          {/* Official Punjab Bhangra Crew Logo in Crisp Ivory Badge */}
          <Link
            href="/"
            className="flex items-center gap-3 focus:outline-none"
            aria-label={`${brandName} Home`}
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FAF7F0] p-1 shadow-sm">
              <Image
                src="/images/pbc-logo.png"
                alt="Punjab Bhangra Crew official logo"
                width={34}
                height={38}
                priority
                className="h-8 w-auto object-contain"
              />
            </span>
            <div className="flex flex-col">
              <span className="font-editorial text-lg tracking-wide text-[#F6F1E7] sm:text-xl">
                {brandName}
              </span>
              <span className="text-[9px] uppercase tracking-[0.26em] text-[#C8A45D]">
                United Kingdom
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-2 py-1 lg:flex"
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
                    className={`flex items-center gap-1 rounded-full px-3 py-2 text-[11px] font-medium uppercase tracking-[0.14em] transition-all ${
                      isActive || megaOpen
                        ? "bg-white/10 text-[#C8A45D]"
                        : "text-[#F6F1E7]/85 hover:bg-white/5 hover:text-[#C8A45D]"
                    }`}
                  >
                    {item.label}
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-300 ${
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
                  className={`rounded-full px-3 py-2 text-[11px] font-medium uppercase tracking-[0.14em] transition-all ${
                    isActive
                      ? "bg-white/10 text-[#C8A45D]"
                      : "text-[#F6F1E7]/85 hover:bg-white/5 hover:text-[#C8A45D]"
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
              className="hidden min-h-[40px] items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-[11px] font-medium text-[#F6F1E7] transition-colors hover:border-[#C8A45D] hover:text-[#C8A45D] xl:inline-flex"
            >
              <Phone className="h-3.5 w-3.5 text-[#C8A45D]" />
              <span>{phone}</span>
            </a>

            <MagneticButton className="hidden lg:inline-block">
              <Link
                href="/book"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#C8A45D] px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0E0D0C] transition-all hover:bg-[#dcc084]"
              >
                Enquire Now
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-[#F6F1E7] backdrop-blur-md transition-colors hover:border-[#C8A45D] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Desktop Glassy Rounded Services Mega Menu */}
        <AnimatePresence>
          {megaOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.99 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mt-2.5 hidden max-w-7xl rounded-3xl border border-[#C8A45D]/25 bg-[#141210]/92 p-7 shadow-[0_28px_70px_rgba(0,0,0,0.6)] backdrop-blur-2xl lg:block"
            >
              <div className="grid grid-cols-12 gap-8">
                <div className="col-span-3 flex flex-col justify-between border-r border-white/10 pr-6">
                  <div>
                    <p className="eyebrow text-[#C8A45D]">Our Services</p>
                    <h3 className="mt-3 font-editorial text-2xl text-[#F6F1E7]">
                      Authentic Punjabi Entertainment
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#F6F1E7]/70">
                      Performances, live music, and cultural workshops tailored
                      for weddings, corporate events, and festivals across the UK.
                    </p>
                  </div>
                  <Link
                    href="/book"
                    className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A45D] hover:underline"
                  >
                    Enquire Now
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="col-span-9 grid grid-cols-3 gap-3.5">
                  {services.map((srv) => (
                    <Link
                      key={srv.slug}
                      href={`/services/${srv.slug}`}
                      className="group flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/[0.04] p-3 transition-all hover:border-[#C8A45D]/50 hover:bg-white/[0.08]"
                    >
                      <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl border border-white/10">
                        <Image
                          src={srv.heroImage}
                          alt={srv.heroAlt}
                          fill
                          sizes="80px"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="font-editorial text-lg leading-tight text-[#F6F1E7] group-hover:text-[#C8A45D]">
                          {srv.shortTitle}
                        </p>
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#F6F1E7]/65">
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

      {/* Glassy Rounded Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex flex-col bg-[#0E0D0C]/85 p-3 backdrop-blur-2xl lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#171513]/92 text-[#F6F1E7] shadow-2xl">
              <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FAF7F0] p-1">
                    <Image
                      src="/images/pbc-logo.png"
                      alt="Punjab Bhangra Crew logo"
                      width={28}
                      height={32}
                      className="h-7 w-auto object-contain"
                    />
                  </span>
                  <span className="font-editorial text-xl text-[#C8A45D]">
                    {brandName}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 text-[#F6F1E7]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-6">
                <div className="space-y-1.5">
                  {navItems
                    .filter((i) => !i.hasMega)
                    .map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="flex min-h-[48px] items-center justify-between rounded-2xl px-3.5 py-2.5 font-editorial text-2xl text-[#F6F1E7] transition-colors hover:bg-white/5 hover:text-[#C8A45D]"
                      >
                        {item.label}
                        <ArrowUpRight className="h-4 w-4 text-[#C8A45D]/70" />
                      </Link>
                    ))}
                </div>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <p className="eyebrow px-2 text-[#C8A45D]">
                    Entertainment Services
                  </p>
                  <div className="mt-3 flex gap-3 overflow-x-auto pb-2 no-scrollbar">
                    {services.map((srv) => (
                      <Link
                        key={srv.slug}
                        href={`/services/${srv.slug}`}
                        className="flex w-44 shrink-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]"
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
                        <span className="p-3 font-editorial text-base text-[#F6F1E7]">
                          {srv.shortTitle}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-2 border-t border-white/10 p-4 pb-safe">
                <a
                  href={telHref}
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 text-xs font-semibold text-[#F6F1E7]"
                >
                  <Phone className="h-4 w-4 text-[#C8A45D]" />
                  Call {phone}
                </a>
                <Link
                  href="/book"
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#C8A45D] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#0E0D0C]"
                >
                  Enquire Now
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
