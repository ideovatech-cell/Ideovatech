import ButtonLink from "@/components/ui/ButtonLink";
import SectionHeader from "@/components/ui/SectionHeader";
import Image from "next/image";

const pillars = [
  {
    label: "Strategy",
    title: "Understand the business",
    img: "/logos/l1.png",
  },
  {
    label: "Design",
    title: "Shape the experience",
    img: "/logos/l2.png",
  },
  {
    label: "Execution",
    title: "Build and deliver it",
    img: "/logos/l3.png",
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
            <ButtonLink href="#services" variant="gold" arrow>
              Explore our services
            </ButtonLink>
          </div>
        </div>

        <div className="mt-[72px] grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-6">
          {pillars.map((pillar) => (
            <div
              key={pillar.label}
              className="rounded-[var(--radius-md)] border border-[var(--cream)] bg-white p-7 transition-transform duration-[450ms] [transition-timing-function:var(--ease-out)] hover:-translate-y-2"
            >
              <div className="relative bg- mb-6 h-[150px] bg-[var(--paper)] overflow-hidden rounded-[10px] " aria-hidden="true">
                {pillar.img && <Image src={pillar.img} alt={pillar.title} width={150} height={150} className="h-full w-full object-fill" />}
              </div>
              <div className="label text-[var(--gold)]">{pillar.label}</div>
              <h3 className="disp text-[var(--paper)] mt-[10px] text-[38px]">{pillar.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
