import Image from "next/image";
import { ClockIcon, ShieldIcon, SparkIcon, CheckIcon, PinIcon, MailIcon } from "./icons";
import { Reveal } from "./Reveal";

const reasons = [
  { icon: ClockIcon, title: "Punctual & reliable", body: "We show up when we say we will — and we tell you if anything changes." },
  { icon: ShieldIcon, title: "Licensed & insured", body: "A registered Florida LLC, insured for your peace of mind." },
  { icon: SparkIcon, title: "Detail-obsessed", body: "Baseboards, corners, and the spots other cleaners skip — all covered." },
  { icon: MailIcon, title: "Clear communication", body: "Straight answers, honest quotes, and easy rescheduling when life happens." },
  { icon: PinIcon, title: "Respectful home care", body: "We treat your space, your pets, and your time with genuine care." },
  { icon: CheckIcon, title: "Satisfaction-focused", body: "Spot we missed? Tell us within 24 hours and we'll make it right." },
];

export function WhyChoose() {
  return (
    <section className="section-pad bg-paper">
      <div className="shell grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <Reveal className="relative order-last lg:order-first">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] ring-1 ring-mist-200 shadow-[0_40px_80px_-48px_rgba(15,76,92,0.6)]">
            <Image
              src="/images/houses/living-open.jpg"
              alt="A spotless, open-plan living room cleaned by Spotlyn"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          </div>
          <div className="pin absolute -bottom-5 -right-3 flex items-center gap-3 rounded-2xl bg-teal-800 px-5 py-4 text-paper sm:-right-5">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-spot-500 text-teal-950">
              <SparkIcon width={24} height={24} />
            </span>
            <span className="leading-tight">
              <span className="block font-display text-base font-bold">From spot to spotless</span>
              <span className="text-sm text-spot-100/85">every single visit</span>
            </span>
          </div>
        </Reveal>

        <div>
          <Reveal
            as="h2"
            variant="wipe"
            className="font-display text-[clamp(2rem,4.5vw,3.1rem)] font-extrabold leading-[1.05] text-teal-800"
          >
            We treat your home like it&apos;s our own
          </Reveal>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink-soft">
            Choosing a cleaner means trusting someone with your space. Here&apos;s what you can count
            on with Spotlyn, every time.
          </p>

          <ul className="mt-8 grid gap-x-6 gap-y-5 sm:grid-cols-2">
            {reasons.map((r, i) => (
              <Reveal as="li" key={r.title} delay={(i % 2) * 0.06} className="flex gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-spot-100 text-spot-700">
                  <r.icon width={20} height={20} />
                </span>
                <span>
                  <span className="block font-display text-base font-bold text-teal-800">
                    {r.title}
                  </span>
                  <span className="mt-0.5 block text-sm leading-snug text-ink-soft">
                    {r.body}
                  </span>
                </span>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
