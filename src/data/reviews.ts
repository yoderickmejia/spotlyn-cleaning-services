/**
 * Real customer reviews ONLY. Never fabricate testimonials.
 *
 * This array starts empty on purpose. The Reviews section renders nothing while
 * it is empty (the Trust strip carries verifiable proof instead). Add entries
 * here only when you have a genuine, permission-granted review.
 */

export type Review = {
  /** Customer first name + last initial, e.g. "Maria G." */
  name: string;
  /** Neighborhood or city within the service area. */
  location: string;
  /** 1–5 stars. */
  rating: 1 | 2 | 3 | 4 | 5;
  /** The review text, verbatim. */
  quote: string;
  /** Which service they used, optional. */
  service?: string;
};

export const reviews: Review[] = [
  // Example of the shape (commented out — do not ship invented reviews):
  // { name: "Maria G.", location: "Orlando, FL", rating: 5, quote: "…", service: "Deep Clean" },
];
