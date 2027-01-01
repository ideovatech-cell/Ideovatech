import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo";
import Footer from "@/components/layout/Footer";
import VerticalHero from "@/components/sections/VerticalHero";
import VerticalWhyFail from "@/components/sections/VerticalWhyFail";
import VerticalWhatBuild from "@/components/sections/VerticalWhatBuild";
import VerticalStages from "@/components/sections/VerticalStages";
import VerticalCaseStudy from "@/components/sections/VerticalCaseStudy";
import VerticalFaq from "@/components/sections/VerticalFaq";
import VerticalContact from "@/components/sections/VerticalContact";
import { verticalPages } from "@/data/vertical-pages";
import Contact from "@/components/sections/Contact";

const page = verticalPages.fintech;

export const metadata: Metadata = generatePageMetadata(
  'FinTech Pitch Deck Design & Fundraising Advisory | IdeovaTech',
  'Expert FinTech pitch deck design, compliance strategy, GTV modeling, take-rate economics, and fundraising advisory for Pre-Seed and Seed startups.',
  '/fintech',
  [
    'FinTech pitch deck',
    'FinTech funding',
    'FinTech pitch deck design',
    'Pre-Seed pitch deck',
    'Seed pitch deck',
    'GTV modeling',
    'take-rate economics',
    'compliance pitch deck',
    'payment infrastructure',
    'FinTech investor pitch',
    'financial technology fundraising',
  ]
);

export default function FinTechPitchDeckPage() {
  return (
    <div className="page">
      <main>
        <VerticalHero page={page} />
        <VerticalWhyFail page={page} />
        <VerticalWhatBuild page={page} />
        <VerticalStages page={page} />
        <VerticalCaseStudy page={page} />
        <VerticalFaq page={page} />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
