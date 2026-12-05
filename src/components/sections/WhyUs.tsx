import ButtonLink from "@/components/ui/ButtonLink";
import SectionHeader from "@/components/ui/SectionHeader";
import { comparisonColumns, comparisonRows } from "@/data/services";

import styles from "./WhyUs.module.css";

const cx = (...names: (string | false)[]) => names.filter(Boolean).join(" ");

export default function WhyUs() {
  return (
    <section className="sec pt-sm">
      <div className="wrap">
        <SectionHeader
          label="Why choose us"
          title="Why teams choose us over the usual alternatives."
          titleWidth={1000}
          lede="Story, design, build and video in one workflow, so you move faster without managing scattered vendors."
        />

        <div className={styles.scroll}>
          <div className={styles.table} role="table">
            <div className={styles.contents} role="row">
              <div role="columnheader" className={styles.heading} />
              {comparisonColumns.map((column, i) => (
                <div key={column} role="columnheader" className={cx(styles.heading, i === 0 ? styles.us : styles.center)}>
                  {column}
                </div>
              ))}
            </div>

            {comparisonRows.map((row, r) => {
              const last = r === comparisonRows.length - 1 && styles.last;
              return (
                <div key={row.feature} className={styles.contents} role="row">
                  <div role="rowheader" className={cx(styles.cell, last)}>
                    {row.feature}
                  </div>
                  {row.values.map((included, i) => (
                    <div key={i} role="cell" className={cx(styles.cell, i === 0 ? styles.us : styles.center, last)}>
                      <span className={included ? styles.yes : styles.no} aria-label={included ? "Yes" : "No"} role="img">
                        {included ? "✓" : "–"}
                      </span>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>

        <div className={`actions ${styles.actions}`}>
          <ButtonLink href="#contact" arrow>
            Start a project
          </ButtonLink>
          <a className="ghost" href="#work">
            See our work
          </a>
        </div>
      </div>
    </section>
  );
}
