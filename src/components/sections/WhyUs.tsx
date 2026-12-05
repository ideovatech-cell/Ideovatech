import ButtonLink from "@/components/ui/ButtonLink";
import SectionHeader from "@/components/ui/SectionHeader";
import { comparisonColumns, comparisonRows } from "@/data/services";

const cx = (...names: (string | false)[]) => names.filter(Boolean).join(" ");

export default function WhyUs() {
  return (
    <section className="sec pt-sm">
      <div className="wrap">
        <SectionHeader
          label="Why choose us"
          title="Why teams choose us over the usual alternatives."
          titleWidth={1000}
          lede="Story, design, build and video in one workflow, so you move faster without managing scattered vendors."
        />

        <div className="overflow-x-auto pb-2">
          <div className="grid min-w-[880px] grid-cols-[1.3fr_repeat(5,1fr)] overflow-hidden rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--paper)]" role="table">
            <div className="contents" role="row">
              <div role="columnheader" className="flex items-end border-b border-[var(--line)] px-[18px] py-5 font-[var(--font-display)] text-2xl leading-none font-extrabold uppercase" />
              {comparisonColumns.map((column, i) => (
                <div key={column} role="columnheader" className={cx("flex items-end border-b border-[var(--line)] px-[18px] py-5 font-[var(--font-display)] text-2xl leading-none font-extrabold uppercase", i === 0 ? "justify-center bg-[rgba(179,38,30,0.09)] text-[var(--red)]" : "justify-center")}>
                  {column}
                </div>
              ))}
            </div>

            {comparisonRows.map((row, r) => {
              const last = r === comparisonRows.length - 1;
              return (
                <div key={row.feature} className="contents" role="row">
                  <div role="rowheader" className={cx("flex items-center border-b border-[var(--line)] px-[18px] py-5 text-sm", last && "border-b-0")}>
                    {row.feature}
                  </div>
                  {row.values.map((included, i) => (
                    <div key={i} role="cell" className={cx("flex items-center border-b border-[var(--line)] px-[18px] py-5 text-sm", i === 0 ? "justify-center bg-[rgba(179,38,30,0.09)]" : "justify-center", last && "border-b-0")}>
                      <span className={included ? "inline-flex size-[26px] items-center justify-center rounded-full bg-[var(--red)] text-sm font-bold text-[var(--cream)]" : "font-bold text-[var(--mute)]"} aria-label={included ? "Yes" : "No"} role="img">
                        {included ? "✓" : "–"}
                      </span>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>

        <div className="actions mt-12">
          <ButtonLink href="#contact" arrow>
            Start a project
          </ButtonLink>
          <a className="ghost" href="#work">
            See our work
          </a>
        </div>
      </div>
    </section>
  );
}
