"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { PinIcon } from "./icons";
import { isTodo } from "@/config/site";

/**
 * Service-area pills. They stagger-pop into view on scroll (works on mobile and
 * desktop alike), grow + turn turquoise on hover (desktop), and give a little
 * squeeze on tap (mobile). Static under prefers-reduced-motion.
 *
 * `areas` is passed in from the server component so the env-driven value is
 * serialized into the payload — keeping server and client renders identical
 * (no hydration mismatch).
 */
export function LocationPills({ areas }: { areas: readonly string[] }) {
  const reduce = useReducedMotion();

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
  };

  const item: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 12, scale: reduce ? 1 : 0.9 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: "spring", stiffness: 420, damping: 24 },
    },
  };

  return (
    <motion.ul
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      className="mt-8 flex flex-wrap gap-2.5"
    >
      {areas.map((area) => (
        <motion.li
          key={area}
          variants={item}
          whileHover={reduce ? undefined : { scale: 1.1, y: -2 }}
          whileTap={reduce ? undefined : { scale: 1.04 }}
          className="group inline-flex cursor-default items-center gap-1.5 rounded-full bg-teal-800/70 px-3.5 py-2 text-sm font-semibold text-spot-100 ring-1 ring-inset ring-spot-300/20 transition-colors duration-300 hover:bg-spot-500 hover:text-teal-950 hover:ring-spot-400"
        >
          <PinIcon
            width={15}
            height={15}
            className="text-spot-400 transition-colors duration-300 group-hover:text-teal-900"
          />
          {isTodo(area) ? "Your area" : area}
        </motion.li>
      ))}
      <li className="inline-flex items-center rounded-full px-3.5 py-2 text-sm font-medium text-spot-200/80">
        &amp; nearby areas
      </li>
    </motion.ul>
  );
}
