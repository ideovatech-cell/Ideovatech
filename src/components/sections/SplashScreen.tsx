"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import { site } from "@/data/site";
import SectionRevealObserver from "@/components/ui/SectionRevealObserver";

const LOAD_MS = 2500; // Fixed 3 second display
const EXIT_MS = 600; // Exit animation duration
const SPLASH_COMPLETE_EVENT = "splash:complete";

function signalSplashComplete() {
  document.documentElement.dataset.splashComplete = "true";
  window.dispatchEvent(new Event(SPLASH_COMPLETE_EVENT));
}

function preloadPageImages() {
  const images = Array.from(document.images).filter(
    (image) => image.hasAttribute("src") || image.hasAttribute("srcset"),
  );

  return Promise.all(
    images.map(
      (image) =>
        new Promise<void>((resolve) => {
          const source = image.currentSrc || image.src;
          let settled = false;

          const finish = (loaded: boolean) => {
            if (settled) return;
            settled = true;
            image.removeEventListener("load", onLoad);
            image.removeEventListener("error", onError);

            if (!loaded) {
              console.error(`Unable to load image "${source}" before the splash exits.`);
              resolve();
              return;
            }

            void image.decode().then(resolve).catch((error: unknown) => {
              console.error(`Unable to decode image "${source}" before the splash exits.`, error);
              resolve();
            });
          };
          const onLoad = () => finish(true);
          const onError = () => finish(false);

          image.addEventListener("load", onLoad);
          image.addEventListener("error", onError);
          image.loading = "eager";

          if (image.complete) finish(image.naturalWidth > 0);
        }),
    ),
  ).then(() => undefined);
}

export default function SplashScreen() {
  const [phase, setPhase] = useState<"show" | "exit" | "done">("show");
  const [count, setCount] = useState(0);
  const [imagesReady, setImagesReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const imagesLoaded = preloadPageImages();

    if (reduced) {
      setPhase("done");
      void imagesLoaded.then(() => {
        if (cancelled) return;
        signalSplashComplete();
        setImagesReady(true);
      });

      return () => {
        cancelled = true;
      };
    }

    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    window.scrollTo(0, 0);

    const timers = new Set<number>();
    const wait = (duration: number) =>
      new Promise<void>((resolve) => {
        const timer = window.setTimeout(() => {
          timers.delete(timer);
          resolve();
        }, duration);
        timers.add(timer);
      });

    const start = performance.now();
    let raf = requestAnimationFrame(function tick(now) {
      const t = Math.min((now - start) / LOAD_MS, 1);
      // Smooth progress from 0 to 100
      setCount(Math.round(t * 100));
      if (t < 1 && !cancelled) raf = requestAnimationFrame(tick);
    });

    // Fixed 3 second timer - don't wait for images
    void wait(LOAD_MS).then(async () => {
      if (cancelled) return;
      setCount(100);
      setPhase("exit");

      await wait(EXIT_MS);
      if (cancelled) return;

      signalSplashComplete();
      setPhase("done");
      setImagesReady(true);
      root.style.overflow = prevOverflow;
    });

    // Load images in background (don't block splash)
    void imagesLoaded.then(() => {
      if (cancelled) return;
      setImagesReady(true);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      timers.forEach((timer) => window.clearTimeout(timer));
      root.style.overflow = prevOverflow;
    };
  }, []);

  const exiting = phase === "exit";

  return (
    <>
      {phase !== "done" && (
        <div
          role="status"
          aria-label="Loading"
          aria-hidden={exiting}
          className="fixed inset-0 z-[300] flex flex-col items-center justify-center overflow-hidden bg-[var(--charcoal)] text-[var(--cream)]"
          style={{
            transform: exiting ? "translateY(-100%)" : "translateY(0)",
            transition: `transform ${EXIT_MS}ms cubic-bezier(0.76, 0, 0.24, 1)`,
            pointerEvents: exiting ? "none" : "auto",
          }}
        >
          <div
            aria-hidden
            className="absolute size-[min(780px,140vw)] rounded-full bg-[radial-gradient(circle,rgba(36,193,237,0.3)_0%,rgba(36,193,237,0.1)_40%,transparent_68%)] blur-2xl [animation:pulse_4s_ease-in-out_infinite]"
          />

          <div
            className="relative flex flex-col items-center"
            style={{
              opacity: exiting ? 0 : 1,
              transform: exiting ? "translateY(-24px)" : "translateY(0)",
              transition: "opacity 500ms ease, transform 500ms ease",
            }}
          >
            <Image src="/logo.png" alt="" width={84} height={84} priority className="animate-rise object-contain" />
            <div className="disp m-0 mt-6 text-[clamp(34px,7vw,56px)] leading-none uppercase animate-rise [animation-delay:150ms]">
              {site.name}
            </div>
            <div className="label mt-3 text-[var(--gold)] animate-fade [animation-delay:400ms]">
              Pitch decks · Web · UI/UX · Video
            </div>

            <div className="mt-12 w-[min(260px,60vw)]">
              <div className="h-px w-full bg-[var(--cream)]/15">
                <div className="h-px origin-left bg-[var(--gold)]" style={{ width: `${count}%` }} />
              </div>
              <div className="mt-3 text-right text-xs font-bold tracking-[0.2em] tabular-nums text-[var(--cream)]/60">
                {String(count).padStart(3, "0")}
              </div>
            </div>
          </div>
        </div>
      )}
      {imagesReady && <SectionRevealObserver />}
    </>
  );
}