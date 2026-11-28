"use client";

import { useState } from "react";
import { ChevronDownIcon } from "./icons";
import { Reveal } from "./Reveal";
import { faqs } from "@/data/faq";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section-pad scroll-mt-16 bg-paper">
      <div className="shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <Reveal
            as="h2"
            variant="wipe"
            className="font-display text-[clamp(2rem,4.5vw,3.1rem)] font-extrabold leading-[1.05] text-teal-800"
          >
            Questions, answered
          </Reveal>
          <p className="mt-5 text-lg leading-relaxed text-ink-soft">
            Everything you need to know before you book. Still curious? Send a quote request and ask
            away — we reply fast.
          </p>
        </div>

        <ul className="divide-y divide-mist-200 border-y border-mist-200">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            const panelId = `faq-panel-${i}`;
            const btnId = `faq-btn-${i}`;
            return (
              <li key={f.q}>
                <h3>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className="font-display text-base font-bold text-teal-800">{f.q}</span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-mint-50 text-teal-800 transition-transform duration-300 ${
                        isOpen ? "rotate-180 bg-spot-100 text-spot-700" : ""
                      }`}
                    >
                      <ChevronDownIcon width={18} height={18} />
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  hidden={!isOpen}
                  className="pb-5 pr-12 text-sm leading-relaxed text-ink-soft"
                >
                  {f.a}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
