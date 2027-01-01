import ButtonLink from "@/components/ui/ButtonLink";
import type { VerticalPageData } from "@/data/vertical-pages";

export default function VerticalFaq({ page }: { page: VerticalPageData }) {
  return (
    <section id="faq" className="sec pt-sm">
      <div className="wrap">
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)] gap-x-16 md:gap-x-20 gap-y-12">
          {/* Left Column */}
          <div className="flex flex-col">
            <div className="label text-[var(--gold)] mb-5 uppercase tracking-wider font-bold text-[12px]">
              FAQ
            </div>
            <h2 className="disp text-[clamp(36px,5vw,92px)] leading-tight mb-8 text-[var(--cream)]">
              Frequently asked questions.
            </h2>
            <div className="mt-auto">
              <ButtonLink href="#contact" variant="gold" arrow>
                Book a call
              </ButtonLink>
            </div>
          </div>

          {/* Right Column - FAQ Items */}
          <div className="border-t border-[var(--line)]">
            {page.faqs.map((faq, i) => (
              <a
                key={faq.question}
                href="#contact"
                className="group relative isolate grid grid-cols-[44px_minmax(0,1fr)_56px] md:grid-cols-[72px_minmax(0,1.2fr)_56px] items-center gap-x-6 md:gap-x-9 gap-y-5 border-t border-[var(--line)] py-8 md:py-[38px] transition-[padding] duration-[450ms] [transition-timing-function:var(--ease-in-out)] hover:pl-5 hover:text-[var(--cream)] max-[980px]:grid-cols-[44px_minmax(0,1fr)_56px] max-[640px]:grid-cols-[minmax(0,1fr)_auto] max-[640px]:gap-x-4 max-[640px]:gap-y-4 max-[640px]:px-2 max-[640px]:py-7 max-[640px]:hover:pl-0 no-underline text-left"
              >
                {/* Hover background fill */}
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 -inset-x-7 -z-10 origin-bottom scale-y-0 bg-[var(--blue)] transition-transform duration-[450ms] [transition-timing-function:var(--ease-in-out)] group-hover:scale-y-100"
                />

                {/* Counter */}
                <span className="md:w-28 font-[var(--font-display)] text-[16px] md:text-[22px] font-extrabold text-[var(--blue)] transition-colors duration-300 group-hover:text-[var(--cream)] max-[640px]:row-[1] max-[640px]:text-sm">
                  {String(i + 1).padStart(2, "0")}
                </span>

                {/* Question Text */}
                <div className="max-[640px]:col-span-full max-[640px]:row-[2]">
                  <h3 className="disp text-[var(--blue)] group-hover:text-[var(--cream)] text-[clamp(18px,3vw,36px)] transition-colors duration-300 leading-snug max-[640px]:text-[clamp(16px,6vw,24px)] font-extrabold uppercase">
                    {faq.question}
                  </h3>
                </div>

                {/* Plus Icon */}
                <span className="flex size-12 md:size-14 items-center justify-center rounded-full border border-[var(--line)] transition-[transform,background,color,border-color] duration-[450ms] group-hover:rotate-[-45deg] group-hover:border-transparent group-hover:bg-[var(--cream)] group-hover:text-[var(--gold)] max-[980px]:col-[3] max-[980px]:row-[1] max-[640px]:col-[2] max-[640px]:size-11 max-[640px]:row-[1]">
                  <span className="text-[20px] md:text-[28px] font-light leading-none">+</span>
                </span>

                {/* Answer - Shows below on hover (when not on mobile) */}
                <div className="col-span-full hidden group-hover:block md:block max-[640px]:hidden">
                  <p className="m-0 text-[13px] md:text-[15px] text-[var(--mute)] transition-colors duration-300 group-hover:text-[var(--cream)] leading-relaxed max-w-[760px]">
                    {faq.answer}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
