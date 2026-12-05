"use client";

import { useState } from "react";

import Mockup from "@/components/ui/Mockup";
import { projects, workFilters } from "@/data/work";

type Filter = (typeof workFilters)[number]["id"];

export default function WorkGallery() {
  const [active, setActive] = useState<Filter>("all");
  const visible = active === "all" ? projects : projects.filter((p) => p.category === active);

  return (
    <>
      <div className="mb-12 flex flex-wrap gap-[10px]" role="group" aria-label="Filter projects">
        {workFilters.map((filter) => (
          <button
            key={filter.id}
            type="button"
            className="cursor-pointer rounded-full border border-[var(--line)] bg-transparent px-[18px] py-[9px] text-[13px] leading-[1.5] font-bold text-[var(--ink)] transition-colors duration-300 hover:border-[var(--ink)] aria-pressed:border-[var(--ink)] aria-pressed:bg-[var(--ink)] aria-pressed:text-[var(--bg)]"
            aria-pressed={active === filter.id}
            onClick={() => setActive(filter.id)}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div className="grid-auto">
        {visible.map((project) => (
          <a key={project.name} className="block transition-transform duration-500 [transition-timing-function:var(--ease-out)] hover:-translate-y-[10px] hover:rotate-[-0.8deg]" href="#contact">
            <Mockup variant={project.mockup} />
            <div className="mt-5 flex items-baseline justify-between gap-4">
              <h3 className="disp text-4xl">{project.name}</h3>
              <span className="label">{project.meta}</span>
            </div>
          </a>
        ))}
      </div>
    </>
  );
}
