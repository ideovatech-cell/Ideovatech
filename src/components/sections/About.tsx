import ButtonLink from "@/components/ui/ButtonLink";
import SectionHeader from "@/components/ui/SectionHeader";
import Image from "next/image";

// TODO: replace names, photos (and optional LinkedIn links) with the real ones.
// Put the photos in /public/team/ (portrait, around 800×1000 works best).
const team = [
  {
    role: "Co-founder & CEO",
    name: "Dabeer Faooqui",
    img: "/owners/Dabeer.jpeg",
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
        <SectionHeader label="About us" title="A fundraising advisory for the ideas you need to validate, pitch, and scale."/>

        <div className=" items-start ">
          <p className="mb-10 text-[20px] text-[var(--mute)]">
            IdeovaTech works with founders remotely across the USA, the Middle East, and global markets. Our core focus is taking Pre-Seed and Seed startups from an initial concept to a funded round—combining market research, financial modeling, narrative writing, and slide design across SaaS, AI, FinTech, BioTech, and HealthTech. Once your story is locked, we bring that same clarity to your website, product UI/UX, brand, and launch video.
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