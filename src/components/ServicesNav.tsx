"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { services } from "@/data/services";

/**
 * Quick-nav for the /services page. Tracks which service section is in view
 * (scroll-spy) and highlights it — the active or hovered chip turns turquoise
 * and scales up, so there's always exactly one "live" chip.
 */
export function ServicesNav() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(services[0].slug);
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const sections = services
      .map((s) => document.getElementById(s.slug))
      .filter((el): el is HTMLElement => Boolean(el));
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const inView = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (inView[0]) setActive(inView[0].target.id);
      },
      // A section counts as "active" once it crosses the middle band of the viewport.
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const highlighted = hovered ?? active;

  return (
    <nav
      aria-label="Services"
      className="flex flex-wrap gap-2 rounded-2xl bg-mint-50 p-4 ring-1 ring-mist-200"
    >
      {services.map((s) => {
        const on = s.slug === highlighted;
        return (
          <motion.div
            key={s.slug}
            animate={{ scale: reduce ? 1 : on ? 1.18 : 1, y: reduce ? 0 : on ? -2 : 0 }}
            transition={{ type: "spring", stiffness: 420, damping: 22 }}
            className="origin-center"
          >
            <Link
              href={`#${s.slug}`}
              onMouseEnter={() => setHovered(s.slug)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered(s.slug)}
              onBlur={() => setHovered(null)}
              aria-current={s.slug === active ? "true" : undefined}
              className={`inline-flex rounded-full px-4 py-2 text-sm font-semibold ring-1 transition-[background-color,color,box-shadow] duration-300 ${
                on
                  ? "bg-spot-500 text-teal-950 ring-spot-500 shadow-[0_12px_28px_-12px_rgba(34,184,167,0.9)]"
                  : "bg-paper text-teal-800 ring-mist-200 hover:ring-spot-300"
              }`}
            >
              {s.name}
            </Link>
          </motion.div>
        );
      })}
    </nav>
  );
}
