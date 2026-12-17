import PageBanner from "@/components/PageBanner";
import RateForm from "@/components/rate/RateForm";
import { RATE_PAGE_COPY } from "@/config/rateConfig";
import countriesData from "@/data/countries.json";
import siteData from "@/data/site.json";

export const metadata = {
  title: RATE_PAGE_COPY.seo.title,
  description: RATE_PAGE_COPY.seo.description,
  alternates: {
    canonical: "/rate",
  },
};

export default function RatePage() {
  const { brand } = siteData;

  return (
    <>
      <PageBanner
        eyebrow={RATE_PAGE_COPY.eyebrow}
        heading={RATE_PAGE_COPY.heading}
        description={RATE_PAGE_COPY.description}
        image={RATE_PAGE_COPY.bannerImage}
        imageAlt={RATE_PAGE_COPY.bannerImageAlt}
        breadcrumbLabel="Rate"
      />

      <section className="bg-[#F4F7FB] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl">
            <RateForm
              countries={countriesData}
              phone={brand.phone}
              phoneHref={brand.phoneHref}
            />
          </div>
        </div>
      </section>
    </>
  );
}
