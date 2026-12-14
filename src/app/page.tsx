import Footer from "@/components/layout/Footer";
import About from "@/components/sections/About";
import Clients from "@/components/sections/Clients";
import Contact from "@/components/sections/Contact";
import CtaBanner from "@/components/sections/CtaBanner";
import Faq from "@/components/sections/Faq";
import Hero from "@/components/sections/Hero";
import Impact from "@/components/sections/Impact";
import Marquee from "@/components/sections/Marquee";
import Pricing from "@/components/sections/Pricing";
import Process from "@/components/sections/Process";
import Results from "@/components/sections/Results";
import Services from "@/components/sections/Services";
import WhyUs from "@/components/sections/WhyUs";
import Work from "@/components/sections/Work";

export default function HomePage() {
  return (
    <div className="page">
      <main>
        <Hero />
        <Marquee />
        {/* <Clients /> */}
        <Work />
        {/* <CtaBanner /> */}
        <About />
        <Services />
        <Impact />
        {/* <WhyUs /> */}
        <Process />
        <Results />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
