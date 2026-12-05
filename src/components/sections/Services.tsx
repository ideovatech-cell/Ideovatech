import { ArrowIcon } from "@/components/ui/Icons";
import SectionHeader from "@/components/ui/SectionHeader";
import { services } from "@/data/services";

import styles from "./Services.module.css";

const pad = (n: number) => String(n).padStart(2, "0");

export default function Services() {
  return (
    <section id="services" className="sec pt-md">
      <div className="wrap">
        <SectionHeader
          label="What we do"
          title="Six specialist services. One team."
          titleWidth={900}
          lede="Start with the service you need now and add others as your project grows."
        />
        <div className={styles.list}>
          {services.map((service, i) => (
            <a key={service.title} className={styles.row} href="#contact">
              <span className={styles.number}>
                {pad(i + 1)} / {pad(services.length)}
              </span>
              <div>
                <h3 className={`disp ${styles.title}`}>{service.title}</h3>
                <div className={styles.chips}>
                  {service.tags.map((tag) => (
                    <span key={tag} className={styles.chip}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <p>{service.description}</p>
              <span className={`label ${styles.action}`}>{service.action}</span>
              <span className={styles.arrow}>
                <ArrowIcon className={`icon ${styles.arrowIcon}`} />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
