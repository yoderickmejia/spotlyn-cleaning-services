"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";
import { ButtonLink } from "./Button";
import { MenuIcon, CloseIcon, PhoneIcon } from "./icons";
import { site, isTodo } from "@/config/site";

const links = [
  { href: "#top", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#how", label: "How it works" },
  { href: "#areas", label: "Service areas" },
  { href: "#faq", label: "FAQ" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // On the home page the nav uses pure in-page anchors (smooth scroll). On any
  // other route (e.g. /services) we prefix with "/" so the links navigate back
  // home to the right section instead of dead-ending on the current page.
  const pathname = usePathname();
  const onHome = pathname === "/";
  const to = (hash: string) => (onHome ? hash : `/${hash}`);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-paper/90 shadow-[0_1px_0_rgba(15,76,92,0.08),0_12px_28px_-22px_rgba(15,76,92,0.5)] backdrop-blur-md"
          : "bg-paper/0"
      }`}
      style={{ height: "var(--header-h)" }}
    >
      <div className="shell flex h-full items-center justify-between">
        <Link href={onHome ? "#top" : "/"} aria-label={`${site.name} — home`} className="rounded-md">
          <Logo />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={to(l.href)}
              className="text-sm font-semibold text-ink-soft transition-colors hover:text-teal-800"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {!isTodo(site.phone) && (
            <a
              href={site.phoneHref}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-800 hover:text-spot-600"
            >
              <PhoneIcon width={18} height={18} />
              {site.phone}
            </a>
          )}
          <ButtonLink href={to("#quote")} size="md">
            Free quote
          </ButtonLink>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-teal-800 md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`fixed inset-x-0 top-[var(--header-h)] z-40 origin-top bg-paper px-6 pb-8 pt-4 shadow-xl transition-all duration-300 md:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <nav aria-label="Mobile" className="flex flex-col gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={to(l.href)}
              onClick={() => setOpen(false)}
              className="rounded-xl px-3 py-3 text-lg font-semibold text-teal-800 hover:bg-mint-50"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="mt-4 flex flex-col gap-3">
          <ButtonLink href={to("#quote")} size="lg" onClick={() => setOpen(false)}>
            Get a free quote
          </ButtonLink>
          {!isTodo(site.phone) && (
            <ButtonLink href={site.phoneHref} variant="ghost" size="lg">
              <PhoneIcon width={18} height={18} /> {site.phone}
            </ButtonLink>
          )}
        </div>
      </div>
    </header>
  );
}
