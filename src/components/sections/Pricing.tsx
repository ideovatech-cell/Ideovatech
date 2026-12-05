import ButtonLink from "@/components/ui/ButtonLink";
import SectionHeader from "@/components/ui/SectionHeader";
import { plans } from "@/data/services";

import styles from "./Pricing.module.css";

export default function Pricing() {
  return (
    <section id="pricing" className="sec pt-sm">
      <div className="wrap">
        <SectionHeader
          label="Pricing"
          title="Clear scopes. Pick what fits."
          titleWidth={900}
          lede="Every project is quoted on its scope. Tell us what you need."
        />
        <div className={styles.plans}>
          {plans.map((plan) => (
            <div key={plan.name} className={plan.tag ? `dark ${styles.plan}` : styles.plan}>
              {plan.tag && <span className={styles.tag}>{plan.tag}</span>}
              <div className="label">{plan.name}</div>
              <div className={styles.price}>
                Custom<small> quote</small>
              </div>
              <p>{plan.summary}</p>
              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <ButtonLink href="#contact" variant={plan.tag ? "red" : "ink"}>
                {plan.cta}
              </ButtonLink>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
