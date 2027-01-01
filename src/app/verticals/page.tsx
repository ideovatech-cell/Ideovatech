import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ButtonLink from "@/components/ui/ButtonLink";
import { verticalPages } from "@/data/vertical-pages";

export const metadata: Metadata = generatePageMetadata(
  'Industry Specializations | Pre-Seed & Seed Advisory | IdeovaTech',
  'Explore IdeovaTech\'s specialized pitch deck and fundraising advisory for SaaS & AI, HealthTech & BioTech, and FinTech startups. Deep expertise in vertical-specific metrics, compliance, and investor narratives.',
  '/verticals',
  [
    'vertical specializations',
    'SaaS pitch deck',
    'HealthTech pitch deck',
    'BioTech pitch deck',
    'FinTech pitch deck',
    'startup funding',
    'pitch deck design',
    'industry-specific fundraising',
    'Pre-Seed advice',
    'Seed funding',
  ]
);

export default function VerticalsPage() {
  const verticals = Object.values(verticalPages);

  return (
    <div className="page">
      <main>
        <section className="relative pt-[110px] md:pt-[156px] pb-[72px] lg:pb-[120px]">
          <Navbar />
          <svg
            className="pointer-events-none absolute inset-0 z-[4] size-full opacity-[0.07] mix-blend-multiply"
            aria-hidden="true"
          >
            <filter id="grain">
              <feTurbulence
                type="fractalNoise"
                baseFrequency=".8"
                numOctaves="2"
                stitchTiles="stitch"
              />
            </filter>
            <rect width="100%" height="100%" filter="url(#grain)" />
          </svg>

          <div className="wrap relative z-[5] mt-12">
            <div className="mb-12 md:mb-16">
              <div className="label text-[var(--colour-secondary)] mb-5">
                Vertical Specializations
              </div>
              <h1 className="disp text-[clamp(54px,15vw,126px)] text-[var(--cream)] mb-6">
                Industry-Specific Expertise
              </h1>
              <p className="max-w-[800px] text-[18px] md:text-[20px] text-[var(--mute)] leading-relaxed">
                Deep specialization in Pre-Seed and Seed fundraising across SaaS & AI, HealthTech & BioTech, and FinTech. Each vertical gets tailored market research, financial modeling, and investor narratives that speak to what VCs actually underwrite.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mt-12">
              {verticals.map((vertical) => (
                <Link
                  key={vertical.id}
                  href={
                    vertical.id === "saas"
                      ? "/saas"
                      : vertical.id === "health"
                        ? "/healthtech"
                        : "/fintech"
                  }
                  className="group relative rounded-2xl border border-white/10 bg-white/[0.04] p-8 hover:border-white/20 hover:bg-white/[0.07] transition duration-300 hover:-translate-y-0.5"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-12 -right-12 size-32 rounded-full bg-[#24C1ED] opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-15"
                  />

                  <div className="relative">
                    <h2 className="disp text-[24px] md:text-[28px] font-bold text-[var(--cream)] mb-3 group-hover:text-white transition">
                      {vertical.title}
                    </h2>
                    <p className="text-[15px] text-[var(--cream)]/70 leading-relaxed mb-6 group-hover:text-[var(--cream)]/90 transition">
                      {vertical.description}
                    </p>
                    <div className="inline-flex items-center gap-2 text-[var(--gold)] text-[14px] font-semibold group-hover:gap-3 transition">
                      Explore
                      <span aria-hidden="true">→</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="sec pt-sm bg-white/[0.02]">
          <div className="wrap text-center">
            <h2 className="disp text-[clamp(36px,5vw,76px)] font-bold text-[var(--cream)] mb-4">
              Ready to get started?
            </h2>
            <p className="max-w-[600px] text-[16px] md:text-[18px] text-[var(--cream)]/80 mb-8 leading-relaxed mx-auto">
              Choose your industry specialization or book a free call to discuss your specific needs.
            </p>
            <ButtonLink href="#contact" arrow>
              Book a free 15-minute call
            </ButtonLink>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
