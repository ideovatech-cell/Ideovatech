import SectionHeader from "@/components/ui/SectionHeader";
import { processSteps } from "@/data/home";

export default function Process() {
  return (
    <section id="process" className="sec pt-sm">
      <div className="wrap">
        <SectionHeader
          className="mb-[72px]"
          label="Process"
          title="From first idea to delivery, as one workflow."
          titleWidth={800}
        />
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,210px),1fr))] gap-x-7 gap-y-12">
          {processSteps.map((step, i) => (
            <div key={step.title} className="group relative pt-[30px] before:absolute before:top-0 before:left-0 before:h-0.5 before:w-full before:bg-[var(--line)] after:absolute after:top-0 after:left-0 after:h-0.5 after:w-[30%] after:bg-[var(--gold)] after:transition-[width] after:duration-700 after:[transition-timing-function:var(--ease-out)] hover:after:w-full">
              <span className="mb-3 block font-[var(--font-display)] text-[90px] leading-[0.9] font-black  [-webkit-text-stroke:1px_rgba(28,28,28,0.5)] transition-colors duration-300 group-hover:text-[var(--gold)] group-hover:[-webkit-text-stroke-color:var(--gold)]">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="disp text-[var(--blue)] mb-[14px] text-[39px]">{step.title}</h3>
              <p className="m-0 text-[14px] text-[var(--cream)]">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
