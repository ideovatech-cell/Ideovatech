import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo";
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

export const metadata: Metadata = generatePageMetadata(
  'Pitch Decks, Websites, UI/UX & Branding for Startups | IdeovaTech',
  'Professional pitch deck design, fundraising advisory, website development, and UI/UX for Pre-Seed and Seed startups. SaaS, AI, HealthTech, FinTech specialists.',
  '/',
  [
    'pitch deck design',
    'fundraising advisory',
    'startup pitch deck',
    'website development',
    'UI/UX design',
    'startup branding',
    'SaaS pitch deck',
    'AI pitch deck',
    'FinTech pitch deck',
    'HealthTech pitch deck',
    'Pre-Seed funding',
    'Seed funding',
  ]
);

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
