"use client";

import { useEffect, useState } from "react";
import { useAnimate, useReducedMotion } from "framer-motion";
import Lottie from "lottie-react";
import sprayData from "@/data/sprayLottie.json";

const SESSION_KEY = "spotlyn-intro-seen";

function seenThisSession(): boolean {
  try {
    return sessionStorage.getItem(SESSION_KEY) === "1";
  } catch {
    return false;
  }
}
function markSeen() {
  try {
    sessionStorage.setItem(SESSION_KEY, "1");
  } catch {
    /* no-op */
  }
}

/**
 * Intro: the landing itself starts out of focus (a frosted blur over the real
 * page). A spray plays and a cloth sweeps across, wiping the blur away to bring
 * the page into focus — then the intro lifts. Once per session, skippable,
 * reduced-motion aware. No separate imagery: it only defocuses the page.
 */
export function Intro() {
  const [scope, animate] = useAnimate();
  const reduce = useReducedMotion();
  const [done, setDone] = useState(false);
  const [skipped, setSkipped] = useState(false);

  const finish = () => {
    markSeen();
    setDone(true);
    try {
      document.body.style.overflow = "";
      if (window.innerWidth < 768) {
        document.getElementById("quote")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
      }
    } catch {
      /* no-op */
    }
  };

  useEffect(() => {
    if (seenThisSession()) {
      setDone(true);
      return;
    }
    try {
      document.body.style.overflow = "hidden";
    } catch {
      /* no-op */
    }

    let cancelled = false;
    const pause = (ms: number) => new Promise((r) => setTimeout(r, ms));

    const run = async () => {
      if (reduce) {
        await animate(scope.current, { opacity: [1, 0] }, { duration: 0.5, ease: "easeOut" });
        if (!cancelled) finish();
        return;
      }
      try {
        // 1 — spray tool fades in and sprays
        animate("#intro-spray", { opacity: [0, 1], scale: [0.85, 1] }, { duration: 0.45, ease: "easeOut" });
        await pause(420);
        if (cancelled) return;
        animate(
          ".intro-mist",
          { opacity: [0, 0.9, 0], x: [-20, 90], y: [0, -10], scale: [0.5, 1.3] },
          { duration: 1.0, ease: "easeOut" },
        );
        await pause(650);
        if (cancelled) return;

        // 2 — spray lifts; the cloth sweeps across and wipes the blur away,
        //     bringing the real page into focus (clip-path follows the cloth)
        animate("#intro-spray", { opacity: [1, 0], y: [0, -20] }, { duration: 0.4, ease: "easeIn" });
        animate("#intro-sweep", { x: ["-120%", "120%"], opacity: [0, 0.9, 0] }, { duration: 1.3, ease: "easeInOut" });
        animate(
          "#intro-cloth",
          { left: ["-26%", "118%"], rotate: [-9, 7] },
          { duration: 1.35, ease: [0.65, 0, 0.35, 1] },
        );
        await animate(
          "#intro-frost",
          { clipPath: ["inset(0 0 0 0%)", "inset(0 0 0 100%)"] },
          { duration: 1.35, ease: [0.65, 0, 0.35, 1] },
        );
        if (!cancelled) finish();
      } catch {
        if (!cancelled) finish();
      }
    };

    run();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce]);

  const handleSkip = async () => {
    setSkipped(true);
    try {
      await animate("#intro-frost", { opacity: [1, 0] }, { duration: 0.3, ease: "easeOut" });
      await animate(scope.current, { opacity: [1, 0] }, { duration: 0.2, ease: "easeOut" });
    } catch {
      /* no-op */
    }
    finish();
  };

  if (done) return null;

  return (
    <div ref={scope} role="presentation" aria-hidden className="fixed inset-0 z-[100] overflow-hidden">
      {/* Frosted blur over the real page — wiped away left→right to focus it */}
      <div
        id="intro-frost"
        className="absolute inset-0 will-change-[clip-path]"
        style={{
          backdropFilter: "blur(16px) saturate(0.9) brightness(0.96)",
          WebkitBackdropFilter: "blur(16px) saturate(0.9) brightness(0.96)",
          backgroundColor: "rgba(246,251,250,0.08)",
        }}
      />

      {/* The spray tool (LottieFiles animation, recolored to the brand teal) */}
      <div
        id="intro-spray"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[42vmin] w-[42vmin] max-h-[340px] max-w-[340px] -translate-x-1/2 -translate-y-1/2 opacity-0"
        style={{ filter: "brightness(0) invert(1) drop-shadow(0 8px 24px rgba(0,0,0,0.45))" }}
      >
        <Lottie animationData={sprayData} loop autoplay={!reduce} className="h-full w-full" />
      </div>

      {/* Spray mist */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        {Array.from({ length: 14 }).map((_, i) => (
          <span
            key={i}
            className="intro-mist absolute block rounded-full bg-spot-300/80 blur-[1px]"
            style={{
              width: 4 + (i % 4) * 3,
              height: 4 + (i % 4) * 3,
              left: `${44 + (i % 5) * 3}%`,
              top: `${42 + ((i * 6) % 20)}%`,
              opacity: 0,
            }}
          />
        ))}
      </div>

      {/* The cloth sweeping across */}
      <div
        id="intro-cloth"
        className="pointer-events-none absolute top-1/2 h-[30vmin] w-[34vmin] max-h-[260px] max-w-[300px] -translate-y-1/2"
        style={{ left: "-26%" }}
      >
        <span className="wipe-edge absolute inset-y-0 right-[-6px] w-3" />
        <div
          className="relative h-full w-full rounded-[2rem]"
          style={{
            background: "linear-gradient(135deg, #ffffff, #e3f6f3 55%, #94ddd5)",
            boxShadow: "0 30px 60px -18px rgba(0,0,0,0.45), inset 0 2px 0 rgba(255,255,255,0.8)",
          }}
        >
          <div
            className="absolute inset-4 rounded-[1.4rem] opacity-50"
            style={{ background: "repeating-linear-gradient(45deg, rgba(15,76,92,0.12) 0 7px, transparent 7px 14px)" }}
          />
          <div
            className="absolute inset-x-5 top-5 h-2 rounded-full opacity-60"
            style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.9), transparent)" }}
          />
        </div>
      </div>

      {/* Light sweep */}
      <div
        id="intro-sweep"
        className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 opacity-0"
        style={{ background: "linear-gradient(100deg, transparent, rgba(255,255,255,0.5), transparent)" }}
      />

      {!skipped && (
        <button
          type="button"
          onClick={handleSkip}
          className="absolute right-5 top-5 z-10 rounded-full bg-teal-900/70 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/30 backdrop-blur-sm transition-colors hover:bg-teal-900/90"
        >
          Skip intro
        </button>
      )}
    </div>
  );
}
