import { Reveal } from "./Reveal";

const steps = [
  {
    n: 1,
    title: "Tell us about your home",
    body: "Share a few details — rooms, size, and the kind of clean you need. It takes a minute.",
  },
  {
    n: 2,
    title: "Get your free quote",
    body: "We send a clear, no-obligation estimate, usually the same day, and confirm the details with you.",
  },
  {
    n: 3,
    title: "We make it spotless",
    body: "Our licensed team arrives on schedule and cleans every room with real attention to detail.",
  },
  {
    n: 4,
    title: "Enjoy the fresh start",
    body: "Come home to a spotless space — and set up recurring visits if you'd like to keep it that way.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="section-pad scroll-mt-16 bg-mint-50">
      <div className="shell">
        <div className="max-w-2xl">
          <Reveal
            as="h2"
            variant="wipe"
            className="font-display text-[clamp(2rem,4.5vw,3.1rem)] font-extrabold leading-[1.05] text-teal-800"
          >
            Spotless in four simple steps
          </Reveal>
          <p className="mt-5 text-lg leading-relaxed text-ink-soft">
            No guesswork and no runaround. Here&apos;s exactly what happens from your first message to
            a freshly cleaned home.
          </p>
        </div>

        <ol className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
          {/* connector — the wipe angle, drawn as a gentle diagonal */}
          <svg
            aria-hidden
            className="pointer-events-none absolute inset-x-8 top-4 hidden h-16 w-[calc(100%-4rem)] md:block"
            viewBox="0 0 100 10"
            preserveAspectRatio="none"
          >
            <path
              d="M1 8 L 99 2"
              fill="none"
              stroke="var(--color-spot-300)"
              strokeWidth="0.5"
              strokeDasharray="1.2 1.6"
              strokeLinecap="round"
            />
          </svg>
          {steps.map((s, i) => (
            <Reveal as="li" key={s.n} delay={i * 0.1} className="relative flex flex-col">
              <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-800 font-display text-xl font-extrabold text-paper shadow-[0_16px_30px_-16px_rgba(15,76,92,0.9)] ring-4 ring-mint-50">
                {s.n}
              </span>
              <h3 className="mt-5 font-display text-lg font-bold text-teal-800">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
