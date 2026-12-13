
"use client";

import "@google/model-viewer";

const ModelViewer = "model-viewer" as any;

export default function HeroObject() {
  return (
    <div className="pointer-events-none absolute right-[1%] top-[1%] z-[2] hidden h-[min(72vh,650px)] w-[min(48vw,650px)] lg:block">
      <ModelViewer
        src="/models/ideovatect_icon.glb"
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
