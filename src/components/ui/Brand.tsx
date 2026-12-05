import { site } from "@/data/site";

import styles from "./Brand.module.css";

export default function Brand() {
  return (
    <a className={styles.brand} href="#top">
      <i aria-hidden="true" />
      {site.name}
    </a>
  );
}
