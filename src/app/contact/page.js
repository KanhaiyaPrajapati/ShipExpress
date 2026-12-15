import { Suspense } from "react";
import Image from "next/image";
import { Building2, Globe, HelpCircle, Phone } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import PageBanner from "@/components/PageBanner";
import SectionHeading from "@/components/SectionHeading";
import contactData from "@/data/contact.json";
import siteData from "@/data/site.json";

export const metadata = {
  title: contactData.seo.title,
  description: contactData.seo.description,
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  const { banner, supportCard, serviceOptions, quickAnswers } = contactData;
  const { brand } = siteData;

  return (
    <>
      <PageBanner
        eyebrow={banner.eyebrow}
        heading={banner.heading}
        description={banner.description}
        image={banner.image}
        imageAlt={banner.imageAlt}
        breadcrumbLabel="Contact Us"
      />

      {/* Main Contact Grid */}
      <section className="bg-[#F4F7FB] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Info & Support Visual */}
            <div className="space-y-5 lg:col-span-5">
              <a
                href={brand.phoneHref}
                className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all duration-200 hover:border-[#FF5800]/50 hover:shadow-md"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FF5800]/10 text-[#FF5800] transition-colors group-hover:bg-[#FF5800] group-hover:text-white">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Phone
                  </p>
                  <p className="mt-0.5 text-lg font-bold text-[#0C1B2E]">
                    {brand.phone}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0C1B2E] text-white">
                  <Building2 className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Company
                  </p>
                  <p className="mt-0.5 text-base font-bold text-[#0C1B2E]">
                    {brand.name}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0C1B2E] text-white">
                  <Globe className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Services
                  </p>
                  <p className="mt-0.5 text-base font-bold text-[#0C1B2E]">
                    {brand.businessType}
                  </p>
                </div>
              </div>

              <div className="overflow-hidden rounded-3xl bg-[#0C1B2E] text-white shadow-lg">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={supportCard.image}
                    alt={supportCard.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h2 className="text-lg font-bold">{supportCard.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {supportCard.description}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Interactive Enquiry Form */}
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="h-96 animate-pulse rounded-3xl border border-slate-200 bg-white p-8" />
                }
              >
                <ContactForm
                  serviceOptions={serviceOptions}
                  phone={brand.phone}
                  phoneHref={brand.phoneHref}
                />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      {/* Helpful Information / Quick Answers */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={quickAnswers.eyebrow}
            title={quickAnswers.heading}
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {quickAnswers.items.map((item) => (
              <div
                key={item.question}
                className="rounded-2xl border border-slate-200 bg-[#F4F7FB] p-6"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0C1B2E] text-[#FF7A33]">
                  <HelpCircle className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-[#0C1B2E]">
                  {item.question}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
