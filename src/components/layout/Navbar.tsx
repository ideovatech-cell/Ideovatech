"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import Brand from "@/components/ui/Brand";
import ButtonLink from "@/components/ui/ButtonLink";
import { navLinks } from "@/data/site";

export default function Navbar() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isDrawerOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    drawerRef.current?.querySelector<HTMLElement>("a, button")?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsDrawerOpen(false);
        return;
      }

      if (event.key !== "Tab") return;
      const focusable = drawerRef.current?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      if (!focusable?.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      menuButtonRef.current?.focus();
    };
  }, [isDrawerOpen]);

  return (
    <nav className="absolute inset-x-0 top-0 z-50 flex w-full items-center justify-between gap-0 bg-transparent px-3 py-5 sm:gap-4 sm:px-6 md:px-16 md:py-7">
      <Brand />
      <div className="hidden flex-wrap items-center gap-x-8 gap-y-2 bg-transparent text-sm font-medium md:flex">
        {navLinks.map((link) => {
          const isCurrentPage = typeof window !== 'undefined' && window.location.pathname === '/';
          const href = isCurrentPage ? link.href : `/${link.href}`;
          
          return (
            <Link 
              key={link.href} 
              className="relative py-1 after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[var(--ink)] after:transition-transform after:duration-[350ms] hover:after:scale-x-100 font-medium" 
              href={href}
            >
              {link.label}
            </Link>
          );
        })}
        <ButtonLink href="/#contact" size="sm">
          Book a call
        </ButtonLink>
      </div>
      <button
        ref={menuButtonRef}
        type="button"
        aria-label={isDrawerOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isDrawerOpen}
        aria-controls="mobile-navigation"
        className="grid size-11 shrink-0 cursor- bg-[var(--cream)] place-items-center rounded-full border border-[var(--line)] text-[var(--gold)] md:hidden"
        onClick={() => setIsDrawerOpen((open) => !open)}
      >
        <span aria-hidden="true" className="flex w-5 flex-col gap-[5px]">
          <span className={`h-0.5 w-full bg-current transition-transform ${isDrawerOpen ? "translate-y-[3.5px] rotate-45" : ""}`} />
          <span className={`h-0.5 w-full bg-current transition-transform ${isDrawerOpen ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
        </span>
      </button>

      {isDrawerOpen && (
        <div className="fixed inset-0 z-[100] md:hidden">
          <button
            type="button"
            aria-label="Close navigation menu"
            className="absolute inset-0 size-full cursor-pointer border-0 bg-[var(--charcoal)]/70 backdrop-blur-sm"
            onClick={() => setIsDrawerOpen(false)}
          />
          <div
            ref={drawerRef}
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="absolute inset-y-0 right-0 flex w-[min(88vw,380px)] flex-col items-center gap-8 overflow-y-auto border-l border-[var(--line)] bg-[var(--bg)] px-7 py-8 text-center text-[var(--ink)] shadow-2xl"
          >
            <button
              type="button"
              aria-label="Close navigation menu"
              className="self-end grid size-11 cursor-pointer bg-[var(--blue)] place-items-center rounded-full border border-[var(--line)] text-2xl"
              onClick={() => setIsDrawerOpen(false)}
            >
              <span aria-hidden="true">&times;</span>
            </button>
            <div className="flex w-full flex-1 flex-col items-center justify-center gap-7">
              {navLinks.map((link) => {
                const isCurrentPage = typeof window !== 'undefined' && window.location.pathname === '/';
                const href = isCurrentPage ? link.href : `/${link.href}`;
                
                return (
                  <Link
                    key={link.href}
                    className="text-xl font-semibold"
                    href={href}
                    onClick={() => setIsDrawerOpen(false)}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <ButtonLink href="/#contact" className="bg-[var(--gold)] text-[var(--cream)] hover:bg-[var(--gold)] hover:text-[var(--cream)]"  onClick={() => setIsDrawerOpen(false)}>
                Book a call
              </ButtonLink>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
