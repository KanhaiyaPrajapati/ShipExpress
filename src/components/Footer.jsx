"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Globe, Phone, X } from "lucide-react";
import siteData from "@/data/site.json";

export default function Footer() {
  const [activePolicy, setActivePolicy] = useState(null);
  const { brand, footer } = siteData;

  return (
    <footer className="bg-[#081322] text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Company Information */}
          <div>
            <Link href="/" aria-label="ShipXpress Home" className="inline-block">
              <Image
                src={brand.logos.transparent}
                alt={`${brand.name} — ${brand.tagline}`}
                width={704}
                height={288}
                className="h-16 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {footer.description}
            </p>
            <p className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#FF7A33]">
              <Globe className="h-3.5 w-3.5" />
              <span>{brand.tagline}.</span>
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-3">
              {footer.quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-300 transition-colors hover:text-[#FF5800]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Our Services
            </h3>
            <ul className="mt-4 space-y-3">
              {footer.servicesLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-300 transition-colors hover:text-[#FF5800]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Information */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Contact Information
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li>
                <a
                  href={brand.phoneHref}
                  className="inline-flex items-center gap-2 font-semibold text-white transition-colors hover:text-[#FF5800]"
                >
                  <Phone className="h-4 w-4 text-[#FF5800]" />
                  <span>{brand.phone}</span>
                </a>
              </li>
              <li>{brand.businessType}.</li>
              <li className="text-xs text-slate-400">
                {brand.destinationsSummary}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row">
          <p>{brand.copyright}</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setActivePolicy("privacy")}
              className="transition-colors hover:text-white"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setActivePolicy("terms")}
              className="transition-colors hover:text-white"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>

      {/* Policy Modal */}
      {activePolicy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="policy-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          onClick={() => setActivePolicy(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white p-6 text-[#0C1B2E] shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h4 id="policy-modal-title" className="text-lg font-bold">
                {footer.policies[activePolicy].title}
              </h4>
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                aria-label="Close dialog"
                className="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-100 hover:text-[#0C1B2E]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
              {footer.policies[activePolicy].body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                className="rounded-xl bg-[#0C1B2E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#FF5800]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
