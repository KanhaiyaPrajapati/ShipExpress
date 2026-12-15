import Image from "next/image";
import {
  MapPin,
  MapPinCheck,
  MessageSquareText,
  Package,
  Send,
} from "lucide-react";
import homeData from "@/data/home.json";
import SectionHeading from "./SectionHeading";

const STEP_ICONS = {
  MessageSquareText,
  Package,
  Send,
  MapPinCheck,
};

export default function Destinations() {
  const { destinations } = homeData;

  return (
    <section
      aria-labelledby="destinations-heading"
      className="relative overflow-hidden bg-[#0C1B2E] py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-12 h-72 w-72 rounded-full bg-[#FF5800]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-12 h-80 w-80 rounded-full bg-[#1976D2]/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={destinations.eyebrow}
          title={destinations.heading}
          description={destinations.description}
          light
        />

        {/* Destinations Grid */}
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {destinations.items.map((dest) => (
            <div
              key={dest.name}
              className="group relative overflow-hidden rounded-2xl border border-white/15 bg-[#071220] shadow-lg transition-all duration-300 hover:-translate-y-1.5 hover:border-[#FF5800]/60"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden lg:aspect-[3/4]">
                <Image
                  src={dest.image}
                  alt={dest.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#071220] via-[#071220]/35 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-5">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FF5800]/90 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                  <MapPin className="h-3 w-3" />
                  <span>{dest.label}</span>
                </div>
                <h3 className="mt-2 text-xl font-bold text-white">
                  {dest.name}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Four-Step Shipping Process Timeline */}
        <div className="mt-16 rounded-3xl bg-white p-7 shadow-2xl sm:p-10 lg:p-12">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#FF5800]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#FF5800]">
              {destinations.processBadge}
            </span>
            <h3 className="mt-3 text-2xl font-bold text-[#0C1B2E] sm:text-3xl">
              {destinations.processHeading}
            </h3>
            <p className="mt-2.5 text-sm text-slate-600 sm:text-base">
              {destinations.processSubheading}
            </p>
          </div>

          <div className="relative mt-12">
            <div
              aria-hidden="true"
              className="absolute left-[12.5%] right-[12.5%] top-8 hidden h-0.5 bg-gradient-to-r from-[#FF5800] via-[#0C1B2E]/25 to-[#FF5800] lg:block"
            />

            <ol className="relative flex flex-col gap-8 lg:grid lg:grid-cols-4 lg:gap-6">
              {destinations.steps.map((item, idx) => {
                const IconComponent = STEP_ICONS[item.icon] || Package;
                const isLast = idx === destinations.steps.length - 1;
                return (
                  <li
                    key={item.step}
                    className="relative flex items-start gap-5 lg:flex-col lg:items-center lg:text-center"
                  >
                    {!isLast && (
                      <div
                        aria-hidden="true"
                        className="absolute left-7 top-14 -bottom-8 w-0.5 bg-slate-200 lg:hidden"
                      />
                    )}

                    <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#0C1B2E] text-white shadow-md ring-4 ring-white transition-colors duration-200 hover:bg-[#FF5800] lg:h-16 lg:w-16">
                      <IconComponent className="h-6 w-6" />
                      <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#FF5800] text-[11px] font-bold text-white ring-2 ring-white">
                        {item.step}
                      </span>
                    </div>

                    <div className="pt-1 lg:pt-2">
                      <h4 className="text-lg font-bold text-[#0C1B2E]">
                        {item.title}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                        {item.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
