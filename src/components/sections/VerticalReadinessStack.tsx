"use client";

import type { VerticalPageData } from "@/data/vertical-pages";

export default function VerticalReadinessStack({ page }: { page: VerticalPageData }) {
  const stack = page.readinessStack;

  return (
    <div className="relative rounded-[26px] bg-gradient-to-br from-[#24C1ED]/60 via-white/10 to-[#F29D1E]/50 p-px shadow-[0_40px_80px_-30px_rgba(0,0,0,0.75)]">
      <div className="rounded-[25px] bg-[var(--bg)]/85 p-5 sm:p-6 lg:p-[clamp(14px,2.4vh,24px)] backdrop-blur-xl">
        {/* Header */}
        <div className="mb-5 lg:mb-[1.8vh] flex flex-wrap items-center justify-between gap-3">
          <h2 className="m-0 text-[12px] font-bold uppercase tracking-[0.2em] text-[var(--cream)]">
            {stack.title}
          </h2>
          <span className="rounded-full border px-3 py-1 text-[11px] font-bold" style={{ borderColor: `${stack.badgeColor}40`, backgroundColor: `${stack.badgeColor}10`, color: stack.badgeColor }}>
            {stack.badge}
          </span>
        </div>

        {/* Items */}
        <ul className="m-0 flex list-none flex-col gap-3 p-0 lg:gap-[1.3vh]">
          {stack.items.map((item, idx) => (
            <li key={item.id}>
              <div
                style={{ "--accent": item.badgeColor } as React.CSSProperties}
                className="group relative flex gap-4 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-4 lg:py-[clamp(10px,1.7vh,16px)] text-left transition duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:bg-white/[0.07]"
              >
                {/* Hover glow */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -right-12 size-32 rounded-full bg-[var(--accent)] opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-25"
                />

                {/* Icon/Number */}
                <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.05] text-[var(--accent)] font-bold text-[14px]">
                  {item.number}
                </span>

                {/* Content */}
                <span className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[15px] font-bold text-[var(--cream)]">
                      {item.title}
                    </span>
                    <span
                      className="shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider"
                      style={{ color: item.badgeColor, borderColor: `${item.badgeColor}40`, backgroundColor: `${item.badgeColor}10`, border: "1px solid" }}
                    >
                      {item.badge}
                    </span>
                  </div>
                  <span className="mt-1 block text-[13px] leading-relaxed text-[var(--cream)]/70 lg:leading-snug">
                    {item.description}
                  </span>

                  {/* Metrics - if present */}
                  {item.metrics && item.metrics.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-3 lg:mt-[1vh]">
                      {item.metrics.map((metric, i) => (
                        <div key={i} className="flex flex-col items-center gap-1 px-3 py-2 rounded-lg bg-white/[0.03] border border-white/5">
                          <span className="text-[12px] text-[var(--cream)]/60 uppercase font-semibold">
                            {metric.label}
                          </span>
                          <span className="text-[14px] font-bold text-[var(--accent)]">
                            {metric.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
