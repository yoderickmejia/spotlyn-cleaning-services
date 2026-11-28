import type { Metadata } from "next";
import Image from "next/image";
import { Check, ArrowRight, Phone } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { ServicesNav } from "@/components/ServicesNav";
import { ButtonLink } from "@/components/Button";
import { services, specialties } from "@/data/services";
import { site, isTodo } from "@/config/site";

export const metadata: Metadata = {
  title: `Cleaning Services in ${site.serviceRegion}`,
  description:
    "Explore Spotlyn's residential cleaning services — standard, deep, recurring, move-in/move-out, post-construction, and Airbnb turnovers. See exactly what's included and get a free quote.",
  alternates: { canonical: "/services" },
  openGraph: {
    type: "website",
    url: `${site.url}/services`,
    title: `Cleaning Services in ${site.serviceRegion} | ${site.shortName}`,
    description:
      "Standard, deep, recurring, move-in/out, post-construction, and Airbnb cleaning across " +
      `${site.serviceRegion}. See what's included and get a free quote.`,
  },
};

const servicesJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/services` },
      ],
    },
    {
      "@type": "ItemList",
      name: "Cleaning services",
      itemListElement: services.map((s, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: s.name,
        url: `${site.url}/services#${s.slug}`,
      })),
    },
  ],
};

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
      />
      <Header />

      <main>
        {/* Page header */}
        <section className="section-pad bg-paper pb-0">
          <div className="shell max-w-3xl">
            <Reveal as="div">
              <p className="text-sm font-bold uppercase tracking-wider text-spot-600">
                Our services
              </p>
            </Reveal>
            <Reveal
              as="h1"
              variant="wipe"
              className="mt-3 font-display text-[clamp(2.2rem,5vw,3.4rem)] font-extrabold leading-[1.05] text-teal-800"
            >
              Thoughtful cleaning for every space
            </Reveal>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">
              Residential cleaning tailored to your home, your schedule, and the details that matter
              most to you — handled by the same careful, licensed team every time.
            </p>
          </div>

          {/* Quick nav (scroll-spy: active / hovered chip goes blue and scales up) */}
          <div className="shell mt-10">
            <Reveal>
              <ServicesNav />
            </Reveal>
          </div>
        </section>

        {/* Per-service detail sections */}
        <div className="space-y-20 py-20 lg:space-y-28 lg:py-24">
          {services.map((s, i) => {
            const Icon = s.icon;
            const flip = i % 2 === 1;
            return (
              <section key={s.slug} id={s.slug} className="scroll-mt-24">
                <div className="shell">
                  <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
                    {/* Text */}
                    <Reveal className={flip ? "lg:order-2" : undefined}>
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-spot-500 text-teal-950">
                        <Icon size={26} strokeWidth={1.75} />
                      </span>
                      <h2 className="mt-5 font-display text-3xl font-extrabold text-teal-800 sm:text-4xl">
                        {s.name}
                      </h2>
                      <p className="mt-2 font-display text-lg text-spot-600">{s.tagline}</p>
                      <p className="mt-4 text-base leading-relaxed text-ink-soft">{s.description}</p>

                      <div className="mt-6 rounded-2xl bg-mint-50 p-5 ring-1 ring-mist-200">
                        <p className="text-sm font-bold text-teal-800">What&apos;s included</p>
                        <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                          {s.includes.map((inc) => (
                            <li key={inc} className="flex items-start gap-2.5 text-sm text-ink">
                              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-spot-500 text-teal-950">
                                <Check size={12} strokeWidth={3} />
                              </span>
                              {inc}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <p className="mt-5 text-sm text-ink-soft">
                        <span className="font-bold text-teal-800">Best for:</span> {s.bestFor}
                      </p>

                      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                        <ButtonLink href="/#quote" size="md">
                          Get a free quote
                          <ArrowRight size={16} />
                        </ButtonLink>
                        {!isTodo(site.phone) && (
                          <ButtonLink href={site.phoneHref} variant="ghost" size="md">
                            <Phone size={16} />
                            {site.phone}
                          </ButtonLink>
                        )}
                      </div>
                    </Reveal>

                    {/* Image */}
                    <Reveal className={flip ? "lg:order-1" : undefined}>
                      <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-48px_rgba(15,76,92,0.6)] ring-1 ring-mist-200">
                        <Image
                          src={s.image}
                          alt={s.imageAlt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 46vw"
                          className="object-cover"
                        />
                      </div>
                    </Reveal>
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        {/* Specialty add-ons */}
        <section className="section-pad bg-mint-50">
          <div className="shell">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-bold uppercase tracking-wider text-spot-600">
                Specialty focus areas
              </p>
              <Reveal
                as="h2"
                variant="wipe"
                className="mt-3 font-display text-[clamp(1.8rem,4vw,2.6rem)] font-extrabold leading-[1.1] text-teal-800"
              >
                Little details, big difference
              </Reveal>
              <p className="mt-4 text-lg leading-relaxed text-ink-soft">
                Add any of these focus areas to your clean — or ask us about a fully custom checklist
                for your home.
              </p>
            </div>
            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {specialties.map((sp, i) => (
                <Reveal
                  as="li"
                  key={sp.name}
                  delay={(i % 4) * 0.08}
                  className="rounded-2xl bg-paper p-6 text-center ring-1 ring-mist-200"
                >
                  <p className="font-display text-lg font-bold text-teal-800">{sp.name}</p>
                  <p className="mt-2 text-sm text-ink-soft">{sp.note}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* CTA band */}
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
                  Not sure which clean you need?
                </Reveal>
                <p className="mx-auto mt-5 max-w-lg text-lg leading-relaxed text-spot-100/90">
                  Tell us about your home and we&apos;ll recommend the right service — with a free,
                  no-obligation quote in minutes.
                </p>
                <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                  <ButtonLink href="/#quote" size="lg">
                    Get my free quote
                    <ArrowRight size={20} />
                  </ButtonLink>
                  {!isTodo(site.phone) && (
                    <ButtonLink href={site.phoneHref} variant="secondary" size="lg">
                      <Phone size={18} />
                      {site.phone}
                    </ButtonLink>
                  )}
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
