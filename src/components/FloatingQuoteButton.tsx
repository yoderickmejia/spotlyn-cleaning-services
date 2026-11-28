"use client";

import { useEffect, useState } from "react";
import { SparkIcon } from "./icons";

/**
 * Fixed "Free quote" button for mobile. Appears after the hero scrolls away and
 * hides once the quote form itself is on screen (no point overlapping it).
 */
export function FloatingQuoteButton() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const quote = document.getElementById("quote");
    const hero = document.getElementById("top");

    let quoteVisible = false;
    let pastHero = false;
    const update = () => setShow(pastHero && !quoteVisible);

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.target.id === "quote") quoteVisible = e.isIntersecting;
          if (e.target.id === "top") pastHero = !e.isIntersecting;
        }
        update();
      },
      { threshold: 0.15 },
    );

    if (quote) io.observe(quote);
    if (hero) io.observe(hero);
    return () => io.disconnect();
  }, []);

  return (
    <a
      href="#quote"
      aria-hidden={!show}
      tabIndex={show ? 0 : -1}
      className={`fixed inset-x-4 bottom-4 z-40 flex h-14 items-center justify-center gap-2 rounded-full bg-spot-500 font-display text-base font-bold text-teal-950 shadow-[0_18px_40px_-14px_rgba(15,76,92,0.9)] transition-all duration-300 md:hidden ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <SparkIcon width={20} height={20} />
      Get a free quote
    </a>
  );
}
