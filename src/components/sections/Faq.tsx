import ButtonLink from "@/components/ui/ButtonLink";
import { faqs } from "@/data/contact";

export default function Faq() {
  return (
    <section id="faq" className="sec pt-sm">
      <div className="wrap">
        <div className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)] gap-x-20 gap-y-12 max-[980px]:grid-cols-1">
          <div>
            <div className="label text-[var(--gold)] mb-[18px]">FAQ</div>
            <h2 className="disp text-[clamp(48px,6vw,92px)]">Frequently asked questions.</h2>
            <div className="mt-9">
              <ButtonLink href="#contact" variant="gold" arrow>
                Book a call
              </ButtonLink>
            </div>
          </div>
          <div className="border-t border-[var(--line)]">
            {faqs.map((faq, i) => (
              <div
                key={faq.question}
                className="group relative isolate border-b border-[var(--line)]"
              >
                {/* Hover background */}
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 -inset-x-7 -z-10 origin-bottom scale-y-0 bg-[var(--blue)] transition-transform duration-[450ms] [transition-timing-function:var(--ease-in-out)] group-hover:scale-y-100"
                />

                {/* Question */}
                <div className="flex items-center justify-between gap-6 py-[38px] transition-[padding] duration-[450ms] group-hover:pl-5">
                  <div className="flex items-center gap-9">
                    <span className="font-[var(--font-display)] text-[22px] font-extrabold text-[var(--cream)]">
                      {String(i + 1).padStart(2, "0")} /{" "}
                      {String(faqs.length).padStart(2, "0")}
                    </span>

                    <h3 className="m-0 font-[var(--font-display)] text-[clamp(26px,3vw,38px)] leading-none font-extrabold uppercase text-[var(--cream)] transition-colors duration-300 group-hover:text-[var(--cream)]">
                      {faq.question}
                    </h3>
                  </div>

                  {/* Plus icon */}
                  <span className="flex size-14 shrink-0 items-center justify-center rounded-full border border-[var(--line)] transition-all duration-[450ms] group-hover:rotate-45 group-hover:border-transparent group-hover:bg-[var(--paper)] group-hover:text-[var(--cream)]">
                    <span className="text-[34px] font-medium leading-none">+</span>
                  </span>
                </div>

                {/* Answer - opens on hover */}
                <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-[450ms] ease-in-out group-hover:grid-rows-[1fr]">
                  <div className="overflow-hidden">
                    <p className="m-0 max-w-[760px] pb-8 pl-[calc(72px+36px)] text-[var(--mute)] transition-colors duration-300 group-hover:text-[var(--cream)] max-[640px]:pl-0">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
