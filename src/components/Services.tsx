import Image from "next/image";
import Link from "next/link";
import { services } from "@/data/services";
import { CheckIcon, ArrowRightIcon } from "./icons";
import { Reveal } from "./Reveal";
import type { Service } from "@/data/services";

export function Services() {
  const [feature, ...rest] = services;
  const FeatureIcon = feature.icon;

  return (
    <section id="services" className="section-pad scroll-mt-16 bg-paper">
      <div className="shell">
        <div className="max-w-2xl">
          <Reveal
            as="h2"
            variant="wipe"
            className="font-display text-[clamp(2rem,4.5vw,3.1rem)] font-extrabold leading-[1.05] text-teal-800"
          >
            One team for every kind of clean
          </Reveal>
          <p className="mt-5 text-lg leading-relaxed text-ink-soft">
            From a weekly refresh to a post-renovation reset, Spotlyn handles the full range of
            residential cleaning — with the same careful, licensed team every time.
          </p>
        </div>

        {/* Featured service — wide, horizontal, larger image */}
        <Reveal
          as="article"
          className="group mt-12 grid overflow-hidden rounded-[2rem] bg-teal-800 text-paper shadow-[0_40px_80px_-48px_rgba(15,76,92,0.7)] md:grid-cols-2"
        >
          <div className="relative aspect-[16/11] overflow-hidden md:aspect-auto">
            <Image
              src={feature.image}
              alt={feature.imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </div>
          <div className="flex flex-col justify-center p-7 md:p-10">
            <span className="pin flex h-12 w-12 items-center justify-center rounded-2xl bg-spot-500 text-teal-950">
              <FeatureIcon size={26} strokeWidth={1.75} />
            </span>
            <h3 className="mt-5 font-display text-2xl font-extrabold md:text-3xl">{feature.name}</h3>
            <p className="mt-3 max-w-sm leading-relaxed text-spot-100/90">{feature.description}</p>
            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
              {feature.includes.slice(0, 4).map((inc) => (
                <li key={inc} className="flex items-center gap-1.5 text-sm text-spot-100">
                  <CheckIcon width={15} height={15} className="shrink-0 text-spot-400" />
                  {inc}
                </li>
              ))}
            </ul>
            <Link
              href={`/services#${feature.slug}`}
              className="mt-7 inline-flex items-center gap-1.5 text-sm font-bold text-spot-300 transition-colors hover:text-white"
            >
              Learn more
              <ArrowRightIcon
                width={16}
                height={16}
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </Reveal>

        {/* The rest */}
        <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((s, i) => (
            <ServiceCard key={s.slug} service={s} delay={(i % 3) * 0.08} />
          ))}
        </ul>

        <div className="mt-10 flex justify-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-teal-800 transition-colors hover:text-spot-600"
          >
            View all services & what&apos;s included
            <ArrowRightIcon width={16} height={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service: s, delay }: { service: Service; delay: number }) {
  const Icon = s.icon;
  return (
    <Reveal as="li" delay={delay} className="h-full">
      {/* The card itself grows and fills turquoise on hover — the "active" state. */}
      <div className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-paper ring-1 ring-mist-200 transition-all duration-300 ease-out hover:z-10 hover:-translate-y-1 hover:scale-[1.04] hover:bg-teal-800 hover:ring-teal-800 hover:shadow-[0_44px_80px_-40px_rgba(15,76,92,0.75)]">
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={s.image}
            alt={s.imageAlt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover grayscale-[0.5] brightness-95 transition-all duration-500 ease-out group-hover:scale-105 group-hover:grayscale-0 group-hover:brightness-100"
          />
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-teal-950/70 to-transparent" />
          <span className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-paper text-teal-800 transition-colors duration-300 group-hover:bg-spot-500 group-hover:text-teal-950">
            <Icon size={24} strokeWidth={1.75} />
          </span>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-display text-xl font-bold text-teal-800 transition-colors duration-300 group-hover:text-paper">
            {s.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft transition-colors duration-300 group-hover:text-spot-100/90">
            {s.tagline}
          </p>
          <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-1.5">
            {s.includes.slice(0, 4).map((inc) => (
              <li
                key={inc}
                className="flex items-center gap-1.5 text-sm text-teal-700 transition-colors duration-300 group-hover:text-spot-100"
              >
                <CheckIcon
                  width={14}
                  height={14}
                  className="shrink-0 text-spot-600 transition-colors duration-300 group-hover:text-spot-400"
                />
                {inc}
              </li>
            ))}
          </ul>
          <Link
            href={`/services#${s.slug}`}
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-800 transition-colors duration-300 group-hover:text-spot-300"
          >
            Learn more
            <ArrowRightIcon
              width={16}
              height={16}
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </div>
    </Reveal>
  );
}
