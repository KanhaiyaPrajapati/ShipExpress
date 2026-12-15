import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Globe, Headset, ShieldCheck, Truck } from "lucide-react";
import CtaBanner from "@/components/CtaBanner";
import PageBanner from "@/components/PageBanner";
import SectionHeading from "@/components/SectionHeading";
import aboutData from "@/data/about.json";

const ICON_MAP = {
  Truck,
  Globe,
  Headset,
  ShieldCheck,
};

export const metadata = {
  title: aboutData.seo.title,
  description: aboutData.seo.description,
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  const { banner, story, pillars, whoWeServe, ctaBanner } = aboutData;

  return (
    <>
      <PageBanner
        eyebrow={banner.eyebrow}
        heading={banner.heading}
        description={banner.description}
        image={banner.image}
        imageAlt={banner.imageAlt}
        breadcrumbLabel="About Us"
      />

      {/* Story & Mission Section */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow={story.eyebrow}
                title={story.heading}
                align="left"
              />
              <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600">
                {story.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-8">
                <Link
                  href={story.cta.href}
                  className="inline-flex items-center gap-2 rounded-full bg-[#0C1B2E] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FF5800]"
                >
                  <span>{story.cta.label}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl shadow-xl ring-1 ring-slate-900/5">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={story.image}
                    alt={story.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Courier Principles */}
      <section className="bg-[#F4F7FB] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={pillars.eyebrow}
            title={pillars.heading}
            description={pillars.description}
          />

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.items.map((item) => {
              const IconComponent = ICON_MAP[item.icon] || ShieldCheck;
              return (
                <div
                  key={item.title}
                  className="group rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#FF5800]/50 hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0C1B2E] text-white transition-colors group-hover:bg-[#FF5800]">
                    <IconComponent className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-[#0C1B2E]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Who We Serve */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={whoWeServe.eyebrow}
            title={whoWeServe.heading}
            description={whoWeServe.description}
          />

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {whoWeServe.groups.map((group) => (
              <article
                key={group.title}
                className="overflow-hidden rounded-3xl border border-slate-200 bg-[#F4F7FB] shadow-xs transition-shadow hover:shadow-lg"
              >
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src={group.image}
                    alt={group.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-7 sm:p-8">
                  <h3 className="text-xl font-bold text-[#0C1B2E]">
                    {group.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {group.description}
                  </p>
                  <ul className="mt-5 space-y-2.5 border-t border-slate-200/80 pt-5">
                    {group.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm font-medium text-[#0C1B2E]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5800]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        heading={ctaBanner.heading}
        description={ctaBanner.description}
        primaryCta={ctaBanner.primaryCta}
        secondaryCta={ctaBanner.secondaryCta}
      />
    </>
  );
}
