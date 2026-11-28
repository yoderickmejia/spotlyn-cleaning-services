import { site, isTodo } from "@/config/site";
import { PinIcon } from "./icons";
import { Reveal } from "./Reveal";
import { ButtonLink } from "./Button";
import { LocationPills } from "./LocationPills";

export function ServiceAreas() {
  const areas = site.serviceAreas;
  const hasReal = areas.some((a) => !isTodo(a));

  return (
    <section id="areas" className="section-pad scroll-mt-16 bg-teal-900 text-paper">
      <div className="shell grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <div>
          <Reveal
            as="h2"
            variant="wipe"
            className="font-display text-[clamp(2rem,4.5vw,3.1rem)] font-extrabold leading-[1.05]"
          >
            Proudly cleaning across {site.state}
          </Reveal>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-spot-100/85">
            {hasReal
              ? "We're local, and we serve homeowners throughout these communities and the surrounding areas."
              : "We serve homeowners across our local Florida communities and nearby areas."}
          </p>

          <LocationPills areas={areas} />

          <div className="mt-8">
            <ButtonLink href="#quote" size="md">
              Check if we serve you
            </ButtonLink>
          </div>
        </div>

        {site.mapEmbedUrl ? (
          /* Google Maps embed (no API key) of the business location */
          <Reveal className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] ring-1 ring-spot-300/25 shadow-[0_30px_60px_-36px_rgba(0,0,0,0.7)]">
              <iframe
                src={site.mapEmbedUrl}
                title={`Map of ${site.location}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>
            <a
              href={site.mapLinkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pin absolute -bottom-3 left-4 inline-flex items-center gap-1.5 rounded-full bg-paper px-3.5 py-2 text-sm font-semibold text-teal-800 hover:text-spot-600"
            >
              <PinIcon width={15} height={15} className="text-spot-600" />
              {isTodo(site.city) ? "View on Google Maps" : `${site.city}, ${site.state}`}
            </a>
          </Reveal>
        ) : (
          /* Lightweight stylized map motif — fallback when no address is set */
          <Reveal className="relative hidden aspect-[4/3] overflow-hidden rounded-[2rem] ring-1 ring-spot-300/20 lg:block">
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(70% 70% at 60% 40%, rgba(34,184,167,0.18), transparent 70%), #0a3843",
              }}
            />
            <svg aria-hidden viewBox="0 0 400 300" className="absolute inset-0 h-full w-full">
              <defs>
                <pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse">
                  <path d="M28 0H0V28" fill="none" stroke="rgba(148,221,213,0.14)" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="400" height="300" fill="url(#grid)" />
              <path
                d="M150 40 C210 30 250 70 250 110 C250 150 300 160 300 200 C300 240 250 270 200 260 C150 250 120 220 110 180 C100 140 90 50 150 40 Z"
                fill="rgba(34,184,167,0.12)"
                stroke="rgba(34,184,167,0.5)"
                strokeWidth="2"
              />
              {[
                [175, 95],
                [230, 150],
                [200, 210],
                [140, 165],
              ].map(([cx, cy], i) => (
                <g key={i}>
                  <circle cx={cx} cy={cy} r="14" fill="rgba(34,184,167,0.16)" />
                  <circle cx={cx} cy={cy} r="5" fill="#22b8a7" />
                </g>
              ))}
            </svg>
          </Reveal>
        )}
      </div>
    </section>
  );
}
