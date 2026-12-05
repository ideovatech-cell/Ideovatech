import SectionHeader from "@/components/ui/SectionHeader";
import { processSteps } from "@/data/home";

import styles from "./Process.module.css";

export default function Process() {
  return (
    <section id="process" className="sec pt-sm">
      <div className="wrap">
        <SectionHeader
          className={styles.header}
          label="Process"
          title="From first idea to delivery, as one workflow."
          titleWidth={900}
        />
        <div className={styles.steps}>
          {processSteps.map((step, i) => (
            <div key={step.title} className={styles.step}>
              <span className={styles.number}>{String(i + 1).padStart(2, "0")}</span>
              <h3 className="disp">{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
