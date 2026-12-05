import SectionHeader from "@/components/ui/SectionHeader";
import { results } from "@/data/work";

import styles from "./Results.module.css";

export default function Results() {
  return (
    <section className="sec pt-sm">
      <div className="wrap">
        <SectionHeader
          label="Client results"
          title="Decks behind real raises."
          lede="Funding raised by clients whose investor decks we designed."
        />
        <div className={`grid-auto ${styles.grid}`}>
          {results.map((result) => (
            <div key={result.client} className={result.featured ? `dark ${styles.card}` : styles.card}>
              <div className={styles.amount}>{result.amount}</div>
              <blockquote>{result.quote}</blockquote>
              <div className={styles.who}>
                <span className={styles.avatar} aria-hidden="true">
                  {result.client[0]}
                </span>
                <div>
                  <b>{result.client}</b>
                  <div className={styles.industry}>{result.industry}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
