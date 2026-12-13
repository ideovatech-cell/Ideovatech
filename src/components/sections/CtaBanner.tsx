import ButtonLink from "@/components/ui/ButtonLink";

export default function CtaBanner() {
  return (
    <section className="pb-[130px]">
      <div className="wrap">
        <div className="bg-[var(--blue)] relative flex flex-wrap items-center justify-between gap-x-16 gap-y-8 overflow-hidden rounded-[var(--radius-lg)] p-[clamp(40px,6vw,88px)]">
            <div className="pointer-events-none absolute top-[-200px] right-[-120px] size-[620px] rounded-full bg-[radial-gradient(circle,rgba(10,23,44,0.7)_2%,transparent_60%)]" />          <div className="relative max-w-[760px]">
            <div className="label text-[var(--paper)] mb-5">Book a call</div>
            <h2 className="disp text-[var(--paper)] text-[clamp(48px,7vw,104px)]">Need more than one service?</h2>
            <p className="m-0 mt-6 max-w-[560px] text-lg text-[var(--paper)]">Combine your pitch deck, brand, website and launch video in one connected project.</p>
          </div>
          <div className="relative">
            <ButtonLink href="#contact" arrow>
            Start a project
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
