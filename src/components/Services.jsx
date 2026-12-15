import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  Check,
  PackageCheck,
  PlaneTakeoff,
  Zap,
} from "lucide-react";
import homeData from "@/data/home.json";
import SectionHeading from "./SectionHeading";

const ICON_MAP = {
  PackageCheck,
  PlaneTakeoff,
  Zap,
  BriefcaseBusiness,
};

export default function Services() {
  const { servicesPreview } = homeData;

  return (
    <section
      aria-labelledby="services-heading"
      className="bg-[#F4F7FB] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={servicesPreview.eyebrow}
          title={servicesPreview.heading}
          description={servicesPreview.description}
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {servicesPreview.cards.map((service) => {
            const IconComponent = ICON_MAP[service.icon] || PackageCheck;
            return (
              <article
                key={service.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-[#FF5800]/50 hover:shadow-xl hover:shadow-slate-900/5"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-[#0C1B2E] transition-colors duration-300 group-hover:bg-[#FF5800]" />

                <div>
                  <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-[#FF5800]/10 text-[#FF5800] transition-colors duration-300 group-hover:bg-[#FF5800] group-hover:text-white">
                    <IconComponent className="h-6 w-6" />
                  </div>

                  <h3 className="mt-5 text-lg font-bold leading-snug text-[#0C1B2E]">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {service.summary}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                    {service.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-xs font-medium text-slate-700"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF5800]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-2">
                  <Link
                    href={service.href}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0C1B2E] transition-colors duration-200 group-hover:text-[#FF5800]"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Link
            href={servicesPreview.viewAllHref}
            className="inline-flex items-center gap-2 rounded-full bg-[#0C1B2E] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FF5800]"
          >
            <span>{servicesPreview.viewAllLabel}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
