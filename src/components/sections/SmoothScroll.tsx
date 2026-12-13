"use client";

import "lenis/dist/lenis.css";

import Lenis from "lenis";
import { useEffect } from "react";

export default function SmoothScroll() {
  useEffect(() => {
    // respect users who turn animations off
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.4, // higher = floatier, more cinematic
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      wheelMultiplier: 0.9,
    });

    let modalLockCount = 0;
    const lockForModal = () => {
      modalLockCount += 1;
      if (modalLockCount === 1) lenis.stop();
    };
    const unlockForModal = () => {
      modalLockCount = Math.max(0, modalLockCount - 1);
      if (modalLockCount === 0) lenis.start();
    };
    window.addEventListener("modal-scroll-lock", lockForModal);
    window.addEventListener("modal-scroll-unlock", unlockForModal);

    let raf = requestAnimationFrame(function loop(time) {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    });

    // smooth in-page anchor links (#work, #about…). "#contact" is left alone because ContactModal opens on it.
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey) return;
      const link = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      const href = link?.getAttribute("href");
      if (!href || href === "#" || href === "#contact") return;
      const target = document.querySelector<HTMLElement>(href);
      if (!target) return;
      event.preventDefault();
      lenis.scrollTo(target, { offset: -80, duration: 1.8 });
      history.pushState(null, "", href);
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("modal-scroll-lock", lockForModal);
      window.removeEventListener("modal-scroll-unlock", unlockForModal);
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);

  return null;
}