"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, Phone, X } from "lucide-react";
import siteData from "@/data/site.json";

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { brand, navLinks, headerCta } = siteData;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  const isRouteActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full border-b border-white/10 bg-[#081322]/95 text-white backdrop-blur-md transition-shadow duration-300 ${
          scrolled ? "shadow-lg shadow-black/25" : ""
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between sm:h-[88px] lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-6">
            {/* Left: Transparent ShipXpress Logo (no background box) */}
            <div className="flex items-center justify-start">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                aria-label="ShipXpress Home"
                className="inline-flex items-center py-1 transition-opacity duration-200 hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5800]"
              >
                <Image
                  src={brand.logos.transparent}
                  alt={`${brand.name} — ${brand.tagline}`}
                  width={704}
                  height={288}
                  priority
                  className="h-12 w-auto object-contain sm:h-14 lg:h-[60px]"
                />
              </Link>
            </div>

            {/* Center: Desktop Navigation Links */}
            <nav
              aria-label="Primary Navigation"
              className="hidden items-center justify-center gap-8 lg:flex"
            >
              {navLinks.map((link) => {
                const active = isRouteActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`group relative py-2 text-[15px] font-semibold tracking-tight transition-colors duration-200 ${
                      active
                        ? "text-[#FF5800]"
                        : "text-slate-200 hover:text-[#FF5800]"
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute inset-x-0 bottom-0 h-0.5 origin-center rounded-full bg-[#FF5800] transition-transform duration-200 ${
                        active
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>

            {/* Right: Desktop CTA & Mobile Hamburger */}
            <div className="flex items-center justify-end gap-3">
              <Link
                href={headerCta.href}
                className="hidden items-center gap-2 rounded-full bg-[#FF5800] px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-[#FF5800]/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E04B00] hover:shadow-md hover:shadow-[#FF5800]/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-white lg:inline-flex"
              >
                <span>{headerCta.label}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation"
                aria-label="Open navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition-colors hover:border-[#FF5800] hover:text-[#FF5800] lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Right-Side Slide-Over Drawer */}
      <div
        className={`fixed inset-0 z-50 lg:hidden ${
          mobileOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
        aria-hidden={!mobileOpen}
      >
        {/* Backdrop */}
        <div
          onClick={() => setMobileOpen(false)}
          className={`fixed inset-0 bg-black/65 backdrop-blur-xs transition-opacity duration-300 ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Right Drawer Panel */}
        <aside
          id="mobile-navigation"
          aria-label="Mobile Navigation Drawer"
          className={`fixed bottom-0 right-0 top-0 flex w-72 max-w-[85vw] flex-col border-l border-white/10 bg-[#081322] text-white shadow-2xl transition-transform duration-300 ease-in-out sm:w-80 ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              aria-label="ShipXpress Home"
              className="inline-flex items-center"
            >
              <Image
                src={brand.logos.transparent}
                alt={`${brand.name} — ${brand.tagline}`}
                width={704}
                height={288}
                className="h-11 w-auto object-contain"
              />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition-colors hover:border-[#FF5800] hover:text-[#FF5800]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Drawer Links */}
          <nav
            aria-label="Mobile Navigation"
            className="flex flex-1 flex-col gap-1.5 overflow-y-auto px-4 py-6"
          >
            {navLinks.map((link) => {
              const active = isRouteActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-base font-semibold transition-colors ${
                    active
                      ? "border border-[#FF5800]/30 bg-[#FF5800]/15 text-[#FF5800]"
                      : "text-slate-200 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <span>{link.label}</span>
                  {active && (
                    <span className="h-2 w-2 rounded-full bg-[#FF5800]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Drawer Bottom Actions */}
          <div className="space-y-3 border-t border-white/10 px-4 py-5">
            <Link
              href={headerCta.href}
              onClick={() => setMobileOpen(false)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF5800] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#E04B00]"
            >
              <span>{headerCta.label}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <a
              href={brand.phoneHref}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-[#FF5800] hover:text-white"
            >
              <Phone className="h-4 w-4 text-[#FF5800]" />
              <span>{brand.phone}</span>
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}
