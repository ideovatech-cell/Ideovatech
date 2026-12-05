import SectionHeader from "@/components/ui/SectionHeader";
import { stats } from "@/data/home";

import styles from "./Impact.module.css";

export default function Impact() {
  return (
    <section className="sec pt-sm">
      <div className="wrap">
        <SectionHeader
          label="Impact"
          title="Built for real business goals."
          titleWidth={900}
          lede="Fundraising totals cover client investor decks with confirmed raises."
        />
        <div className={styles.stats}>
          {stats.map((stat) => (
            <div key={stat.label} className={styles.stat}>
              <span className={styles.value}>
                {stat.value}
                {stat.suffix && <em>{stat.suffix}</em>}
              </span>
              <div className={`label ${styles.caption}`}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
