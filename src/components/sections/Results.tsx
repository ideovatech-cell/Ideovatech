import SectionHeader from "@/components/ui/SectionHeader";
import { results } from "@/data/work";

export default function Results() {
  return (
    <section className="sec pt-sm">
      <div className="wrap">
        <SectionHeader
          label="Client results"
          title="Decks behind real raises."
          lede="Funding raised by clients whose investor decks we designed."
        />
        <div className="grid-auto gap-5">
          {results.map((result) => (
            <div key={result.client} className={`flex flex-col justify-between gap-6 rounded-[var(--radius-md)] border p-8 ${
              result.featured
                ? "dark border-[var(--blue)] bg-[var(--blue)]"
                : "border-[var(--blue)] bg-[var(--cream)] text-[var(--paper)]"
            }`}>
              <div className="text-[15px] tracking-[0.2em] font-medium ">{result.amount}</div>
              <blockquote className="m-0 text-[17px] font-medium leading-[1.55]">{result.quote}</blockquote>
              <div className="flex items-center md:justify-start justify-center gap-3.5 text-sm">
                <span className="flex size-11 items-center justify-center rounded-full bg-[var(--paper)] font-bold text-[var(--cream)]" aria-hidden="true">
                  {result.client[0]}
                </span>
                <div>
                  <b>{result.client}</b>
                  <div className="">{result.industry}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
