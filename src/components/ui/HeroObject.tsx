
"use client";

import { useEffect } from "react";

const ModelViewer = "model-viewer" as any;

export default function HeroObject() {
  useEffect(() => {
    void import("@google/model-viewer");
  }, []);

  return (
    <div className="pointer-events-none absolute right-[1%] top-[calc(126px+1%)] z-[200] hidden h-[min(72vh,650px)] w-[min(48vw,650px)] lg:block">
      <ModelViewer
        src="/models/ivt.glb"
        alt="IdeovaTech 3D blue ribbon emblem"
        autoplay
        disable-zoom
        reveal="auto"
        interaction-prompt="none"
        camera-orbit="0deg 80deg auto"
        exposure="1.1"
        shadow-intensity="0"
        style={{
          width: "100%",
          height: "100%",
          background: "transparent",
        }}
      />
    </div>
  );
}
