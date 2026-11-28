import { ButtonLink } from "./Button";
import { PhoneIcon, ArrowRightIcon } from "./icons";
import { site, isTodo } from "@/config/site";
import { Reveal } from "./Reveal";

export function FinalCta() {
  return (
    <section className="section-pad bg-paper">
      <div className="shell">
        <Reveal className="relative overflow-hidden rounded-[2.5rem] bg-teal-800 px-6 py-14 text-center text-paper md:px-16 md:py-20">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-80"
            style={{
              background:
                "radial-gradient(55% 60% at 50% 0%, rgba(34,184,167,0.3), transparent 60%)",
            }}
          />
          <div className="relative mx-auto max-w-2xl">
            <Reveal
              as="h2"
              variant="wipe"
              className="font-display text-[clamp(2rem,5vw,3.4rem)] font-extrabold leading-[1.04]"
            >
              Ready for a home that&apos;s truly spotless?
            </Reveal>
            <p className="mx-auto mt-5 max-w-lg text-lg leading-relaxed text-spot-100/90">
              Get a free quote in minutes and let us take cleaning off your plate — from spot to
              spotless.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <ButtonLink href="#quote" size="lg">
                Get my free quote
                <ArrowRightIcon width={20} height={20} />
              </ButtonLink>
              {!isTodo(site.phone) && (
                <ButtonLink href={site.phoneHref} variant="secondary" size="lg">
                  <PhoneIcon width={18} height={18} />
                  {site.phone}
                </ButtonLink>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
