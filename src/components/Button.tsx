import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

const styles: Record<Variant, string> = {
  // The "live/active" state: turquoise is reserved for this.
  primary:
    "bg-spot-500 text-teal-950 shadow-[0_14px_30px_-12px_rgba(15,76,92,0.7)] hover:bg-spot-400 hover:-translate-y-0.5 active:translate-y-0",
  secondary:
    "bg-transparent text-paper ring-1 ring-inset ring-paper/40 hover:ring-paper/80 hover:bg-paper/5",
  ghost: "bg-transparent text-teal-800 hover:text-spot-600",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-sm",
  lg: "h-14 px-7 text-base",
};

const shared =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-tight transition-all duration-200 ease-out disabled:opacity-60 disabled:pointer-events-none";

type CommonProps = { variant?: Variant; size?: Size; children: ReactNode; className?: string };

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...rest
}: CommonProps & { href: string } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const cls = `${shared} ${styles[variant]} ${sizes[size]} ${className}`;
  const external = href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:");
  if (external) {
    return (
      <a href={href} className={cls} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...rest
}: CommonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={`${shared} ${styles[variant]} ${sizes[size]} ${className}`} {...rest}>
      {children}
    </button>
  );
}
