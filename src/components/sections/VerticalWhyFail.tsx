import type { VerticalPageData } from "@/data/vertical-pages";

export default function VerticalWhyFail({ page }: { page: VerticalPageData }) {
  return (
    <section className="sec pt-sm">
      <div className="wrap">
        <div className="mb-16 md:mb-20">
          <h2 className="disp text-[clamp(48px,6vw,92px)] mb-5 text-[var(--cream)]">
            {page.whyFail.title}
          </h2>
          <p className="max-w-[900px] text-[18px] md:text-[20px] text-[var(--mute)] leading-relaxed">
            {page.whyFail.intro}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {page.whyFail.points.map((point, idx) => (
            <div
              key={point.id}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-8 md:p-10 transition duration-300 hover:-translate-y-2 hover:border-white/20 hover:bg-white/[0.07]"
            >
              {/* Background glow on hover */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-16 size-40 rounded-full bg-gradient-to-br from-[#24C1ED] to-[#F29D1E] opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-10"
              />

              {/* Number badge */}
              <div className="relative mb-5">
                <span className="inline-block rounded-full border border-[var(--gold)]/30 bg-[var(--gold)]/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-widest text-[var(--gold)] mb-4">
                  0{idx + 1}
                </span>
              </div>

              {/* Content */}
              <div className="relative">
                <h3 className="disp text-[22px] md:text-[26px] font-extrabold text-[var(--cream)] mb-2 leading-snug group-hover:text-white transition-colors duration-300">
                  {point.title}
                </h3>
                <p className="text-[13px] font-semibold uppercase tracking-wider text-[var(--gold)] mb-5">
                  {point.subtitle}
                </p>
                <p className="text-[15px] md:text-[16px] text-[var(--cream)]/70 leading-relaxed group-hover:text-[var(--cream)]/90 transition-colors duration-300">
                  {point.description}
                </p>
              </div>

              {/* Decorative line on hover */}
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-[var(--gold)] to-transparent transition-all duration-500 group-hover:w-12"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
