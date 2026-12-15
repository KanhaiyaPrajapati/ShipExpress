import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Globe, Package, PhoneCall, ShieldCheck } from "lucide-react";
import homeData from "@/data/home.json";
import siteData from "@/data/site.json";

export default function Hero() {
  const { hero, destinations } = homeData;
  const { brand } = siteData;

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-[#0C1B2E] text-white"
    >
      {/* Background atmospheric image + corporate navy overlay */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src={hero.image}
          alt=""
          fill
          priority
          sizes="100vw"
          aria-hidden="true"
          className="object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#071220]/95 via-[#0C1B2E]/90 to-[#142D4C]/85" />
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#FF5800]/15 blur-3xl" />
        <div className="absolute -bottom-32 left-1/4 h-80 w-80 rounded-full bg-[#1976D2]/15 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Content Column */}
          <div className="animate-fade-in-up lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#FF5800]/35 bg-[#FF5800]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#FF7A33]">
              <span className="h-2 w-2 rounded-full bg-[#FF5800]" />
              <span>{hero.eyebrow}</span>
            </div>

            <h1
              id="hero-heading"
              className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.12]"
            >
              {hero.headingStart}{" "}
              <span className="text-[#FF5800]">{hero.headingHighlight}</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {hero.description}
            </p>

            {/* Business Highlight Strip */}
            <div className="mt-6 inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-100 backdrop-blur-sm">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#FF5800]" />
              <span>{hero.highlight}</span>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={hero.primaryCta.href}
                className="inline-flex items-center gap-2 rounded-full bg-[#FF5800] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#FF5800]/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E04B00] hover:shadow-xl hover:shadow-[#FF5800]/30 sm:text-base"
              >
                <span>{hero.primaryCta.label}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href={hero.secondaryCta.href}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/15 sm:text-base"
              >
                <PhoneCall className="h-4 w-4 text-[#FF5800]" />
                <span>{hero.secondaryCta.label}</span>
              </Link>
            </div>

            {/* Service Destinations Overview */}
            <div className="mt-10 border-t border-white/10 pt-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Connecting Canada to Key Destinations
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {destinations.items.map((dest) => (
                  <Link
                    key={dest.name}
                    href="/services#international"
                    className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-200 transition-colors hover:border-[#FF5800]/60 hover:bg-[#FF5800]/15 hover:text-white"
                  >
                    {dest.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Right Visual Column */}
          <div className="animate-fade-in-up-delay relative lg:col-span-6">
            <div className="relative mx-auto max-w-xl lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-[#FF5800]/30 via-transparent to-[#1976D2]/30 blur-sm"
              />

              <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#071220] shadow-2xl">
                <div className="relative aspect-[4/3] w-full sm:aspect-[16/11]">
                  <Image
                    src={hero.image}
                    alt={hero.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#071220]/85 via-[#071220]/15 to-transparent" />

                <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#0C1B2E]/90 px-4 py-3 backdrop-blur-md">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FF5800]/15 text-[#FF5800]">
                      <Globe className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {brand.tagline}
                      </p>
                      <p className="text-xs text-slate-300">
                        {brand.businessType}
                      </p>
                    </div>
                  </div>
                  <a
                    href={brand.phoneHref}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#FF5800]"
                  >
                    <PhoneCall className="h-3.5 w-3.5" />
                    <span>{brand.phone}</span>
                  </a>
                </div>
              </div>

              <div className="animate-float-slow absolute -top-4 right-4 hidden items-center gap-2.5 rounded-2xl border border-slate-200/20 bg-white px-4 py-2.5 text-[#0C1B2E] shadow-xl sm:flex">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FF5800] text-white">
                  <Package className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-bold leading-tight text-[#0C1B2E]">
                    {hero.floatingBadge.title}
                  </p>
                  <p className="text-[11px] font-medium text-slate-500">
                    {hero.floatingBadge.subtitle}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
