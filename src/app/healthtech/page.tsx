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

const page = verticalPages.health;

export const metadata: Metadata = generatePageMetadata(
  'HealthTech & BioTech Pitch Deck Design | IdeovaTech',
  'Expert HealthTech and BioTech pitch deck design, FDA roadmap guidance, clinical validation strategy, and fundraising advisory for Pre-Seed and Seed startups.',
  '/healthtech',
  [
    'HealthTech pitch deck',
    'BioTech pitch deck',
    'FDA pitch deck',
    'Pre-Seed pitch deck',
    'Seed pitch deck',
    'clinical validation',
    'FDA roadmap',
    'healthcare funding',
    'BioTech fundraising',
    'healthcare startup pitch',
    'medical device pitch deck',
  ]
);

export default function HealthTechPitchDeckPage() {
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
