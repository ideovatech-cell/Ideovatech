import ButtonLink from "@/components/ui/ButtonLink";
import SectionHeader from "@/components/ui/SectionHeader";
import { plans } from "@/data/services";

export default function Pricing() {
  return (
    <section id="pricing" className="sec pt-sm">
      <div className="wrap">
        <SectionHeader
          label="Pricing"
          title="Clear scopes. Pick what fits."
          titleWidth={900}
          lede="Every project is quoted on its scope. Tell us what you need."
        />
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,255px),1fr))] gap-5">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col gap-[18px] rounded-[var(--radius-md)] border p-8 px-7 ${
                plan.tag
                  ? "dark border-[var(--charcoal)] bg-[var(--charcoal)]"
                  : "border-[var(--line)] bg-[var(--paper)]"
              }`}
            >
              {plan.tag && <span className="absolute top-[-13px] left-7 rounded-full bg-[var(--red)] px-3 py-[5px] text-[11px] font-bold tracking-[0.12em] text-[var(--cream)] uppercase">{plan.tag}</span>}
              <div className="label">{plan.name}</div>
              <div className="font-[var(--font-display)] text-5xl leading-[0.9] font-black">
                Custom<small className="font-[var(--font-body)] text-sm font-medium text-[var(--mute)]"> quote</small>
              </div>
              <p className="m-0 text-sm text-[var(--mute)]">{plan.summary}</p>
              <ul className="m-0 flex flex-1 list-none flex-col gap-[10px] p-0 text-sm">
                {plan.features.map((feature) => (
                  <li key={feature} className="before:mr-[10px] before:font-bold before:text-[var(--red)] before:content-['✓']">{feature}</li>
                ))}
              </ul>
              <ButtonLink className="justify-center" href="#contact" variant={plan.tag ? "red" : "ink"}>
                {plan.cta}
              </ButtonLink>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
