"use client";

import { useState } from "react";

import Mockup from "@/components/ui/Mockup";
import { projects, workFilters } from "@/data/work";

import styles from "./Work.module.css";

type Filter = (typeof workFilters)[number]["id"];

export default function WorkGallery() {
  const [active, setActive] = useState<Filter>("all");
  const visible = active === "all" ? projects : projects.filter((p) => p.category === active);

  return (
    <>
      <div className={styles.tabs} role="group" aria-label="Filter projects">
        {workFilters.map((filter) => (
          <button
            key={filter.id}
            type="button"
            className={styles.tab}
            aria-pressed={active === filter.id}
            onClick={() => setActive(filter.id)}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div className="grid-auto">
        {visible.map((project) => (
          <a key={project.name} className={styles.card} href="#contact">
            <Mockup variant={project.mockup} />
            <div className={styles.caption}>
              <h3 className="disp">{project.name}</h3>
              <span className="label">{project.meta}</span>
            </div>
          </a>
        ))}
      </div>
    </>
  );
}
