import { Fragment } from "react";

import { SparkIcon } from "@/components/ui/Icons";
import { marqueeItems } from "@/data/home";

import styles from "./Marquee.module.css";

export default function Marquee() {
  return (
    <div className={styles.band} aria-hidden="true">
      <div className={styles.track}>
        {/* Rendered twice so the loop is seamless */}
        {[0, 1].map((copy) => (
          <div key={copy} className={styles.group}>
            {marqueeItems.map((item) => (
              <Fragment key={item}>
                <span>{item}</span>
                <SparkIcon />
              </Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
