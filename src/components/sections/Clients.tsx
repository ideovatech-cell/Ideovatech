import SectionHeader from "@/components/ui/SectionHeader";
import { clients } from "@/data/home";

import styles from "./Clients.module.css";

export default function Clients() {
  return (
    <section className="sec pb-md">
      <div className="wrap">
        <SectionHeader
          className={styles.header}
          title="Story, design and technology in one studio."
          titleWidth={980}
          lede="Selected clients we have designed for."
        />
        <div className={styles.logos}>
          {clients.map((client) => (
            <div key={client} className={styles.logo}>
              {client}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
