/** The six cleaning services Spotlyn offers. Order is intentional. */

import type { LucideIcon } from "lucide-react";
import { Sparkles, SprayCan, Repeat, Truck, HardHat, KeyRound } from "lucide-react";

export type Service = {
  /** URL-safe id: the quote-form <select> value and the /services anchor. */
  slug: string;
  name: string;
  /** Three-word hook shown under the name on cards. */
  short: string;
  /** One-line promise. */
  tagline: string;
  /** Full paragraph for the /services detail sections. */
  description: string;
  /** What's included — shown on cards and the detail page. */
  includes: string[];
  /** Who this service is best suited for. */
  bestFor: string;
  icon: LucideIcon;
  /** Image under /public/images/houses. */
  image: string;
  imageAlt: string;
  /** Pulled to the top as the hero card on the home Services section. */
  featured?: boolean;
};

export const services: Service[] = [
  {
    slug: "standard-cleaning",
    name: "Standard Clean",
    short: "Your regular refresh",
    tagline: "A cleaner home, more peace of mind.",
    description:
      "Our most popular service keeps every room tidy, dusted, and bright. We cover the everyday living spaces — floors, surfaces, kitchen, and bathrooms — so you come home to a space that simply feels good to be in.",
    includes: [
      "Dust and wipe all reachable surfaces",
      "Vacuum and mop all floors",
      "Kitchen counters, sink, and appliance exteriors",
      "Bathrooms: toilets, sinks, mirrors, showers, tubs",
      "Empty trash and tidy common areas",
      "Fresh, streak-free finish throughout",
    ],
    bestFor: "Maintained homes that need a dependable regular clean.",
    icon: Sparkles,
    image: "/images/houses/living-open.jpg",
    imageAlt: "A bright, open-plan living room and kitchen after a standard clean",
    featured: true,
  },
  {
    slug: "deep-cleaning",
    name: "Deep Clean",
    short: "The extra-care reset",
    tagline: "The extra care your home deserves.",
    description:
      "A top-to-bottom reset that reaches the places everyday cleaning misses. Ideal as a first visit or a seasonal refresh — we detail baseboards, fixtures, grout, and build-up so your whole home feels brand new.",
    includes: [
      "Everything in a Standard Clean",
      "Grout, tile, and backsplash scrubbed",
      "Baseboards, trim, and window sills detailed",
      "Light fixtures, vents, and switch plates wiped",
      "Inside and behind reachable appliances",
      "Detail scrub of high-use areas",
    ],
    bestFor: "First-time cleans, seasonal resets, or homes that need a little extra love.",
    icon: SprayCan,
    image: "/images/houses/bathroom-marble.jpg",
    imageAlt: "A spotless marble bathroom after a deep clean",
    featured: true,
  },
  {
    slug: "recurring-cleaning",
    name: "Recurring Cleaning",
    short: "Clean that stays clean",
    tagline: "Set it, and never think about it again.",
    description:
      "Weekly, bi-weekly, or monthly visits on a schedule that fits your life. The same careful standard every time, with priority booking and a trusted team that gets to know your home.",
    includes: [
      "Weekly, bi-weekly, or monthly plans",
      "The same trusted team every visit",
      "Consistent, detail-checked results",
      "Priority scheduling and easy rescheduling",
      "Simple, transparent recurring pricing",
    ],
    bestFor: "Busy households that want to stop thinking about cleaning for good.",
    icon: Repeat,
    image: "/images/houses/living-tidy.jpg",
    imageAlt: "A tidy living room kept spotless with recurring cleaning",
    featured: true,
  },
  {
    slug: "move-in-move-out",
    name: "Move-In / Move-Out",
    short: "Fresh starts, spotless spaces",
    tagline: "Fresh starts, spotless spaces.",
    description:
      "Moving is stressful enough. We make sure the place you're leaving is handover-ready and the place you're arriving to is truly move-in clean — inside cabinets, appliances, and all.",
    includes: [
      "Full deep clean of an empty home",
      "Inside cabinets, drawers, and closets",
      "Inside oven, fridge, and microwave",
      "Detailed bathrooms and kitchen",
      "Baseboards, doors, and interior windows",
      "Deposit-ready, walkthrough-ready finish",
    ],
    bestFor: "Renters, buyers, sellers, realtors, and property managers.",
    icon: Truck,
    image: "/images/houses/empty-room.jpg",
    imageAlt: "An empty room cleaned and ready for move-in",
  },
  {
    slug: "post-construction",
    name: "Post-Construction",
    short: "From dust to done",
    tagline: "The final step before you settle in.",
    description:
      "After a renovation or new build, fine dust settles everywhere. We remove construction debris and that stubborn film from every surface so your new space is safe, polished, and ready to enjoy.",
    includes: [
      "Fine construction dust removed from all surfaces",
      "Debris and material residue cleared",
      "Windows, tracks, and sills detailed",
      "Fixtures, vents, and hardware polished",
      "Floors vacuumed, washed, and finished",
      "Final detail pass for a show-ready result",
    ],
    bestFor: "Homeowners, contractors, and builders after a project wraps.",
    icon: HardHat,
    image: "/images/houses/bathroom-glass.jpg",
    imageAlt: "A freshly renovated, spotless modern bathroom polished after post-construction cleaning",
  },
  {
    slug: "airbnb-short-term",
    name: "Airbnb / Vacation Rental",
    short: "Five-star turnovers",
    tagline: "Guest-ready, every single time.",
    description:
      "Reliable turnovers that protect your ratings. We reset your rental to hotel-clean between stays, restock the essentials, and flag anything that needs your attention — on a schedule that keeps pace with your bookings.",
    includes: [
      "Full turnover clean between guests",
      "Fresh linens and beds made (linens provided by host)",
      "Restock of supplies and amenities",
      "Staged, photo-ready presentation",
      "Damage and low-inventory reporting",
      "Flexible, booking-synced scheduling",
    ],
    bestFor: "Airbnb, VRBO, and short-term rental hosts.",
    icon: KeyRound,
    image: "/images/houses/living-formal.jpg",
    imageAlt: "A welcoming living room staged for a vacation rental turnover",
  },
];

/** Add-on focus areas offered alongside any clean. */
export const specialties = [
  { name: "Kitchen Cleaning", note: "Clean surfaces, healthy spaces." },
  { name: "Bathroom Cleaning", note: "Fresh, clean & sanitized." },
  { name: "Interior Windows", note: "Crystal-clear results." },
  { name: "Pet-Friendly Cleaning", note: "Safe for your family and your pets." },
] as const;

/** Every service slug, as a tuple — the single source of truth for valid ids. */
export const serviceSlugs = services.map((s) => s.slug) as [string, ...string[]];

/** Options for the quote form select, derived from the service list. */
export const serviceOptions = services.map((s) => ({ value: s.slug, label: s.name }));

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
