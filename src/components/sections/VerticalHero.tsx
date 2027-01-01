"use client";

import Navbar from "@/components/layout/Navbar";
import ButtonLink from "@/components/ui/ButtonLink";
import VerticalReadinessStack from "@/components/sections/VerticalReadinessStack";
import type { VerticalPageData } from "@/data/vertical-pages";

export default function VerticalHero({ page }: { page: VerticalPageData }) {
  return (
    <section
      id="top"
      className="relative pt-[110px] md:pt-[156px] lg:flex lg:min-h-[110svh] lg:flex-col lg:pt-[clamp(80px,9.5vh,120px)]"
    >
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
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[-5%] right-[-18%] z-0 hidden! size-[min(980px,130vw)] max-md:top-[2%] max-md:right-[-35%] max-md:block md:block!"
      >
        {/* wide soft halo */}
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(36,193,237,0.34)_0%,rgba(36,193,237,0.14)_38%,transparent_68%)] blur-2xl" />

        {/* brighter core that slowly breathes */}
        <div className="absolute inset-[24%] rounded-full bg-[radial-gradient(circle,rgba(36,193,237,0.5)_0%,rgba(36,193,237,0.2)_45%,transparent_72%)] blur-3xl [animation:pulse_7s_ease-in-out_infinite] motion-reduce:animate-none" />
      </div>

      <div className="wrap relative z-[5] lg:flex lg:w-full lg:flex-1 lg:items-center mt-12">
        <div className="grid grid-cols-1 items-center gap-8 md:gap-10 lg:gap-12 pb-[72px] lg:w-full lg:grid-cols-2 lg:pb-0">
          <div className="min-w-0">
            <div className="label mt-[48px] lg:mt-0 text-[var(--colour-secondary)] animate-fade [animation-delay:100ms]">
              {page.heroSubtitle}
            </div>

            <h1 className="disp mt-5 lg:mt-3 text-[clamp(54px,15vw,126px)] lg:text-[clamp(48px,min(8vw,11.5vh),116px)]">
              <span className="block overflow-hidden pt-[0.05em]">
                <span className="inline-block animate-rise [animation-delay:150ms]">
                  {page.heroPrimaryText}
                </span>
              </span>
            </h1>

            <div>
              <div className="max-w-[560px] mb-10 animate-fade [animation-delay:1s]">
                <p className="mt-10 m-0 mb-8 text-[19px] lg:mt-[2.5vh] lg:mb-4 lg:text-[clamp(14px,2vh,19px)] lg:leading-relaxed text-[var(--cream)]">
                  {page.heroSecondaryText}
                </p>
                <div className="actions md:justify-start justify-center mb-5">
                  <ButtonLink href="#contact" arrow>
                    Book a free 15-minute call
                  </ButtonLink>
                  <a className="ghost" href="/#work">
                    See our work
                  </a>
                </div>
                <div className="mt-7 lg:mt-[2vh] flex flex-wrap gap-x-6 gap-y-2 text-[13px] font-medium text-[var(--cream)] md:justify-start justify-center">
                  <span>
                    <b className="text-[var(--gold)]"></b> Founder rated 4.9 on Fiverr
                  </span>
                  <span>Replies within 24 hours</span>
                  <span>Clients worldwide</span>
                </div>
              </div>
            </div>
          </div>

          {/* Readiness Stack Card - Right Side */}
          <div className="mx-auto w-full max-w-[520px] min-w-0 animate-fade [animation-delay:700ms]">
            <VerticalReadinessStack page={page} />
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <section className="relative z-[2] pt-16 pb-20">
        <div className="wrap">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {page.stats.map((stat, i) => (
              <div key={i} className="text-center md:text-left">
                <div className="text-[28px] md:text-[36px] font-bold text-[var(--cream)] mb-2">
                  {stat.value}
                </div>
                <div className="text-[13px] text-[var(--cream)]/70 leading-relaxed">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </section>
  );
}
