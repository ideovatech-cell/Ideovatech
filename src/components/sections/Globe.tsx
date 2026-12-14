"use client";

import createGlobe from "cobe";
import { useEffect, useRef, useState } from "react";

export default function Globe({ className }: { className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [inView, setInView] = useState(false);

  // only render the globe while it's on screen
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: "200px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || !canvasRef.current || !wrapRef.current) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = wrapRef.current.offsetWidth;
    let phi = 1.9;

    const globe = createGlobe(canvasRef.current, {
      devicePixelRatio: 2,
      width: width * 2,
      height: width * 2,
      phi,
      theta: 0.25,
      dark: 1,
      diffuse: 1.2,
      mapSamples: 16000,
      mapBrightness: 3.2,
    baseColor: [0.14, 0.76, 0.93], // blue land dots
        markerColor: [0.55, 0.9, 1.0],
        glowColor: [0.02, 0.12, 0.18],
      markers: [
        { location: [24.86, 67.01], size: 0.08 }, // Karachi
        { location: [24.71, 46.68], size: 0.07 }, // Riyadh
        { location: [37.77, -122.42], size: 0.07 }, // California
      ],
      onRender: (state) => {
        if (!reduced) phi += 0.0035;
        state.phi = phi;
        state.width = width * 2;
        state.height = width * 2;
      },
    });

    const onResize = () => {
      width = wrapRef.current?.offsetWidth ?? width;
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      globe.destroy();
    };
  }, [inView]);

  return (
    <div ref={wrapRef} className={className} aria-hidden="true">
      <canvas ref={canvasRef} style={{ width: "100%", height: "100%", aspectRatio: "1" }} />
    </div>
  );
}