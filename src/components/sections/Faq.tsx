import ButtonLink from "@/components/ui/ButtonLink";
import { faqs } from "@/data/contact";

export default function Faq() {
  return (
    <section id="faq" className="sec pt-sm">
      <div className="wrap">
        <div className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)] gap-x-20 gap-y-12 max-[980px]:grid-cols-1">
          <div>
            <div className="label red mb-[18px]">FAQ</div>
            <h2 className="disp text-[clamp(48px,6vw,92px)]">Frequently asked questions.</h2>
            <div className="mt-9">
              <ButtonLink href="#contact" arrow>
                Book a call
              </ButtonLink>
            </div>
          </div>
          <div className="border-t border-[var(--line)]">
            {faqs.map((faq, i) => (
              <details key={faq.question} className="group border-b border-[var(--line)]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-7 font-[var(--font-display)] text-[clamp(26px,3vw,38px)] leading-none font-extrabold uppercase transition-colors duration-300 [&::-webkit-details-marker]:hidden after:flex-none after:font-[var(--font-body)] after:text-[34px] after:font-medium after:content-['+'] after:transition-transform after:duration-[350ms] hover:text-[var(--red)] group-open:after:rotate-45 group-open:after:text-[var(--red)]">
                  {faq.question}
                </summary>
                <p className="m-0 max-w-[760px] pb-7 text-[var(--mute)]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
