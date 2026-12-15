import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Globe, Headset, ShieldCheck, Truck } from "lucide-react";
import homeData from "@/data/home.json";
import SectionHeading from "./SectionHeading";

const ICON_MAP = {
  Truck,
  Globe,
  Headset,
  ShieldCheck,
};

export default function About() {
  const { aboutPreview } = homeData;

  return (
    <section aria-labelledby="about-heading" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Courier & Logistics Image */}
          <div className="relative lg:col-span-5">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -bottom-4 -left-4 h-full w-full rounded-3xl border-2 border-[#FF5800]/25 bg-[#F4F7FB]"
              />
              <div className="relative overflow-hidden rounded-3xl shadow-xl ring-1 ring-slate-900/5">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={aboutPreview.image}
                    alt={aboutPreview.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover transition-transform duration-500 hover:scale-[1.02]"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0C1B2E]/90 via-[#0C1B2E]/40 to-transparent p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#FF7A33]">
                    {aboutPreview.imageBadgeEyebrow}
                  </p>
                  <p className="mt-1 text-base font-semibold text-white">
                    {aboutPreview.imageBadgeText}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Heading, Description, Key Features & CTA */}
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow={aboutPreview.eyebrow}
              title={aboutPreview.heading}
              description={aboutPreview.description}
              align="left"
            />

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {aboutPreview.highlights.map((item) => {
                const IconComponent = ICON_MAP[item.icon] || ShieldCheck;
                return (
                  <div
                    key={item.title}
                    className="group rounded-2xl border border-slate-200/90 bg-[#F4F7FB] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF5800]/40 hover:bg-white hover:shadow-md"
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0C1B2E] text-white transition-colors duration-200 group-hover:bg-[#FF5800]">
                        <IconComponent className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-[#0C1B2E]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={aboutPreview.ctaHref}
                className="inline-flex items-center gap-2 rounded-full bg-[#0C1B2E] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FF5800] hover:shadow-md"
              >
                <span>{aboutPreview.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
