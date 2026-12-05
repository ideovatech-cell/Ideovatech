import type { ReactNode } from "react";

import type { MockupVariant } from "@/types";

import styles from "./Mockup.module.css";

const cx = (...names: string[]) => names.map((n) => styles[n]).join(" ");

function Dashboard({ detailed }: { detailed: boolean }) {
  const lines = detailed ? [70, 90, 60, 80] : [70, 90, 60];
  const columns = detailed ? [30, 55, 42, 80, 62] : [30, 70, 50];
  const highlight = detailed ? 3 : 1;

  return (
    <>
      <div className={styles.sidebar}>
        {lines.map((width, i) => (
          <div key={i} className={cx("bar", "thin", ...(i ? ["faded"] : []))} style={{ width: `${width}%` }} />
        ))}
      </div>
      <div className={styles.main}>
        <div className={styles.row}>
          <div className={styles.statBox} />
          <div className={cx("statBox", "solid")} />
        </div>
        <div className={styles.chart}>
          {columns.map((height, i) => (
            <div key={i} className={i === highlight ? styles.colActive : styles.col} style={{ height: `${height}%` }} />
          ))}
        </div>
      </div>
    </>
  );
}

const layouts: Record<MockupVariant, { light?: boolean; row?: boolean; content: ReactNode }> = {
  hero: {
    content: (
      <>
        <div className={cx("bar", "tall")} style={{ width: "72%" }} />
        <div className={cx("bar", "tall")} style={{ width: "48%" }} />
        <div className={styles.pills}>
          <div className={styles.pill} />
          <div className={cx("pill", "outline")} />
        </div>
        <div className={styles.orb} />
      </>
    ),
  },
  gallery: {
    light: true,
    content: (
      <div className={styles.gallery}>
        <div /><div /><div /><div /><div />
      </div>
    ),
  },
  dashboard: { row: true, content: <Dashboard detailed={false} /> },
  dashboardDetailed: { row: true, content: <Dashboard detailed /> },
  showcase: {
    light: true,
    content: (
      <>
        <div className={styles.block} />
        <div className={styles.row}>
          <div className={cx("bar", "medium")} style={{ width: "40%" }} />
          <div className={cx("bar", "medium", "faded")} style={{ width: "25%" }} />
        </div>
      </>
    ),
  },
  split: {
    light: true,
    content: (
      <div className={styles.split}>
        <div className={styles.splitText}>
          <div className={cx("bar", "xl")} style={{ width: "90%" }} />
          <div className={cx("bar", "xl")} style={{ width: "60%" }} />
          <div className={cx("pill", "spaced")} />
        </div>
        <div className={styles.block} />
      </div>
    ),
  },
  tiles: {
    content: (
      <div className={styles.tiles}>
        <div /><div /><div /><div /><div /><div /><div /><div />
      </div>
    ),
  },
  columns: {
    content: (
      <>
        <div className={styles.row}>
          <div className={cx("bar", "medium")} style={{ width: "30%" }} />
          <div className={cx("bar", "medium", "faded")} style={{ width: "18%" }} />
        </div>
        <div className={styles.columns}>
          <div /><div /><div />
        </div>
      </>
    ),
  },
};

/** Decorative browser-window placeholder. Swap for next/image once you have real screenshots. */
export default function Mockup({ variant, className }: { variant: MockupVariant; className?: string }) {
  const { light, row, content } = layouts[variant];

  return (
    <div className={[styles.mock, light && styles.light, className].filter(Boolean).join(" ")} aria-hidden="true">
      <div className={styles.toolbar}>
        <b /><b /><b />
      </div>
      <div className={row ? cx("body", "bodyRow") : styles.body}>{content}</div>
    </div>
  );
}
