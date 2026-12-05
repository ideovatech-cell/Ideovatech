import { Fragment } from "react";

import { SparkIcon } from "@/components/ui/Icons";
import { marqueeItems } from "@/data/home";

export default function Marquee() {
  return (
    <div className="relative z-[3] mx-[-3%] rotate-[-1.4deg] overflow-hidden bg-[var(--red)] text-[var(--cream)] shadow-[0_20px_50px_rgba(28,28,28,0.25)]" aria-hidden="true">
      <div className="flex w-max animate-marquee-scroll">
        {/* Rendered twice so the loop is seamless */}
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center gap-12 whitespace-nowrap px-6 py-[14px] font-[var(--font-display)] text-[44px] font-extrabold tracking-[0.01em] uppercase">
            {marqueeItems.map((item) => (
              <Fragment key={item}>
                <span>{item}</span>
                <span className="[&_svg]:h-[22px] [&_svg]:w-[22px] [&_svg]:fill-current">
                  <SparkIcon />
                </span>
              </Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
