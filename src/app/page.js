import About from "@/components/About";
import CtaBanner from "@/components/CtaBanner";
import Destinations from "@/components/Destinations";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import homeData from "@/data/home.json";

export default function HomePage() {
  const { ctaBanner } = homeData;

  return (
    <>
      <Hero />
      <About />
      <Services />
      <WhyChooseUs />
      <Destinations />
      <CtaBanner
        eyebrow={ctaBanner.eyebrow}
        heading={ctaBanner.heading}
        description={ctaBanner.description}
        primaryCta={ctaBanner.primaryCta}
        secondaryCta={ctaBanner.secondaryCta}
      />
    </>
  );
}
