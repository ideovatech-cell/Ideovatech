import { ArrowIcon } from "@/components/ui/Icons";
import SectionHeader from "@/components/ui/SectionHeader";
import { services } from "@/data/services";

const pad = (n: number) => String(n).padStart(2, "0");

export default function Services() {
  return (
    <section id="services" className="sec pt-md">
      <div className="wrap">
        <SectionHeader
          label="What we do"
          title="Six specialist services. One team."
          titleWidth={900}
          lede="Start with your fundraising narrative and financial model, then add product, web, and launch assets as you grow."
        />
        <div className="border-b border-[var(--line)]">
          {services.map((service, i) => (
            <a key={service.title} className="group relative isolate grid grid-cols-[72px_minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,0.8fr)_56px] items-center gap-x-9 gap-y-5 border-t border-[var(--line)] py-[38px] transition-[padding] duration-[450ms] [transition-timing-function:var(--ease-in-out)] hover:pl-5 hover:text-[var(--cream)] max-[980px]:grid-cols-[44px_minmax(0,1fr)_56px] max-[640px]:grid-cols-[minmax(0,1fr)_auto] max-[640px]:gap-x-4 max-[640px]:gap-y-4 max-[640px]:px-2 max-[640px]:py-7 max-[640px]:hover:pl-0" href="#contact">
              <span aria-hidden="true" className="absolute inset-y-0 -inset-x-7 -z-10 origin-bottom scale-y-0 bg-[var(--gold)] transition-transform duration-[450ms] [transition-timing-function:var(--ease-in-out)] group-hover:scale-y-100" />
              <span className="md:w-28 font-[var(--font-display)] text-[22px] font-extrabold text-[var(--blue)] transition-colors duration-300 group-hover:text-[var(--cream)] max-[640px]:row-[1] max-[640px]:text-lg">
                {pad(i + 1)} / {pad(services.length)}
              </span>
              <div className="max-[640px]:col-span-full max-[640px]:row-[2]">
                <h3 className="disp text-[var(--blue)] group-hover:text-[var(--cream)] text-[clamp(36px,4.6vw,66px)] max-[640px]:text-[clamp(30px,8vw,40px)]">{service.title}</h3>
                <div className="mt-4 flex flex-wrap gap-2 max-[980px]:col-[2/-1] max-[640px]:mt-3 max-[640px]:justify-center">
                  {service.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-[var(--line)] px-[11px] py-[5px] text-[11px] font-bold tracking-[0.08em] text-[var(--blue)] uppercase transition-colors duration-300 group-hover:border-[rgba(237,230,216,0.5)] group-hover:text-[var(--cream)]">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <p className="m-0 text-[var(--mute)] transition-colors duration-300 group-hover:text-[var(--cream)] max-[980px]:col-[2/-1] max-[640px]:col-span-full max-[640px]:row-[3] max-[640px]:justify-self-center max-[640px]:max-w-[42ch] max-[640px]:text-sm">{service.description}</p>
              <span className="label text-inherit max-[640px]:col-span-full max-[640px]:row-[4] max-[640px]:justify-self-center max-[640px]:rounded-full max-[640px]:border max-[640px]:border-[var(--gold)] max-[640px]:px-4 max-[640px]:py-2 max-[640px]:text-[var(--gold)]">
                {service.action}
              </span>
              <span className="flex size-14 items-center justify-center rounded-full border border-[var(--line)] transition-[transform,background,color,border-color] duration-[450ms] group-hover:rotate-[-45deg] group-hover:border-transparent group-hover:bg-[var(--paper)] group-hover:text-[var(--gold)] max-[980px]:col-[3] max-[980px]:row-[1] max-[640px]:col-[2] max-[640px]:size-11 max-[640px]:row-[1]">
                <ArrowIcon className="icon h-[22px] w-[22px]" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
