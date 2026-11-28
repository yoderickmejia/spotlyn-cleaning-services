import type { SVGProps } from "react";

/**
 * Authored icon set — one consistent 1.6px stroke, round caps/joins.
 * No emoji, no unicode glyphs standing in for icons.
 */
type IconProps = SVGProps<SVGSVGElement>;

const base = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: false,
};

export const PhoneIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M4 5c0-.6.4-1 1-1h2.3c.5 0 .9.3 1 .8l.8 3c.1.4-.1.9-.4 1.1L7.8 10c.9 1.9 2.4 3.4 4.3 4.3l1.1-1.9c.2-.4.7-.6 1.1-.4l3 .8c.5.1.8.5.8 1V16c0 .6-.4 1-1 1A13 13 0 0 1 4 5Z" />
  </svg>
);

export const MailIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3.5 7 7.3 5.2c.7.5 1.7.5 2.4 0L20.5 7" />
  </svg>
);

export const ClockIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="8.2" />
    <path d="M12 7.6V12l3 1.8" />
  </svg>
);

export const PinIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M12 21s6-5 6-10a6 6 0 1 0-12 0c0 5 6 10 6 10Z" />
    <circle cx="12" cy="11" r="2.2" />
  </svg>
);

export const CheckIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="m5 12.5 4 4 10-10" />
  </svg>
);

export const ArrowRightIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M4 12h15" />
    <path d="m13 6 6 6-6 6" />
  </svg>
);

export const MenuIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export const CloseIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

/** The "spot" — a four-point sparkle, the logo's shine motif. */
export const SparkIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M12 3c.3 3.9 1.8 5.4 5.7 5.7-3.9.3-5.4 1.8-5.7 5.7-.3-3.9-1.8-5.4-5.7-5.7C10.2 8.4 11.7 6.9 12 3Z" />
  </svg>
);

export const ShieldIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M12 3.5 5.5 6v5.3c0 4 2.7 7 6.5 8.2 3.8-1.2 6.5-4.2 6.5-8.2V6L12 3.5Z" />
    <path d="m9.2 11.8 2 2 3.6-3.8" />
  </svg>
);

export const ChevronDownIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const FacebookIcon = (p: IconProps) => (
  <svg {...base} {...p} fill="currentColor" stroke="none">
    <path d="M14 8.5V7c0-.8.2-1 1-1h1.5V3H14c-2.2 0-3.5 1.3-3.5 3.6V8.5H8.5v3h2V21h3.5v-9.5H17l.5-3H14Z" />
  </svg>
);

export const InstagramIcon = (p: IconProps) => (
  <svg {...base} {...p}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
    <circle cx="12" cy="12" r="3.7" />
    <circle cx="16.8" cy="7.2" r="1" fill="currentColor" stroke="none" />
  </svg>
);

/** Per-service marks — small, distinct glyphs (one stroke language). */
export const ServiceMark = {
  standard: (p: IconProps) => (
    <svg {...base} {...p}>
      <path d="M4 20h16" />
      <path d="M7 20V9l5-4 5 4v11" />
      <path d="M10.5 20v-4h3v4" />
    </svg>
  ),
  deep: (p: IconProps) => (
    <svg {...base} {...p}>
      <path d="M12 3s5 5.5 5 9a5 5 0 0 1-10 0c0-3.5 5-9 5-9Z" />
      <path d="M9.5 13.5c.4 1.4 1.4 2.3 2.8 2.6" />
    </svg>
  ),
  recurring: (p: IconProps) => (
    <svg {...base} {...p}>
      <path d="M4.5 12a7.5 7.5 0 0 1 12.8-5.3L20 9" />
      <path d="M20 4.5V9h-4.5" />
      <path d="M19.5 12a7.5 7.5 0 0 1-12.8 5.3L4 15" />
      <path d="M4 19.5V15h4.5" />
    </svg>
  ),
  move: (p: IconProps) => (
    <svg {...base} {...p}>
      <rect x="4" y="8" width="16" height="11" rx="1.5" />
      <path d="M4 11h16" />
      <path d="M9 8V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V8" />
      <path d="M12 13v3" />
    </svg>
  ),
  "post-construction": (p: IconProps) => (
    <svg {...base} {...p}>
      <path d="m14.5 4 5.5 5.5-3 3L11.5 7l3-3Z" />
      <path d="m11.5 7-7 7V19h5l7-7" />
    </svg>
  ),
  airbnb: (p: IconProps) => (
    <svg {...base} {...p}>
      <path d="M4 20h16" />
      <path d="M6 20v-8l6-4.5L18 12v8" />
      <path d="M9.5 20v-4.5h5V20" />
      <path d="M12 3.2v1.4" />
    </svg>
  ),
} as const;
