import type { ReactNode } from "react";

interface SectionHeaderProps {
  label?: string;
  title: ReactNode;
  lede?: string;
  /** Max width of the heading in px, used to control line breaks. */
  titleWidth?: number;
  className?: string;
}

export default function SectionHeader({ label, title, lede, titleWidth, className }: SectionHeaderProps) {
  return (
    <div className={`flex flex-wrap items-end justify-between gap-x-12 gap-y-6 md:justify-start justify-center ${className ?? "mb-14"}`}>
      <div>
        {label && <div className="text-[var(--gold)] mb-[18px]">{label}</div>}
        <h2 className="disp text-[var(--cream)] h2" style={{ maxWidth: titleWidth }}>
          {title}
        </h2>
      </div>
      {lede && <p className="lede">{lede}</p>}
    </div>
  );
}
