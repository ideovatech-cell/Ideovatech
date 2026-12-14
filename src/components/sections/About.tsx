import ButtonLink from "@/components/ui/ButtonLink";
import SectionHeader from "@/components/ui/SectionHeader";
import Image from "next/image";

// TODO: replace names, photos (and optional LinkedIn links) with the real ones.
// Put the photos in /public/team/ (portrait, around 800×1000 works best).
const team = [
  {
    role: "Co-founder & CEO",
    name: "Dabeer Faooqui",
    img: "/owners/dabeer.jpeg",
    href: "", // e.g. "https://www.linkedin.com/in/…"
  },
  {
    role: "Co-founder & CTO",
    name: "Abdul Rafay Farooqui",
    img: "/owners/o1.png",
    href: "",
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

        <div className="label mt-[72px] mb-6 text-[var(--gold)]">The founders</div>

        <div className="mx-auto grid grid-cols-1 gap-6 min-[640px]:grid-cols-2 lg:max-w-[880px]">
          {team.map((member) => {
            const card = (
              <>
                <div className="relative h-72 overflow-hidden rounded-[14px] bg-[var(--paper)]">
                  <Image
                    src={member.img}
                    alt={`${member.name}, ${member.role}`}
                    fill
                    sizes="(min-width: 640px) 420px, 100vw"
                    className="object-cover object-top grayscale transition-[filter,transform] duration-[700ms] [transition-timing-function:var(--ease-out)] group-hover:scale-[1.04] group-hover:grayscale-0"
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/35 to-transparent"
                  />
                </div>

                <div className="mt-6 flex items-end justify-between gap-4">
                  <div>
                    <div className="label text-[var(--gold)]">{member.role}</div>
                    <h3 className="disp m-0 mt-[10px] text-[clamp(30px,3.4vw,40px)] leading-[1.05] text-[var(--paper)]">
                      {member.name}
                    </h3>
                  </div>
                  {member.href && (
                    <span
                      aria-hidden
                      className="grid size-10 shrink-0 place-items-center rounded-full border border-[var(--paper)]/20 text-[var(--paper)] transition-colors duration-300 group-hover:border-[var(--paper)] group-hover:bg-[var(--paper)] group-hover:text-white"
                    >
                      ↗
                    </span>
                  )}
                </div>
              </>
            );

            const cls =
              "group block rounded-[var(--radius-md)] border border-[var(--cream)] bg-white p-5 text-inherit no-underline transition-transform duration-[450ms] [transition-timing-function:var(--ease-out)] hover:-translate-y-2 sm:p-7";

            return member.href ? (
              <a key={member.role} href={member.href} target="_blank" rel="noopener noreferrer" className={cls}>
                {card}
              </a>
            ) : (
              <div key={member.role} className={cls}>
                {card}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}