import {
  BadgeDollarSign,
  CheckCircle2,
  ClipboardCheck,
  Globe2,
  Lock,
  PhoneCall,
} from "lucide-react";
import homeData from "@/data/home.json";
import SectionHeading from "./SectionHeading";

const ICON_MAP = {
  Globe2,
  CheckCircle2,
  Lock,
  BadgeDollarSign,
  PhoneCall,
  ClipboardCheck,
};

export default function WhyChooseUs() {
  const { whyChooseUs } = homeData;

  return (
    <section
      aria-labelledby="why-choose-us-heading"
      className="bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={whyChooseUs.eyebrow}
          title={whyChooseUs.heading}
          description={whyChooseUs.description}
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseUs.features.map((feature, index) => {
            const IconComponent = ICON_MAP[feature.icon] || CheckCircle2;
            return (
              <div
                key={feature.title}
                className="group relative rounded-2xl border border-slate-200/90 bg-gradient-to-b from-white to-[#F4F7FB]/70 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF5800]/45 hover:bg-white hover:shadow-lg hover:shadow-slate-900/5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0C1B2E] text-white shadow-xs transition-colors duration-300 group-hover:bg-[#FF5800]">
                    <IconComponent className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-bold tracking-widest text-slate-300 transition-colors group-hover:text-[#FF5800]/60">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold text-[#0C1B2E]">
                  {feature.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
