"use client";

import { ArrowIcon } from "@/components/ui/Icons";
import { VERTICAL_EVENT, type Vertical } from "@/data/verticals";

const items: {
  id: Vertical;
  title: string;
  text: string;
  tags: string[];
  color: string;
  icon: string;
}[] = [
  {
    id: "saas",
    title: "SaaS & AI Startups",
    text: "AI moat framing, inference-adjusted margins & bottom-up ARR models.",
    tags: ["AI moat", "ARR model"],
    color: "#24C1ED",
    icon: "M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z",
  },
  {
    id: "health",
    title: "HealthTech & BioTech",
    text: "FDA / 510(k) / Pre-IND milestone roadmaps & R&D burn modeling.",
    tags: ["FDA roadmap", "R&D burn"],
    color: "#F29D1E",
    icon: "M3 12h4l3-7 4 14 3-7h4",
  },
  {
    id: "fintech",
    title: "FinTech & Infrastructure",
    text: "GTV & take-rate unit economics, BaaS partner & compliance slides.",
    tags: ["Take rate", "Compliance"],
    color: "#8B9CFF",
    icon: "M4 20V11M10 20V5M16 20v-7M22 20H2",
  },
];

export default function VerticalSpecializations() {
  return (
    <div className="relative rounded-[26px] bg-gradient-to-br from-[#24C1ED]/60 via-white/10 to-[#F29D1E]/50 p-px shadow-[0_40px_80px_-30px_rgba(0,0,0,0.75)]">
      <div className="rounded-[25px] bg-[var(--bg)]/85 p-5 backdrop-blur-xl sm:p-6 lg:p-[clamp(14px,2.4vh,24px)]">
        <div className="mb-5 lg:mb-[1.8vh] flex flex-wrap items-center justify-between gap-3">
          <h2 className="m-0 text-[12px] font-bold uppercase tracking-[0.2em] text-[var(--cream)]">
            Vertical specializations
          </h2>
          <span className="rounded-full border border-[#F29D1E]/40 bg-[#F29D1E]/10 px-3 py-1 text-[11px] font-bold text-[#F29D1E]">
            Pre-Seed &amp; Seed
          </span>
        </div>

        <ul className="m-0 flex list-none flex-col gap-3 p-0 lg:gap-[1.3vh]">
          {items.map((item) => (
            <li key={item.id}>
              <a
                href="#work"
                onClick={() => window.dispatchEvent(new CustomEvent(VERTICAL_EVENT, { detail: item.id }))}
                style={{ "--accent": item.color } as React.CSSProperties}
                className="group relative flex gap-4 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-4 lg:py-[clamp(10px,1.7vh,16px)] text-left no-underline transition duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:bg-white/[0.07] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -right-12 size-32 rounded-full bg-[var(--accent)] opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-25"
                />
                <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.05] text-[var(--accent)]">
                  <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={item.icon} />
                  </svg>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-2 text-[15px] font-bold text-[var(--cream)]">
                    {item.title}
                    <span aria-hidden="true" className="text-[var(--accent)] transition-transform duration-300 group-hover:translate-x-1">
                      <ArrowIcon />
                    </span>
                  </span>
                  <span className="mt-1 block text-[13px] leading-relaxed text-[var(--cream)]/70 lg:leading-snug">{item.text}</span>
                  <span className="mt-2.5 flex flex-wrap gap-1.5 lg:mt-[1vh] lg:[@media(max-height:820px)]:hidden">
                    {item.tags.map((tag) => (
                      <span key={tag} className="rounded-md border border-white/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--cream)]/65">
                        {tag}
                      </span>
                    ))}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}