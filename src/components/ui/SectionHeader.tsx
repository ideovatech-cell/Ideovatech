import type { ReactNode } from "react";

import styles from "./SectionHeader.module.css";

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
    <div className={className ? `${styles.head} ${className}` : styles.head}>
      <div>
        {label && <div className={`label red ${styles.label}`}>{label}</div>}
        <h2 className="disp h2" style={{ maxWidth: titleWidth }}>
          {title}
        </h2>
      </div>
      {lede && <p className="lede">{lede}</p>}
    </div>
  );
}
