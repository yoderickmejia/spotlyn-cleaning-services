import { site } from "@/config/site";
import { ShieldIcon, CheckIcon, ClockIcon, SparkIcon } from "./icons";
import { Reveal } from "./Reveal";

const icons = [ShieldIcon, CheckIcon, ClockIcon, SparkIcon];

export function TrustStrip() {
  return (
    <section aria-label="Why homeowners trust Spotlyn" className="bg-paper">
      <div className="shell relative z-10 -mt-8 md:-mt-12">
        <div className="grid grid-cols-2 gap-3 rounded-3xl bg-mint-50 p-3 ring-1 ring-mist-200 md:grid-cols-4 md:gap-4 md:p-4">
          {site.trust.map((t, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal
                as="div"
                delay={i * 0.06}
                key={t.label}
                className="flex min-w-0 items-start gap-3 rounded-2xl bg-paper p-4 ring-1 ring-mist-200/70"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-spot-100 text-spot-700">
                  <Icon width={20} height={20} />
                </span>
                <span className="flex min-w-0 flex-col">
                  <span className="font-display text-base font-bold leading-tight text-teal-800">
                    {t.label}
                  </span>
                  <span className="mt-0.5 text-balance text-sm leading-snug text-ink-soft">
                    {t.detail}
                  </span>
                </span>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
