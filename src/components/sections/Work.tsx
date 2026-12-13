import ButtonLink from "@/components/ui/ButtonLink";
import SectionHeader from "@/components/ui/SectionHeader";

import WorkGallery from "./WorkGallery";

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
        <div className="mt-[72px] text-center md:justify-start justify-center">
          <ButtonLink href="#contact" variant="gold" arrow>
            Ask for more samples
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
