"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

/**
 * On-scroll reveal. Content is laid out from the start (no layout shift, no LCP
 * impact); only transform/opacity/clip animate. Under prefers-reduced-motion it
 * renders statically.
 *
 * - "up"   — the default soft rise (used for cards and list items).
 * - "wipe" — the signature squeegee wipe (clip-path), used on section headings
 *            so the "wipe" motion recurs through the page, not one single stamp.
 */
export function Reveal({
  children,
  as = "div",
  variant = "up",
  delay = 0,
  y = 24,
  className,
}: {
  children: ReactNode;
  as?: "div" | "li" | "section" | "article" | "h1" | "h2";
  variant?: "up" | "wipe";
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as] as typeof motion.div;

  const upVariants: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : y },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay } },
  };

  const wipeVariants: Variants = {
    hidden: {
      opacity: reduce ? 1 : 0,
      clipPath: reduce ? "inset(0 0 0 0)" : "inset(0 100% 0 0)",
      x: reduce ? 0 : -8,
    },
    show: {
      opacity: 1,
      clipPath: "inset(0 0% 0 0)",
      x: 0,
      transition: { duration: 0.7, ease: [0.65, 0, 0.35, 1], delay },
    },
  };

  return (
    <MotionTag
      className={className}
      variants={variant === "wipe" ? wipeVariants : upVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
    >
      {children}
    </MotionTag>
  );
}
