"use client";

import { useCallback, useEffect, useState } from "react";

import { ArrowIcon } from "@/components/ui/Icons";
import Mockup from "@/components/ui/Mockup";
import { projectVerticals, VERTICAL_EVENT, verticalFilters, type VerticalFilter } from "@/data/verticals";
import { projects, workFilters } from "@/data/work";
import type { Project } from "@/types";

import CaseStudyModal from "./CaseStudyModal";

type Filter = (typeof workFilters)[number]["id"];

const domainOf = (url: string) => new URL(url).hostname.replace(/^www\./, "");

function BrowserFrame({ project }: { project: Project }) {
  return (
    <div className="grid h-[255px] place-items-center" style={{ background: project.tint ?? "#1b2540" }}>
      <div className=" overflow-hidden rounded-xl  shadow-[0_25px_50px_-20px_rgba(0,0,0,0.6)] transition-transform duration-[900ms] [transition-timing-function:var(--ease-out)] group-hover:-translate-y-1.5 group-hover:scale-[1.03]">
        <img src={project.cover} alt={`${project.name} website`} loading="lazy" className="block w-full h-full object-cover" />
      </div>
    </div>
  );
}

export default function WorkGallery() {
  const [active, setActive] = useState<Filter>("deck");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [vertical, setVertical] = useState<VerticalFilter>("all");
  const inCategory = active === "all" ? projects : projects.filter((p) => p.category === active);
  const visible =
    active === "deck" && vertical !== "all"
      ? inCategory.filter((p) => projectVerticals[p.name] === vertical)
      : inCategory;

  // Lets the hero's specialization card open the matching deck filter.
  useEffect(() => {
    const onVertical = (e: Event) => {
      setActive("deck");
      setVertical((e as CustomEvent<VerticalFilter>).detail);
      setOpenIndex(null);
    };
    window.addEventListener(VERTICAL_EVENT, onVertical);
    return () => window.removeEventListener(VERTICAL_EVENT, onVertical);
  }, []);
  const close = useCallback(() => setOpenIndex(null), []);
  const navigate = useCallback(
    (dir: 1 | -1) =>
      setOpenIndex((i) => {
        const withStudy = visible.map((p, idx) => (p.images?.length ? idx : -1)).filter((idx) => idx >= 0);
        if (i === null || withStudy.length === 0) return i;
        const pos = withStudy.indexOf(i);
        return withStudy[(pos + dir + withStudy.length) % withStudy.length];
      }),
    [visible],
  );
  const open = openIndex !== null ? visible[openIndex] : null;

  return (
    <>
      <div className="mb-5 flex flex-wrap gap-[10px]" role="group" aria-label="Filter projects">
        {workFilters.map((filter) => (
          <button
            key={filter.id}
            type="button"
            className="cursor-pointer rounded-full border border-[var(--line)] bg-transparent px-[18px] py-[9px] text-[13px] leading-[1.5] font-bold text-[var(--ink)] transition-colors duration-300 hover:border-[var(--ink)] aria-pressed:border-[var(--ink)] aria-pressed:bg-[var(--ink)] aria-pressed:text-[var(--bg)]"
            aria-pressed={active === filter.id}
            onClick={() => {
              setActive(filter.id);
              setVertical("all");
              setOpenIndex(null);
            }}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {active === "deck" && (
        <div className="flex flex-wrap gap-2 border-t border-[var(--line)] pt-5" role="group" aria-label="Filter pitch decks by industry">
          {verticalFilters.map((v) => (
            <button
              key={v.id}
              type="button"
              className="cursor-pointer rounded-full border border-[var(--line)] bg-white/[0.04] px-4 py-1.5 text-[12px] font-semibold text-[var(--ink)]/75 transition-colors duration-300 hover:border-[#F29D1E] hover:text-[var(--ink)] aria-pressed:border-[#F29D1E] aria-pressed:bg-[#F29D1E] aria-pressed:text-[#111215]"
              aria-pressed={vertical === v.id}
              onClick={() => {
                setVertical(v.id);
                setOpenIndex(null);
              }}
            >
              {v.label}
            </button>
          ))}
        </div>
      )}

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-10">
        {visible.map((project, index) => {
          const hasStudy = Boolean(project.images?.length);
          const isSite = Boolean(project.url) && !hasStudy;
          const content = (
            <>
              <div className="relative overflow-hidden rounded-[22px]   shadow-[0_30px_60px_-30px_rgba(0,0,0,0.7)]">
                {isSite ? (
                  <BrowserFrame project={project} />
                ) : project.cover ? (
                  <img
                    src={project.cover}
                    alt={`${project.name} pitch deck`}
                    loading="lazy"
                    className="h-[255px] w-full object-cover transition-transform duration-[900ms] [transition-timing-function:var(--ease-out)] group-hover:scale-[1.05]"
                  />
                ) : (
                  project.mockup && <Mockup variant={project.mockup} />
                )}

                <span className="absolute top-4 left-4 rounded-full bg-[var(--bg)]/80 px-3 py-1.5 text-[11px] font-bold tracking-[0.14em] text-[var(--ink)] backdrop-blur">
                  {String(index + 1).padStart(2, "0")}
                </span>

                {(hasStudy || isSite) && (
                  <div className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-black/60 via-transparent to-transparent p-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[13px] font-bold text-black">
                      {isSite ? "Visit website" : "View case study"}
                      <ArrowIcon />
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-5 flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <h3 className="disp text-4xl text-[var(--ink)]">{project.name}</h3>
                  <p className="label mt-2">{project.meta}</p>
                </div>
                <span
                  aria-hidden
                  className="mt-1 grid size-10 shrink-0 place-items-center rounded-full border border-[var(--ink)]/25 text-[var(--ink)] transition-colors duration-300 group-hover:border-[var(--ink)] group-hover:bg-[var(--ink)] group-hover:text-[var(--bg)]"
                >
                  <ArrowIcon />
                </span>
              </div>
            </>
          );

          const cls =
            "group block w-full cursor-pointer border-0 bg-transparent p-0 text-center text-[var(--ink)] no-underline transition-transform duration-500 [transition-timing-function:var(--ease-out)] hover:-translate-y-2 focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[var(--ink)] md:text-left";

          if (hasStudy) {
            return (
              <button key={project.name} type="button" className={cls} onClick={() => setOpenIndex(index)}>
                {content}
              </button>
            );
          }
          if (isSite) {
            return (
              <a key={project.name} className={cls} href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`${project.name} – visit website (opens in a new tab)`}>
                {content}
              </a>
            );
          }
          return (
            <a key={project.name} className={cls} href="#contact">
              {content}
            </a>
          );
        })}
      </div>

      {visible.length === 0 && (
        <p className="rounded-[22px] border border-dashed border-[var(--line)] px-6 py-12 text-center text-[var(--ink)]">
          Samples for this industry are shared on request.{" "}
          <a href="#contact" className="font-bold text-[#F29D1E]">Ask us</a>
        </p>
      )}

      {open && <CaseStudyModal project={open} onClose={close} onNavigate={navigate} />}
    </>
  );
}