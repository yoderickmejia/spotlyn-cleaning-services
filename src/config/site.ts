/**
 * Single source of truth for all Spotlyn business + contact data.
 *
 * Every value is fed by a NEXT_PUBLIC_* environment variable so the business
 * can change its phone, email, hours, or service areas without touching code.
 * When a variable is missing we fall back to a clearly-marked `TODO:` value so
 * placeholders are obvious in the UI and easy to grep before launch.
 *
 * NEVER hard-code contact data inside components — import from here.
 */

const TODO = (label: string) => `TODO: ${label}`;

function env(key: string, fallback: string): string {
  const value = process.env[key];
  return value && value.trim().length > 0 ? value.trim() : fallback;
}

/** Turn a human phone string into a tel: href (digits + leading +). */
function telHref(phone: string): string {
  const digits = phone.replace(/[^\d+]/g, "");
  return digits.length > 0 ? `tel:${digits}` : "#";
}

const phone = env("NEXT_PUBLIC_PHONE", TODO("set NEXT_PUBLIC_PHONE"));
const email = env("NEXT_PUBLIC_CONTACT_EMAIL", TODO("set NEXT_PUBLIC_CONTACT_EMAIL"));
const city = env("NEXT_PUBLIC_CITY", TODO("set NEXT_PUBLIC_CITY"));
const state = env("NEXT_PUBLIC_STATE", "FL");
const businessHours = env("NEXT_PUBLIC_BUSINESS_HOURS", TODO("set NEXT_PUBLIC_BUSINESS_HOURS"));

// Default service areas, used when NEXT_PUBLIC_SERVICE_AREAS is unset. Kept in
// sync with the build-arg defaults in the CI workflow and docker-compose so the
// city dropdown is never empty — NEXT_PUBLIC_* values are inlined at build time,
// and a missing one would otherwise silently blank out the list.
const DEFAULT_SERVICE_AREAS = [
  "Kissimmee",
  "St. Cloud",
  "Celebration",
  "Harmony",
  "Poinciana",
  "ChampionsGate",
  "Reunion",
  "Four Corners",
  "Davenport",
  "Haines City",
  "Orlando",
  "Lake Buena Vista",
  "Hunters Creek",
  "Lake Nona",
  "Dr. Phillips",
];

const serviceAreasRaw = env("NEXT_PUBLIC_SERVICE_AREAS", "");
const serviceAreas =
  serviceAreasRaw.length > 0
    ? serviceAreasRaw
        .split(",")
        .map((area) => area.trim())
        .filter(Boolean)
    : DEFAULT_SERVICE_AREAS;

const siteUrl = env("NEXT_PUBLIC_SITE_URL", "https://spotlyncleaning.com");
const mapQuery = env("NEXT_PUBLIC_MAP_QUERY", "");

/** Human region label for SEO titles, e.g. "Kissimmee & Orlando, FL". */
const serviceRegion = env(
  "NEXT_PUBLIC_SERVICE_REGION",
  city.startsWith("TODO") ? state : `${city} & Orlando, ${state}`,
);

export const site = {
  name: "Spotlyn Cleaning Services LLC",
  shortName: "Spotlyn",
  legalName: "Spotlyn Cleaning Services LLC",
  tagline: "From spot to spotless.",
  description:
    "Licensed Florida residential cleaning. Standard, deep, recurring, move-in/move-out, post-construction, and Airbnb turnovers. Get a free, no-obligation quote.",
  url: siteUrl,

  // Contact — all env-driven, TODO placeholders when unset.
  phone,
  phoneHref: telHref(phone),
  email,
  emailHref: email.startsWith("TODO") ? "#" : `mailto:${email}`,
  city,
  state,
  location: city.startsWith("TODO") ? `${state}` : `${city}, ${state}`,
  serviceRegion,
  businessHours,
  serviceAreas,

  // Map (Google Maps embed; empty string = no map shown).
  mapQuery,
  mapEmbedUrl: mapQuery ? `https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&z=13&output=embed` : "",
  mapLinkUrl: mapQuery ? `https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}` : "",

  // Social links — optional; omit from UI when left as TODO.
  social: {
    facebook: env("NEXT_PUBLIC_FACEBOOK_URL", TODO("set NEXT_PUBLIC_FACEBOOK_URL")),
    instagram: env("NEXT_PUBLIC_INSTAGRAM_URL", TODO("set NEXT_PUBLIC_INSTAGRAM_URL")),
  },

  // Verifiable trust claims approved for use (see PRODUCT.md / owner approval).
  trust: [
    { label: "Licensed Florida LLC", detail: "Registered & insured in the state of Florida." },
    { label: "Free quotes", detail: "No-obligation estimates, always." },
    { label: "Flexible scheduling", detail: "Weekly, bi-weekly, monthly, or one-time." },
    { label: "Satisfaction guarantee", detail: "Not happy with a spot? We make it right." },
  ],
} as const;

export type SiteConfig = typeof site;

/** Helper: is a config value an unfilled placeholder? */
export const isTodo = (value: string): boolean => value.startsWith("TODO:");
