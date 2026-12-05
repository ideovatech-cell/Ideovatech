import ButtonLink from "@/components/ui/ButtonLink";
import { faqs } from "@/data/contact";

import styles from "./Faq.module.css";

export default function Faq() {
  return (
    <section id="faq" className="sec pt-sm">
      <div className="wrap">
        <div className={styles.grid}>
          <div>
            <div className={`label red ${styles.label}`}>FAQ</div>
            <h2 className={`disp ${styles.title}`}>Frequently asked questions.</h2>
            <div className={styles.cta}>
              <ButtonLink href="#contact" arrow>
                Book a call
              </ButtonLink>
            </div>
          </div>
          <div className={styles.list}>
            {faqs.map((faq, i) => (
              <details key={faq.question} open={i === 0}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
