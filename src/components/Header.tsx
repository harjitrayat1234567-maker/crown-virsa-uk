"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { ServiceItem } from "@/types";
import { MagneticButton } from "./MotionPrimitives";

interface HeaderProps {
  brandName: string;
  services: ServiceItem[];
}

export function Header({ brandName, services }: HeaderProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Our Services", href: "/services/dhol-players", hasMega: true },
    { label: "Corporate Events", href: "/corporate-events" },
    { label: "Weddings", href: "/weddings" },
    { label: "Gallery", href: "/gallery" },
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <>
      <header
        onMouseLeave={() => setMegaOpen(false)}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled || megaOpen
            ? "bg-[#0B0B0D]/90 backdrop-blur-xl border-b border-[#D4AF37]/20 shadow-[0_12px_40px_rgba(0,0,0,0.45)]"
            : "bg-[#0B0B0D]/35 backdrop-blur-md border-b border-white/10"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
          {/* Brand Mark */}
          <Link
            href="/"
            className="group flex items-center gap-3 focus:outline-none"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/60 bg-[#681D2C]/40 font-editorial text-lg font-semibold tracking-wider text-[#D4AF37] transition-colors group-hover:border-[#D4AF37]">
              CV
            </span>
            <div className="flex flex-col">
              <span className="font-editorial text-xl tracking-wide text-[#F8F5EE]">
                {brandName}
              </span>
              <span className="text-[10px] uppercase tracking-[0.26em] text-[#D4AF37]">
                United Kingdom
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-6 lg:flex xl:gap-8"
          >
            {navItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(
                      item.hasMega ? "/services" : item.href
                    );

              if (item.hasMega) {
                return (
                  <button
                    key={item.label}
                    type="button"
                    onMouseEnter={() => setMegaOpen(true)}
                    onClick={() => setMegaOpen((v) => !v)}
                    aria-expanded={megaOpen}
                    className={`flex items-center gap-1.5 py-2 text-xs font-medium uppercase tracking-[0.16em] transition-colors ${
                      isActive || megaOpen
                        ? "text-[#D4AF37]"
                        : "text-[#F8F5EE]/85 hover:text-[#D4AF37]"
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
                  className={`py-2 text-xs font-medium uppercase tracking-[0.16em] transition-colors ${
                    isActive
                      ? "text-[#D4AF37]"
                      : "text-[#F8F5EE]/85 hover:text-[#D4AF37]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Menu Button */}
          <div className="flex items-center gap-3">
            <MagneticButton className="hidden lg:inline-block">
              <Link
                href="/book"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#D4AF37] bg-[#D4AF37] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B0B0D] transition-all hover:bg-[#e3c356]"
              >
                Book Your Event
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-white/5 text-[#F8F5EE] transition-colors hover:border-[#D4AF37] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Desktop Animated Services Mega Menu */}
        <AnimatePresence>
          {megaOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="hidden border-t border-[#D4AF37]/20 bg-[#0B0B0D]/95 backdrop-blur-2xl lg:block"
            >
              <div className="mx-auto grid max-w-7xl grid-cols-12 gap-8 px-10 py-8">
                <div className="col-span-3 flex flex-col justify-between border-r border-white/10 pr-6">
                  <div>
                    <p className="eyebrow text-[#D4AF37]">Our Disciplines</p>
                    <h3 className="mt-3 font-editorial text-2xl text-[#F8F5EE]">
                      Curated Punjabi Artistry for British Stages
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#F8F5EE]/70">
                      Every ensemble is rehearsed, insured, and tailored to your
                      venue, dress code, and running order.
                    </p>
                  </div>
                  <Link
                    href="/book"
                    className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37] hover:underline"
                  >
                    Request a Bespoke Proposal
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="col-span-9 grid grid-cols-3 gap-4">
                  {services.map((srv) => (
                    <Link
                      key={srv.slug}
                      href={`/services/${srv.slug}`}
                      className="group flex items-start gap-3.5 rounded-xl border border-white/10 bg-white/[0.02] p-3 transition-all hover:border-[#D4AF37]/50 hover:bg-white/[0.05]"
                    >
                      <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-lg border border-white/10">
                        <Image
                          src={srv.heroImage}
                          alt={srv.heroAlt}
                          fill
                          sizes="80px"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="font-editorial text-lg leading-tight text-[#F8F5EE] group-hover:text-[#D4AF37]">
                          {srv.shortTitle}
                        </p>
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#F8F5EE]/65">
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

      {/* Full-Screen Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex flex-col bg-[#0B0B0D] text-[#F8F5EE] lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <div className="flex h-20 items-center justify-between border-b border-white/10 px-5">
              <span className="font-editorial text-xl text-[#D4AF37]">
                {brandName}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/40 text-[#F8F5EE]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-8">
              <div className="space-y-2">
                {navItems
                  .filter((i) => !i.hasMega)
                  .map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="flex min-h-[48px] items-center justify-between border-b border-white/10 py-3 font-editorial text-2xl text-[#F8F5EE] hover:text-[#D4AF37]"
                    >
                      {item.label}
                      <ArrowUpRight className="h-4 w-4 text-[#D4AF37]/70" />
                    </Link>
                  ))}
              </div>

              <div className="mt-8">
                <p className="eyebrow text-[#D4AF37]">Entertainment Services</p>
                <div className="mt-4 grid grid-cols-1 gap-2">
                  {services.map((srv) => (
                    <Link
                      key={srv.slug}
                      href={`/services/${srv.slug}`}
                      className="flex min-h-[44px] items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-[#F8F5EE]/90 hover:border-[#D4AF37]/50"
                    >
                      <span>{srv.title}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#D4AF37]" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-white/10 p-5 pb-safe">
              <Link
                href="/book"
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#D4AF37] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#0B0B0D]"
              >
                Book Your Event
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
