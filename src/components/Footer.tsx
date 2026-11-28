import Link from "next/link";
import Image from "next/image";
import { site, isTodo } from "@/config/site";
import { services } from "@/data/services";
import { PhoneIcon, MailIcon, ClockIcon, PinIcon, FacebookIcon, InstagramIcon } from "./icons";

export function Footer() {
  const year = new Date().getFullYear();
  const socials = [
    { url: site.social.facebook, Icon: FacebookIcon, label: "Facebook" },
    { url: site.social.instagram, Icon: InstagramIcon, label: "Instagram" },
  ].filter((s) => !isTodo(s.url));

  return (
    <footer className="bg-teal-950 text-spot-100/80">
      <div className="shell grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr] md:gap-8">
        {/* Brand + contact */}
        <div>
          <div className="flex items-center gap-2.5">
            <Image src="/images/logos/spotlyn-logo.svg" alt="" width={44} height={44} aria-hidden />
            <span className="flex flex-col leading-none">
              <span className="font-display text-lg font-extrabold text-paper">Spotlyn</span>
              <span className="text-micro font-semibold uppercase tracking-[0.2em] text-spot-400">
                Cleaning Services
              </span>
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            Licensed residential cleaning in Florida. From spot to spotless — a careful, trusted team
            for every room.
          </p>
          <ul className="mt-5 space-y-2 text-sm">
            <li>
              {isTodo(site.phone) ? (
                <span className="inline-flex items-center gap-2">
                  <PhoneIcon width={16} height={16} className="text-spot-400" /> {site.phone}
                </span>
              ) : (
                <a href={site.phoneHref} className="inline-flex items-center gap-2 hover:text-white">
                  <PhoneIcon width={16} height={16} className="text-spot-400" /> {site.phone}
                </a>
              )}
            </li>
            <li>
              {isTodo(site.email) ? (
                <span className="inline-flex items-center gap-2">
                  <MailIcon width={16} height={16} className="text-spot-400" /> {site.email}
                </span>
              ) : (
                <a href={site.emailHref} className="inline-flex items-center gap-2 hover:text-white">
                  <MailIcon width={16} height={16} className="text-spot-400" /> {site.email}
                </a>
              )}
            </li>
            <li className="inline-flex items-center gap-2">
              <ClockIcon width={16} height={16} className="text-spot-400" /> {site.businessHours}
            </li>
            <li className="inline-flex items-center gap-2">
              <PinIcon width={16} height={16} className="text-spot-400" /> {site.location}
            </li>
          </ul>

          {socials.length > 0 && (
            <div className="mt-5 flex gap-3">
              {socials.map(({ url, Icon, label }) => (
                <a
                  key={label}
                  href={url}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-900 text-spot-200 transition-colors hover:bg-spot-500 hover:text-teal-950"
                >
                  <Icon width={20} height={20} />
                </a>
              ))}
            </div>
          )}
        </div>

        {/* Services */}
        <nav aria-label="Services">
          <h2 className="font-display text-sm font-bold uppercase tracking-wider text-paper">Services</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services#${s.slug}`} className="hover:text-white">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Links + legal */}
        <nav aria-label="Company">
          <h2 className="font-display text-sm font-bold uppercase tracking-wider text-paper">Company</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><a href="/#services" className="hover:text-white">Services</a></li>
            <li><a href="/#how" className="hover:text-white">How it works</a></li>
            <li><a href="/#areas" className="hover:text-white">Service areas</a></li>
            <li><a href="/#faq" className="hover:text-white">FAQ</a></li>
            <li><a href="/#quote" className="hover:text-white">Get a quote</a></li>
          </ul>
          <h2 className="mt-6 font-display text-sm font-bold uppercase tracking-wider text-paper">Legal</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-white">Terms of Service</Link></li>
          </ul>
        </nav>
      </div>

      <div className="border-t border-teal-900">
        <div className="shell flex flex-col items-center justify-between gap-2 py-5 text-xs text-spot-200/60 sm:flex-row">
          <p>© {year} {site.legalName}. All rights reserved.</p>
          <p>From spot to spotless.</p>
        </div>
      </div>
    </footer>
  );
}
