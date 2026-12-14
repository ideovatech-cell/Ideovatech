"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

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
  const [portalRoot, setPortalRoot] = useState<HTMLElement | null>(null);
  const study = project.study;

  useEffect(() => {
    setPortalRoot(document.body);
  }, []);

  useEffect(() => {
    if (!portalRoot) return;

    const prevOverflow = document.body.style.overflow;
    const prevFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    window.dispatchEvent(new Event("modal-scroll-lock"));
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
      window.dispatchEvent(new Event("modal-scroll-unlock"));
      prevFocus?.focus();
    };
  }, [onClose, onNavigate, portalRoot]);

  const modal = (
    <div
      data-lenis-prevent
      className="case-study-modal fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto overscroll-contain bg-[var(--charcoal)]/[0.55] p-3 backdrop-blur-sm [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:items-center md:p-6"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${project.name} case study`}
        className="relative grid h-auto min-h-[calc(100dvh-24px)] w-full max-w-[1240px] grid-cols-1 overflow-visible rounded-[28px] bg-[var(--bg)] shadow-2xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:h-[min(92dvh,920px)] md:min-h-0 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:overflow-hidden"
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
        <div
          data-lenis-prevent
          className="order-2 overflow-visible p-6 text-center md:order-1 md:overflow-y-auto md:p-12 md:text-left [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <h3 className="disp text-5xl text-[#ede6d8]">{project.name}</h3>

          {study && (
            <>
              <dl className="mt-8 grid grid-cols-1 gap-4 text-sm text-[#ede6d8] min-[480px]:grid-cols-3">
                {[
                  ["Category", project.meta],
                  ["Industry", study.industry],
                  ["Duration", study.duration],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="label text-[var(--blue)]">{k}</dt>
                    <dd className="mt-1 ml-0 font-semibold text-[var(--cream)]">{v}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8 flex justify-center md:justify-start">
                <ButtonLink href={study.caseStudyHref ?? "#contact"} className="btn--gold" variant="gold" arrow onClick={onClose}>
                  {study.caseStudyHref ? "View full case study" : "Ask for the full deck"}
                </ButtonLink>
              </div>

              <h4 className="mt-12 text-2xl font-semibold text-[var(--cream)]">About the project</h4>
              <p className="mt-3 max-w-[52ch] leading-[1.7] text-[var(--cream)]/70">{study.about}</p>

              <h4 className="mt-12 text-2xl font-semibold text-[var(--cream)]">Design process</h4>
              <ul className="mx-auto mt-4 flex max-w-[360px] list-none flex-col gap-3 p-0 md:mx-0">
                {study.process.map((step) => (
                  <li key={step} className="rounded-2xl bg-[var(--cream)] px-5 py-3.5 text-sm text-[var(--charcoal)]">
                    {step}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        {/* Right: full-length mockup (scrolls independently) */}
        <div
          data-lenis-prevent
          className="order-1 flex flex-col gap-4 overflow-visible bg-[var(--ink)]/[0.04] p-3 md:order-2 md:overflow-y-auto md:p-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {project.images?.map((src, i) => (
            <img
              key={src}
              src={src}
              alt={`${project.name} case study mockups ${i + 1}`}
              loading="eager"
              className="block w-full rounded-[20px] object-contain"
            />
          ))}
        </div>
      </div>
    </div>
  );

  return portalRoot ? createPortal(modal, portalRoot) : null;
}