import ButtonLink from "@/components/ui/ButtonLink";
import type { VerticalPageData } from "@/data/vertical-pages";

export default function VerticalContact({ page }: { page: VerticalPageData }) {
  return (
    <section id="contact" className="sec pt-sm">
      <div className="wrap">
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-8 md:p-12 text-center">
          <h2 className="disp text-[clamp(36px,5vw,76px)] font-bold text-[var(--cream)] mb-4 leading-snug">
            Let's Get Started
          </h2>
          <p className="text-[16px] md:text-[18px] text-[var(--cream)]/80 mb-8 leading-relaxed max-w-[700px] mx-auto">
            Raising a Pre-Seed or Seed round? Tell us what you're building. Send your current draft, Notion doc, or raw idea—we'll map out your research, financial model, and deck timeline within 24 hours.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-8">
            <ButtonLink href="#contact" arrow>
              Book a free 15-minute call
            </ButtonLink>
          </div>
          <div className="text-[14px] text-[var(--cream)]/70">
            <a href="mailto:hello@ideovatech.com" className="hover:text-[var(--cream)] transition">
              hello@ideovatech.com
            </a>
            {" · "}
            <span>NDA available on request</span>
          </div>
        </div>
      </div>
    </section>
  );
}
