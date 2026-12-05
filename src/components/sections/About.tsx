import ButtonLink from "@/components/ui/ButtonLink";
import SectionHeader from "@/components/ui/SectionHeader";

import styles from "./About.module.css";

const pillars = [
  {
    label: "Strategy",
    title: "Understand the business",
    art: (
      <>
        <div className={styles.lines}>
          <div /><div /><div />
        </div>
        <div className={styles.orb} />
      </>
    ),
  },
  {
    label: "Design",
    title: "Shape the experience",
    art: (
      <div className={styles.blocks}>
        <div /><div />
      </div>
    ),
  },
  {
    label: "Execution",
    title: "Build and deliver it",
    art: (
      <div className={styles.chart}>
        <div /><div /><div /><div />
      </div>
    ),
  },
];

export default function About() {
  return (
    <section id="about" className="sec pt-sm">
      <div className="wrap">
        <SectionHeader label="About us" title="A studio for the ideas you need to pitch, launch and grow." titleWidth={1000} />

        <div className={styles.intro}>
          <p>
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

        <div className={styles.pillars}>
          {pillars.map((pillar) => (
            <div key={pillar.label} className={styles.pillar}>
              <div className={styles.media} aria-hidden="true">
                {pillar.art}
              </div>
              <div className="label red">{pillar.label}</div>
              <h3 className="disp">{pillar.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
