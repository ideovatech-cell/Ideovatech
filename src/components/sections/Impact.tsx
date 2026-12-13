import SectionHeader from "@/components/ui/SectionHeader";
import { stats } from "@/data/home";

export default function Impact() {
  return (
    <section className="sec pt-sm">
      <div className="wrap">
        <SectionHeader
          label="Impact"
          title="Built for real business goals."
          titleWidth={900}
          lede="Fundraising totals cover client investor decks with confirmed raises."
        />
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,230px),1fr))] border-t border-[var(--line)]">
          {stats.map((stat) => (
            <div key={stat.label} className="border-b border-[var(--line)] py-10 pr-7">
              <span className="block font-[var(--font-display)] text-[clamp(72px,7vw,136px)] gap-10 font-black leading-[0.9]">
                {stat.value}
                {stat.suffix && <em className="not-italic text-[var(--blue)]">{stat.suffix}</em>}
              </span>
              <div className="label mt-[14px]">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
