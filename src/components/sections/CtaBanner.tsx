import ButtonLink from "@/components/ui/ButtonLink";

import styles from "./CtaBanner.module.css";

export default function CtaBanner() {
  return (
    <section className={styles.section}>
      <div className="wrap">
        <div className={`dark ${styles.banner}`}>
          <div className={styles.copy}>
            <div className="label">Book a call</div>
            <h2 className="disp">Need more than one service?</h2>
            <p>Combine your pitch deck, brand, website and launch video in one connected project.</p>
          </div>
          <ButtonLink href="#contact" arrow>
            Start a project
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
