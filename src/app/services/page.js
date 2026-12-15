import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  Check,
  MapPin,
  PackageCheck,
  PlaneTakeoff,
  Zap,
} from "lucide-react";
import PageBanner from "@/components/PageBanner";
import SectionHeading from "@/components/SectionHeading";
import servicesData from "@/data/services.json";

const ICON_MAP = {
  PackageCheck,
  PlaneTakeoff,
  Zap,
  BriefcaseBusiness,
};

export const metadata = {
  title: servicesData.seo.title,
  description: servicesData.seo.description,
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesPage() {
  const { banner, servicesList, destinationsStrip, packagingTips } =
    servicesData;

  return (
    <>
      <PageBanner
        eyebrow={banner.eyebrow}
        heading={banner.heading}
        description={banner.description}
        image={banner.image}
        imageAlt={banner.imageAlt}
        breadcrumbLabel="Services"
      />

      {/* Detailed Courier Services List */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
          {servicesList.map((service, index) => {
            const IconComponent = ICON_MAP[service.icon] || PackageCheck;
            const imageFirst = index % 2 === 1;

            return (
              <article
                key={service.id}
                id={service.id}
                className="grid items-center gap-8 rounded-3xl border border-slate-200/90 bg-[#F4F7FB] p-6 shadow-xs sm:p-10 lg:grid-cols-12 lg:gap-12"
              >
                <div
                  className={`lg:col-span-5 ${
                    imageFirst ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-md">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                    />
                  </div>
                </div>

                <div
                  className={`lg:col-span-7 ${
                    imageFirst ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#FF5800]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#FF5800]">
                    <IconComponent className="h-3.5 w-3.5" />
                    <span>{service.badge}</span>
                  </div>

                  <h2 className="mt-4 text-2xl font-bold text-[#0C1B2E] sm:text-3xl">
                    {service.title}
                  </h2>

                  <p className="mt-3 text-base leading-relaxed text-slate-600">
                    {service.description}
                  </p>

                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {service.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 rounded-xl bg-white p-3.5 text-sm font-medium text-[#0C1B2E] shadow-2xs"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5800]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7">
                    <Link
                      href={`/contact?service=${encodeURIComponent(
                        service.serviceValue
                      )}`}
                      className="inline-flex items-center gap-2 rounded-full bg-[#0C1B2E] px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FF5800]"
                    >
                      <span>Enquire About This Service</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Confirmed Destinations Strip */}
      <section className="bg-[#0C1B2E] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={destinationsStrip.eyebrow}
            title={destinationsStrip.heading}
            description={destinationsStrip.description}
            light
          />

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {destinationsStrip.destinations.map((dest) => (
              <div
                key={dest.name}
                className="group relative overflow-hidden rounded-2xl border border-white/15 bg-[#071220]"
              >
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={dest.image}
                    alt={`${dest.name} courier destination`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#071220] via-[#071220]/35 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#FF5800]/90 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                    <MapPin className="h-3 w-3" />
                    {dest.role}
                  </span>
                  <h3 className="mt-1.5 text-lg font-bold text-white">
                    {dest.name}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packaging Preparation Guide */}
      <section className="bg-[#F4F7FB] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={packagingTips.eyebrow}
            title={packagingTips.heading}
            description={packagingTips.description}
          />

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {packagingTips.tips.map((tip) => (
              <div
                key={tip.step}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FF5800] text-xs font-bold text-white">
                  {tip.step}
                </span>
                <h3 className="mt-4 text-lg font-bold text-[#0C1B2E]">
                  {tip.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {tip.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
