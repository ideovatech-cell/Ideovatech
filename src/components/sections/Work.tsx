import ButtonLink from "@/components/ui/ButtonLink";
import SectionHeader from "@/components/ui/SectionHeader";

import WorkGallery from "./WorkGallery";
import styles from "./Work.module.css";

export default function Work() {
  return (
    <section id="work" className="sec">
      <div className="wrap">
        <SectionHeader
          label="Our work"
          title="Recent work."
          lede="Investor, sales and corporate work, from pre-seed fundraising decks to multi-page process guides."
        />
        <WorkGallery />
        <div className={styles.more}>
          <ButtonLink href="#contact" variant="ink" arrow>
            Ask for more samples
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
