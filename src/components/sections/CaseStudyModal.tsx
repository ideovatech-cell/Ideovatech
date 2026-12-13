"use client";

import { useEffect, useRef } from "react";

import ButtonLink from "@/components/ui/ButtonLink";
import type { Project } from "@/types";

export default function CaseStudyModal({
  project,
  onClose,
  onNavigate,
}: {
  project: Project;
  onClose: () => void;
  onNavigate?: (direction: 1 | -1) => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const study = project.study;

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    const prevFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onNavigate?.(-1);
      if (e.key === "ArrowRight") onNavigate?.(1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      prevFocus?.focus();
    };
  }, [onClose, onNavigate]);

  return (
    <div
      className="case-study-modal fixed inset-0 z-[100] flex items-center justify-center bg-[var(--charcoal)]/[0.55] p-3 backdrop-blur-sm md:p-6 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${project.name} case study`}
        className="relative grid h-full max-h-[920px] w-full max-w-[1240px] grid-cols-1 overflow-hidden rounded-[28px] bg-[var(--bg)] shadow-2xl md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <button
          ref={closeRef}
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 grid size-10 cursor-pointer place-items-center rounded-full bg-[var(--charcoal)] text-[var(--ink)] shadow-md transition-transform duration-300 hover:scale-105"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M3 3l10 10M13 3L3 13" />
          </svg>
        </button>

        {/* Left: details (its own scroll on desktop) */}
        <div className="order-2 overflow-y-auto p-6 md:order-1 md:p-12">
          <h3 className="disp text-[#ede6d8] text-5xl">{project.name}</h3>

          {study && (
            <>
              <dl className="mt-8 grid grid-cols-3 gap-4 text-[#ede6d8] text-sm">
                {[
                  ["Category", project.meta],
                  ["Industry", study.industry],
                  ["Duration", study.duration],
                ].map(([k, v]) => (
                <div key={k}>
                  <dt className="label text-(--blue)">{k}</dt>
                  <dd className="ml-0 mt-1 font-semibold text-(--cream)">{v}</dd>
                </div>
                ))}
              </dl>

              <div className="mt-8">
                <ButtonLink href={study.caseStudyHref ?? "#contact"} className="btn--gold" variant="gold" arrow onClick={onClose}>
                  {study.caseStudyHref ? "View full case study" : "Ask for the full deck"}
                </ButtonLink>
              </div>

              <h4 className="mt-12 text-2xl font-semibold text-[--cream]">About the project</h4>
              <p className="mt-3 max-w-[52ch] leading-[1.7] text-[--cream]/70">{study.about}</p>

              <h4 className="mt-12 text-2xl font-semibold text-[--cream]">Design process</h4>
              <ul className="mt-4 flex max-w-[360px] flex-col gap-3">
                {study.process.map((step) => (
                  <li key={step} className="rounded-2xl bg-[--cream] px-5 py-3.5 text-sm text-[--charcole]">
                    {step}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        {/* Right: stacked mockups (scrolls independently) */}
        <div className="order-1 flex flex-col gap-4 overflow-y-auto bg-[var(--ink)]/[0.04] p-3 md:order-2 md:p-5">
          {project.images?.map((src, i) => (
            <img
              key={src}
              src={src}
              alt={`${project.name} slide mockup ${i + 1}`}
              loading={i < 2 ? "eager" : "lazy"}
              className="w-full rounded-[20px] object-contain"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
