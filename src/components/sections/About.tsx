import ButtonLink from "@/components/ui/ButtonLink";
import SectionHeader from "@/components/ui/SectionHeader";

const pillars = [
  {
    label: "Strategy",
    title: "Understand the business",
    art: (
      <>
        <div className="absolute top-6 right-6 left-6 flex flex-col gap-3">
          <div className="h-3 w-[70%] rounded-[2px] bg-[var(--cream)]" />
          <div className="h-3 w-[45%] rounded-[2px] bg-[var(--cream)] opacity-40" />
          <div className="h-3 w-[58%] rounded-[2px] bg-[var(--cream)] opacity-40" />
        </div>
        <div className="absolute right-[-20px] bottom-[-30px] size-[120px] rounded-full bg-[var(--red)]" />
      </>
    ),
  },
  {
    label: "Design",
    title: "Shape the experience",
    art: (
      <div className="absolute inset-6 grid grid-cols-[2fr_1fr] gap-[10px]">
        <div className="rounded bg-[var(--cream)]" />
        <div className="rounded bg-[var(--red)]" />
      </div>
    ),
  },
  {
    label: "Execution",
    title: "Build and deliver it",
    art: (
      <div className="absolute inset-6 flex items-end gap-[10px]">
        <div className="h-[30%] flex-1 bg-[var(--cream)] opacity-40" />
        <div className="h-[55%] flex-1 bg-[var(--cream)] opacity-40" />
        <div className="h-[75%] flex-1 bg-[var(--cream)] opacity-70" />
        <div className="h-full flex-1 bg-[var(--red)]" />
      </div>
    ),
  },
];

export default function About() {
  return (
    <section id="about" className="sec pt-sm">
      <div className="wrap">
        <SectionHeader label="About us" title="A studio for the ideas you need to pitch, launch and grow." titleWidth={1000} />

        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] items-start gap-x-20 gap-y-8">
          <p className="m-0 max-w-[640px] text-[20px] text-[var(--mute)]">
            IdeovaTech is based in Karachi and works with clients remotely. Our roots are in investor pitch decks for
            pre-seed and seed-stage startups, with particular depth in SaaS, HealthTech, AdTech, FinTech and
            entertainment. We bring the same storytelling to websites, interfaces, brands and video.
          </p>
          <div>
            <ButtonLink href="#services" variant="ink" arrow>
              Explore our services
            </ButtonLink>
          </div>
        </div>

        <div className="mt-[72px] grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-6">
          {pillars.map((pillar) => (
            <div
              key={pillar.label}
              className="rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--paper)] p-7 transition-transform duration-[450ms] [transition-timing-function:var(--ease-out)] hover:-translate-y-2"
            >
              <div className="relative mb-6 h-[150px] overflow-hidden rounded-[10px] bg-[var(--charcoal-soft)]" aria-hidden="true">
                {pillar.art}
              </div>
              <div className="label red">{pillar.label}</div>
              <h3 className="disp mt-[10px] text-[38px]">{pillar.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
