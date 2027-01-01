import type { VerticalPageData } from "@/data/vertical-pages";

export default function VerticalStages({ page }: { page: VerticalPageData }) {
  return (
    <section className="sec pt-sm">
      <div className="wrap">
        <div className="mb-16">
          <h3 className="label text-[var(--gold)] mb-6 uppercase tracking-wider">{page.stageLabel}</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {page.stages.map((stage, i) => (
            <div
              key={i}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] p-10 md:p-12 transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-gradient-to-br hover:from-white/[0.08] hover:to-white/[0.03]"
            >
              {/* Gradient glow on hover */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 size-48 rounded-full bg-gradient-to-br from-[#24C1ED]/20 to-[#F29D1E]/10 opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-100"
              />

              <div className="relative">
                {/* Top accent line */}
                <div className="absolute -top-px left-0 h-px w-0 bg-gradient-to-r from-[var(--gold)] to-transparent transition-all duration-500 group-hover:w-16" />

                <div className="label text-[var(--gold)] mb-4 uppercase tracking-widest font-bold text-[12px]">
                  Fundraising Stage
                </div>

                <div className="disp text-[48px] md:text-[56px] font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[var(--cream)] to-[var(--cream)]/70 mb-3 leading-tight">
                  {stage.label}
                </div>

                <p className="text-[16px] md:text-[18px] text-[var(--cream)]/70 font-semibold group-hover:text-[var(--cream)]/90 transition-colors duration-300">
                  {stage.range}
                </p>

                {/* Decorative bottom accent */}
                <div className="absolute bottom-0 right-0 w-24 h-24 rounded-full bg-gradient-to-tl from-[var(--gold)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-2xl" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
