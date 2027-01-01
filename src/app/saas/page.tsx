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

const page = verticalPages.saas;

export const metadata: Metadata = generatePageMetadata(
  'SaaS Pitch Deck Design & Fundraising Advisory | IdeovaTech',
  'Expert SaaS pitch deck design, financial modeling, and fundraising advisory for Pre-Seed and Seed startups. Build your moat, perfect your metrics, and close funding.',
  '/saas',
  [
    'SaaS pitch deck',
    'SaaS funding',
    'AI startup pitch deck',
    'Pre-Seed pitch deck',
    'Seed pitch deck',
    'SaaS financial modeling',
    'ARR model',
    'SaaS metrics',
    'investor pitch',
    'startup fundraising',
    'SaaS investor presentation',
  ]
);

export default function SaasPitchDeckPage() {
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
