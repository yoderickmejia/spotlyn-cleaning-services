import Link from "next/link";
import { Logo } from "./Logo";
import { Footer } from "./Footer";
import { ArrowRightIcon } from "./icons";
import type { ReactNode } from "react";

export function LegalShell({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <>
      <header className="border-b border-mist-200 bg-paper">
        <div className="shell flex h-[var(--header-h)] items-center justify-between">
          <Link href="/" aria-label="Spotlyn — home" className="rounded-md">
            <Logo />
          </Link>
          <Link
            href="/#quote"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-800 hover:text-spot-600"
          >
            Get a free quote <ArrowRightIcon width={16} height={16} />
          </Link>
        </div>
      </header>

      <main className="section-pad bg-paper">
        <div className="shell max-w-3xl">
          <p className="rounded-xl bg-amber-50 px-4 py-3 text-sm font-medium text-amber-800 ring-1 ring-amber-200">
            TODO: This is a placeholder template. Review and finalize with a licensed attorney before
            launch.
          </p>
          <h1 className="mt-8 font-display text-[clamp(2.2rem,5vw,3.2rem)] font-extrabold text-teal-800">
            {title}
          </h1>
          <p className="mt-3 text-sm text-ink-soft">Last updated: {updated}</p>
          <div className="legal-body mt-10 space-y-6 text-base leading-relaxed text-ink">
            {children}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

export function LegalSection({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="font-display text-xl font-bold text-teal-800">{heading}</h2>
      <div className="mt-3 space-y-3 text-ink-soft">{children}</div>
    </section>
  );
}
