import Image from "next/image";
import { site } from "@/config/site";

export function Logo({ size = 40, withWordmark = true }: { size?: number; withWordmark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <Image
        src="/images/logos/spotlyn-logo.svg"
        alt={withWordmark ? "" : site.name}
        aria-hidden={withWordmark || undefined}
        width={size}
        height={size}
        className="shrink-0"
        priority
      />
      {withWordmark && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[1.15rem] font-extrabold tracking-tight text-teal-800">
            Spotlyn
          </span>
          <span className="text-micro font-semibold uppercase tracking-[0.2em] text-spot-600">
            Cleaning Services
          </span>
        </span>
      )}
    </span>
  );
}
