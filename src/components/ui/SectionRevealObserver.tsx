"use client";

import { useEffect } from "react";

export default function SectionRevealObserver() {
  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const targets = document.querySelectorAll<HTMLElement>("main > *, footer");
    const revealItems: HTMLElement[] = [];

    targets.forEach((target) => {
      target.classList.add("section-reveal");

      const containers = [target, ...target.querySelectorAll<HTMLElement>("*")];
      containers.forEach((container) => {
        let ancestor = container.parentElement;
        while (ancestor && ancestor !== target) {
          if (ancestor.classList.contains("section-reveal-item")) return;
          ancestor = ancestor.parentElement;
        }

        const display = window.getComputedStyle(container).display;
        if (display !== "grid" && display !== "flex") return;

        const children = Array.from(container.children).filter(
          (child): child is HTMLElement =>
            child instanceof HTMLElement &&
            window.getComputedStyle(child).display !== "none" &&
            child.getBoundingClientRect().width > 0,
        );
        if (children.length < 2) return;

        const bounds = container.getBoundingClientRect();
        const center = bounds.left + bounds.width / 2;
        children.forEach((child, index) => {
          const childCenter = child.getBoundingClientRect().left + child.getBoundingClientRect().width / 2;
          const offset = childCenter - center;
          const side =
            Math.abs(offset) > bounds.width * 0.08
              ? offset < 0
                ? "left"
                : "right"
              : index % 2 === 0
                ? "left"
                : "right";

          child.classList.add("section-reveal-item", `section-reveal-from-${side}`);
          revealItems.push(child);
        });
      });
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("is-visible", entry.isIntersecting);
        });
      },
      {
        rootMargin: "0px 0px -18% 0px",
        threshold: 0.05,
      },
    );

    targets.forEach((target) => {
      observer.observe(target);
    });

    return () => {
      observer.disconnect();
      targets.forEach((target) => target.classList.remove("section-reveal", "is-visible"));
      revealItems.forEach((item) =>
        item.classList.remove("section-reveal-item", "section-reveal-from-left", "section-reveal-from-right"),
      );
    };
  }, []);

  return null;
}
