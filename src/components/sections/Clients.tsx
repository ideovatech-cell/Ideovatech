import SectionHeader from "@/components/ui/SectionHeader";
import { clients } from "@/data/home";

export default function Clients() {
  return (
    <section className="sec pb-md">
      <div className="wrap">
        <SectionHeader
          className="mb-0"
          title="Story, design and technology in one studio."
          titleWidth={980}
          lede="Selected clients we have designed for."
        />
        <div className="mt-14 grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-4">
          {clients.map((client) => (
            <div key={client} className="flex h-[84px] items-center justify-center rounded-[10px] border border-dashed border-[var(--cream)] text-xs font-bold tracking-[0.16em] text-[var(--cream)] uppercase">
              {client}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
