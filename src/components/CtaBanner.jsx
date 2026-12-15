import Link from "next/link";
import { ArrowRight, PhoneCall } from "lucide-react";
import siteData from "@/data/site.json";

export default function CtaBanner({
  eyebrow,
  heading,
  description,
  primaryCta,
  secondaryCta,
}) {
  const { brand } = siteData;

  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#071220] via-[#0C1B2E] to-[#152E4F] px-6 py-12 text-white shadow-xl sm:px-12 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:py-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#FF5800]/20 blur-3xl"
          />

          <div className="relative max-w-2xl">
            {eyebrow && (
              <span className="inline-flex items-center gap-2 rounded-full bg-[#FF5800]/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#FF7A33]">
                {eyebrow}
              </span>
            )}
            <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
              {heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              {description}
            </p>
          </div>

          <div className="relative mt-8 flex flex-wrap items-center gap-4 lg:mt-0 lg:shrink-0">
            {primaryCta && (
              <Link
                href={primaryCta.href}
                className="inline-flex items-center gap-2 rounded-full bg-[#FF5800] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#FF5800]/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E04B00]"
              >
                <span>{primaryCta.label}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}

            {secondaryCta ? (
              <Link
                href={secondaryCta.href}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
              >
                <span>{secondaryCta.label}</span>
              </Link>
            ) : (
              <a
                href={brand.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
              >
                <PhoneCall className="h-4 w-4 text-[#FF5800]" />
                <span>{brand.phone}</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
