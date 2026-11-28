import { reviews } from "@/data/reviews";
import { Reveal } from "./Reveal";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="18" height="18" viewBox="0 0 24 24" aria-hidden className={i < rating ? "text-spot-500" : "text-mist-300"}>
          <path
            fill="currentColor"
            d="m12 3 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9 6.8 19.2l1-5.8L3.5 9.2l5.9-.9L12 3Z"
          />
        </svg>
      ))}
    </div>
  );
}

/**
 * Renders nothing while there are no real reviews. We never fabricate
 * testimonials — the Trust strip carries verifiable proof instead.
 */
export function Reviews() {
  if (reviews.length === 0) return null;

  return (
    <section id="reviews" className="section-pad scroll-mt-16 bg-mint-50">
      <div className="shell">
        <h2 className="max-w-2xl font-display text-[clamp(2rem,4.5vw,3.1rem)] font-extrabold leading-[1.05] text-teal-800">
          What our clients say
        </h2>
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {reviews.map((r, i) => (
            <Reveal
              as="li"
              key={`${r.name}-${i}`}
              delay={(i % 3) * 0.08}
              className="flex flex-col rounded-3xl bg-paper p-6 ring-1 ring-mist-200"
            >
              <Stars rating={r.rating} />
              <blockquote className="mt-4 flex-1 text-base leading-relaxed text-ink">
                &ldquo;{r.quote}&rdquo;
              </blockquote>
              <footer className="mt-5 border-t border-mist-200 pt-4">
                <span className="block font-display font-bold text-teal-800">{r.name}</span>
                <span className="text-sm text-ink-soft">
                  {r.location}
                  {r.service ? ` · ${r.service}` : ""}
                </span>
              </footer>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
