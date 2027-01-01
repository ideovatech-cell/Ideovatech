import ButtonLink from "@/components/ui/ButtonLink";
import type { VerticalPageData } from "@/data/vertical-pages";

export default function VerticalCaseStudy({ page }: { page: VerticalPageData }) {
  return (
    <section className="sec pt-sm">
      <div className="wrap">
        <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] via-white/[0.03] to-white/[0.01] p-10 md:p-14 lg:p-16 transition duration-300 hover:border-white/20">
          {/* Background glow */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 size-96 rounded-full bg-gradient-to-br from-[#24C1ED]/10 to-[#F29D1E]/5 opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-100"
          />

          {/* Top accent border */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--gold)]/50 to-transparent" />

          <div className="relative">
            {/* Label */}
            <div className="label text-[var(--gold)] mb-4 uppercase tracking-widest font-bold text-[11px]">
              Featured {page.title.toLowerCase()} work · 01
            </div>

            {/* Title */}
            <h2 className="disp text-[clamp(32px,5vw,52px)] font-extrabold text-[var(--cream)] mb-6 leading-tight group-hover:text-white transition-colors duration-300">
              {page.caseName}
            </h2>

            {/* Description */}
            <p className="text-[16px] md:text-[18px] text-[var(--cream)]/70 leading-relaxed mb-10 max-w-[700px] group-hover:text-[var(--cream)]/90 transition-colors duration-300">
              {page.caseDescription}
            </p>

            {/* CTA Button */}
            <div>
              <ButtonLink href="#contact" arrow>
                {page.ctaText}
              </ButtonLink>
            </div>
          </div>

          {/* Decorative elements */}
          <span
            aria-hidden="true"
            className="absolute bottom-0 right-0 w-40 h-40 rounded-full bg-gradient-to-tl from-[var(--gold)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl"
          />
        </div>
      </div>
    </section>
  );
}
