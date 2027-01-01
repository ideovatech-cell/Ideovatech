import type { VerticalPageData } from "@/data/vertical-pages";

export default function VerticalWhatBuild({ page }: { page: VerticalPageData }) {
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section className="sec pt-sm">
      <div className="wrap">
        <div className="mb-16 md:mb-20">
          <h2 className="disp text-[clamp(48px,6vw,92px)] mb-4 text-[var(--cream)]">
            {page.whatBuild.title}
          </h2>
          <p className="max-w-[800px] text-[18px] md:text-[20px] text-[var(--mute)] leading-relaxed">
            {page.whatBuild.subtitle}
          </p>
        </div>

        <div className="border-b border-[var(--line)]">
          {page.whatBuild.sections.map((section, idx) => (
            <a
              key={section.id}
              href="#contact"
              className="group relative isolate grid grid-cols-[44px_minmax(0,1fr)_minmax(0,1fr)] md:grid-cols-[72px_minmax(0,1.2fr)_minmax(0,1fr)] items-start gap-x-6 md:gap-x-9 gap-y-5 border-t border-[var(--line)] py-8 md:py-[38px] transition-[padding] duration-[450ms] [transition-timing-function:var(--ease-in-out)] hover:pl-5 hover:text-[var(--cream)] max-[640px]:grid-cols-[minmax(0,1fr)_auto] max-[640px]:gap-x-4 max-[640px]:gap-y-4 max-[640px]:px-2 max-[640px]:py-7 max-[640px]:hover:pl-0 no-underline"
            >
              {/* Hover background fill */}
              <span
                aria-hidden="true"
                className="absolute inset-y-0 -inset-x-7 -z-10 origin-bottom scale-y-0 bg-[var(--gold)] transition-transform duration-[450ms] [transition-timing-function:var(--ease-in-out)] group-hover:scale-y-100"
              />

              {/* Section Number */}
              <span className="md:w-28 font-[var(--font-display)] text-[18px] md:text-[22px] font-extrabold text-[var(--blue)] transition-colors duration-300 group-hover:text-[var(--cream)] max-[640px]:row-[1] max-[640px]:text-sm">
                {section.title.split(" · ")[0]}
              </span>

              {/* Left Column: Title */}
              <div className="max-[640px]:col-span-full max-[640px]:row-[2]">
                <h3 className="disp text-[var(--blue)] group-hover:text-[var(--cream)] text-[clamp(24px,4vw,48px)] transition-colors duration-300 max-[640px]:text-[clamp(20px,8vw,32px)]">
                  {section.description}
                </h3>
              </div>

              {/* Right Column: Items */}
              <div className="m-0 text-[var(--mute)] transition-colors duration-300 group-hover:text-[var(--cream)] max-[980px]:col-[2/-1] max-[640px]:col-span-full max-[640px]:row-[3] max-[640px]:justify-self-center max-[640px]:max-w-[42ch] max-[640px]:text-sm">
                <ul className="m-0 p-0 list-none space-y-2 md:space-y-3">
                  {section.items.map((item, i) => (
                    <li
                      key={i}
                      className="flex gap-3 text-[13px] md:text-[15px] leading-relaxed"
                    >
                      <span className="shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-current opacity-60" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Arrow Icon */}
              <span className="label text-inherit max-[640px]:col-span-full max-[640px]:row-[4] max-[640px]:justify-self-center max-[640px]:rounded-full max-[640px]:border max-[640px]:border-[var(--gold)] max-[640px]:px-4 max-[640px]:py-2 max-[640px]:text-[var(--gold)]">
                →
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
