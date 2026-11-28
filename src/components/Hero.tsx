"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ButtonLink } from "./Button";
import { ArrowRightIcon, PhoneIcon, ShieldIcon, SparkIcon, CheckIcon, ClockIcon } from "./icons";
import { site, isTodo } from "@/config/site";

const trustIcons = [ShieldIcon, CheckIcon, ClockIcon, SparkIcon];

export function Hero() {
  const reduce = useReducedMotion();
  const frameRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  // `pos` = how much of the messy "before" layer shows, from the left (0–100%).
  // Starts high (mostly messy) so the on-load wipe sweeps dirty → clean.
  const [pos, setPos] = useState(88);

  // One-time demonstration wipe on load (skipped under reduced motion).
  useEffect(() => {
    if (reduce) {
      setPos(44);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const from = 88;
    const to = 46;
    const dur = 1600;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      setPos(from + (to - from) * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    const id = window.setTimeout(() => (raf = requestAnimationFrame(tick)), 450);
    return () => {
      window.clearTimeout(id);
      cancelAnimationFrame(raf);
    };
  }, [reduce]);

  const setFromClientX = useCallback((clientX: number) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(4, Math.min(96, pct)));
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    dragging.current = true;
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    setFromClientX(e.clientX);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (dragging.current) setFromClientX(e.clientX);
  };
  const onPointerUp = () => {
    dragging.current = false;
  };
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") setPos((p) => Math.max(4, p - 4));
    if (e.key === "ArrowRight") setPos((p) => Math.min(96, p + 4));
    if (e.key === "Home") setPos(4);
    if (e.key === "End") setPos(96);
  };

  return (
    <section id="top" className="relative overflow-hidden bg-teal-900 text-paper">
      {/* soft radial lift behind content */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(60% 55% at 72% 18%, rgba(34,184,167,0.25), transparent 60%), radial-gradient(50% 50% at 10% 90%, rgba(10,56,67,0.6), transparent 60%)",
        }}
      />
      <div className="shell relative grid items-center gap-10 pb-16 pt-12 md:grid-cols-[1.05fr_1fr] md:gap-12 md:pb-24 md:pt-16 lg:gap-16">
        {/* Copy */}
        <div className="max-w-xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-spot-300">
            From spot to spotless.
          </p>
          <h1 className="font-display text-[clamp(2.4rem,6vw,4.1rem)] font-extrabold leading-[1.03] tracking-tight">
            <span className="relative whitespace-nowrap text-spot-400">
              Spotless
              <svg
                aria-hidden
                viewBox="0 0 220 14"
                className="absolute -bottom-2 left-0 h-3 w-full text-spot-500"
                preserveAspectRatio="none"
              >
                <path d="M2 9C40 3 120 2 218 7" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
              </svg>
            </span>{" "}
            house cleaning in {isTodo(site.city) ? "Florida" : `${site.city} & Orlando`}
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-spot-100/90">
            Licensed Florida home cleaning that leaves every room genuinely spotless. Tell us about
            your place and get a free, no-obligation quote in minutes.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink href="#quote" size="lg">
              Get a free quote
              <ArrowRightIcon width={20} height={20} />
            </ButtonLink>
            {!isTodo(site.phone) ? (
              <ButtonLink href={site.phoneHref} variant="secondary" size="lg">
                <PhoneIcon width={18} height={18} />
                Call us
              </ButtonLink>
            ) : (
              <ButtonLink href="#services" variant="secondary" size="lg">
                See services
              </ButtonLink>
            )}
          </div>

          {/* Trust pins */}
          <ul className="mt-9 flex flex-wrap gap-2.5">
            {site.trust.map((t, i) => {
              const Icon = trustIcons[i % trustIcons.length];
              return (
                <li
                  key={t.label}
                  className="pin inline-flex items-center gap-2 rounded-full bg-teal-800/70 px-3.5 py-2 text-sm font-semibold text-spot-100 ring-1 ring-inset ring-spot-300/20"
                >
                  <Icon width={16} height={16} className="text-spot-400" />
                  {t.label}
                </li>
              );
            })}
          </ul>
        </div>

        {/* The wipe reveal */}
        <div className="relative">
          <div
            ref={frameRef}
            className="group relative aspect-[4/5] w-full select-none overflow-hidden rounded-[2.25rem] ring-2 ring-spot-300/40 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.8)] sm:aspect-[4/5] md:aspect-[5/6]"
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerLeave={onPointerUp}
          >
            {/* AFTER — the clean photo (the LCP image) */}
            <Image
              src="/images/houses/hero-after.jpg"
              alt="A bright, spotless, organized Florida living room after a Spotlyn clean"
              fill
              priority
              sizes="(max-width: 768px) 90vw, 42vw"
              className="object-cover"
            />

            {/* BEFORE — the same room, messy and cluttered (real photo) */}
            <div
              className="absolute inset-0 will-change-[clip-path]"
              style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
              aria-hidden
            >
              <Image
                src="/images/houses/hero-before.jpg"
                alt=""
                fill
                sizes="(max-width: 768px) 90vw, 42vw"
                className="object-cover"
                style={{ filter: "brightness(0.95) saturate(0.95)" }}
              />
              <span className="absolute left-3 top-3 rounded-full bg-black/55 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-white/90 backdrop-blur-sm">
                Before
              </span>
            </div>

            <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-spot-500/95 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-teal-950">
              After
            </span>

            {/* Handle + wipe edge */}
            <div
              role="slider"
              tabIndex={0}
              aria-label="Drag to reveal the spotless result"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(100 - pos)}
              aria-valuetext={`${Math.round(100 - pos)}% revealed`}
              onPointerDown={onPointerDown}
              onKeyDown={onKeyDown}
              className="absolute inset-y-0 z-10 flex w-10 -translate-x-1/2 cursor-ew-resize touch-none items-center justify-center"
              style={{ left: `${pos}%` }}
            >
              <span className="wipe-edge absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2" />
              <span className="pin flex h-11 w-11 items-center justify-center rounded-full bg-paper text-teal-800 ring-2 ring-spot-400">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="m10 7-4 5 4 5M14 7l4 5-4 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </div>
          </div>

          <p className="mt-3 text-center text-sm font-medium text-spot-200">Drag to see the difference.</p>
        </div>
      </div>
    </section>
  );
}

