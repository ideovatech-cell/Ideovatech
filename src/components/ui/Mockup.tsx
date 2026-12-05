import type { ReactNode } from "react";

import type { MockupVariant } from "@/types";

function fillClass(light: boolean) {
  return light ? "bg-[var(--charcoal)]" : "bg-[var(--cream)]";
}

function lineClass(light: boolean) {
  return light ? "border-[rgba(28,28,28,0.15)]" : "border-[rgba(237,230,216,0.16)]";
}

function barClass(light: boolean, size: "thin" | "medium" | "tall" | "xl" = "medium") {
  const height = {
    thin: "h-[10px]",
    medium: "h-3",
    tall: "h-5",
    xl: "h-[22px]",
  }[size];

  return `rounded-[2px] ${height} ${fillClass(light)}`;
}

function pillClass(light: boolean, variant?: "outline" | "spaced") {
  return [
    "h-7 w-[86px] rounded-full bg-[var(--red)]",
    variant === "outline" && `border ${lineClass(light)} bg-transparent`,
    variant === "spaced" && "mt-2",
  ]
    .filter(Boolean)
    .join(" ");
}

function Dashboard({ detailed, light }: { detailed: boolean; light: boolean }) {
  const lines = detailed ? [70, 90, 60, 80] : [70, 90, 60];
  const columns = detailed ? [30, 55, 42, 80, 62] : [30, 70, 50];
  const highlight = detailed ? 3 : 1;
  const fill = fillClass(light);
  const line = lineClass(light);

  return (
    <>
      <div className={`flex w-[26%] flex-col gap-[10px] border-r ${line} pr-3.5`}>
        {lines.map((width, i) => (
          <div
            key={i}
            className={`${barClass(light, "thin")} ${i ? "opacity-40" : ""}`}
            style={{ width: `${width}%` }}
          />
        ))}
      </div>
      <div className="flex flex-1 flex-col gap-3">
        <div className="flex gap-[10px]">
          <div className={`h-[60px] flex-1 rounded border ${line}`} />
          <div className="h-[60px] flex-1 rounded bg-[var(--red)]" />
        </div>
        <div className={`flex flex-1 items-end gap-2 rounded border ${line} p-3`}>
          {columns.map((height, i) => (
            <div
              key={i}
              className={`flex-1 ${i === highlight ? "bg-[var(--red)]" : `${fill} opacity-50`}`}
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
      </div>
    </>
  );
}

const layouts: Record<
  MockupVariant,
  { light?: boolean; row?: boolean; content: (light: boolean) => ReactNode }
> = {
  hero: {
    content: (light) => (
      <>
        <div className={barClass(light, "tall")} style={{ width: "72%" }} />
        <div className={barClass(light, "tall")} style={{ width: "48%" }} />
        <div className="mt-1.5 flex gap-[10px]">
          <div className={pillClass(light)} />
          <div className={pillClass(light, "outline")} />
        </div>
        <div className="absolute right-[-30px] bottom-[-40px] size-[200px] rounded-full bg-[var(--red)]" />
      </>
    ),
  },
  gallery: {
    light: true,
    content: () => (
      <div className="grid h-full grid-cols-3 gap-[10px]">
        <div className="col-span-2 rounded bg-[var(--charcoal)]" />
        <div className="rounded bg-[var(--red)]" />
        <div className="rounded border border-[rgba(28,28,28,0.35)]" />
        <div className="rounded bg-[var(--charcoal)] opacity-[0.85]" />
        <div className="rounded border border-[rgba(28,28,28,0.35)]" />
      </div>
    ),
  },
  dashboard: { row: true, content: (light) => <Dashboard detailed={false} light={light} /> },
  dashboardDetailed: { row: true, content: (light) => <Dashboard detailed light={light} /> },
  showcase: {
    light: true,
    content: (light) => (
      <>
        <div className="flex-1 rounded-[var(--radius-sm)] bg-[var(--red)]" />
        <div className="flex gap-[10px]">
          <div className={barClass(light)} style={{ width: "40%" }} />
          <div className={`${barClass(light)} opacity-40`} style={{ width: "25%" }} />
        </div>
      </>
    ),
  },
  split: {
    light: true,
    content: (light) => (
      <div className="flex flex-1 gap-3.5">
        <div className="flex flex-1 flex-col justify-center gap-3">
          <div className={barClass(light, "xl")} style={{ width: "90%" }} />
          <div className={barClass(light, "xl")} style={{ width: "60%" }} />
          <div className={pillClass(light, "spaced")} />
        </div>
        <div className="flex-1 rounded-[var(--radius-sm)] bg-[var(--red)]" />
      </div>
    ),
  },
  tiles: {
    content: (light) => {
      const line = lineClass(light);
      const fill = fillClass(light);

      return (
        <div className="grid h-full grid-cols-4 gap-[10px]">
          <div className="rounded border-0 bg-[var(--red)]" />
          <div className={`rounded border ${line}`} />
          <div className={`rounded border-0 ${fill} opacity-[0.85]`} />
          <div className={`rounded border ${line}`} />
          <div className={`rounded border ${line}`} />
          <div className={`rounded border-0 ${fill} opacity-50`} />
          <div className={`rounded border ${line}`} />
          <div className="rounded border-0 bg-[var(--red)]" />
        </div>
      );
    },
  },
  columns: {
    content: (light) => (
      <>
        <div className="flex gap-[10px]">
          <div className={barClass(light)} style={{ width: "30%" }} />
          <div className={`${barClass(light)} opacity-40`} style={{ width: "18%" }} />
        </div>
        <div className="grid flex-1 grid-cols-3 gap-[10px]">
          <div className={`flex-1 rounded ${fillClass(light)} opacity-90`} />
          <div className="flex-1 rounded bg-[var(--red)]" />
          <div className={`flex-1 rounded ${fillClass(light)} opacity-50`} />
        </div>
      </>
    ),
  },
};

/** Decorative browser-window placeholder. Swap for next/image once you have real screenshots. */
export default function Mockup({ variant, className }: { variant: MockupVariant; className?: string }) {
  const { light = false, row = false, content } = layouts[variant];

  return (
    <div
      className={[
        "relative aspect-[4/3] max-w-full overflow-hidden rounded-[var(--radius-sm)] border border-[rgba(28,28,28,0.2)]",
        light ? "bg-[var(--paper-light)]" : "bg-[var(--charcoal-soft)]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      aria-hidden="true"
    >
      <div className={`flex h-[30px] items-center gap-[6px] border-b px-3 ${lineClass(light)}`}>
        <b className={`block size-2 rounded-full ${light ? "bg-[rgba(28,28,28,0.15)]" : "bg-[rgba(237,230,216,0.16)]"}`} />
        <b className={`block size-2 rounded-full ${light ? "bg-[rgba(28,28,28,0.15)]" : "bg-[rgba(237,230,216,0.16)]"}`} />
        <b className={`block size-2 rounded-full ${light ? "bg-[rgba(28,28,28,0.15)]" : "bg-[rgba(237,230,216,0.16)]"}`} />
      </div>
      <div
        className={`absolute inset-x-0 top-[30px] bottom-0 flex gap-3 overflow-hidden p-[22px] ${
          row ? "flex-row gap-3.5" : "flex-col"
        }`}
      >
        {content(light)}
      </div>
    </div>
  );
}
