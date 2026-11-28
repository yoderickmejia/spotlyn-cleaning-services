import { site, isTodo } from "@/config/site";
import { PhoneIcon, MailIcon, ClockIcon } from "./icons";

export function TopBar() {
  return (
    <div className="bg-teal-900 text-spot-100">
      <div className="shell flex h-9 items-center justify-between gap-4 text-sm">
        <div className="flex items-center gap-5">
          {!isTodo(site.phone) ? (
            <a href={site.phoneHref} className="inline-flex items-center gap-1.5 font-semibold hover:text-white">
              <PhoneIcon width={15} height={15} className="text-spot-400" />
              <span>{site.phone}</span>
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-spot-200/80">
              <PhoneIcon width={15} height={15} className="text-spot-400" />
              {site.phone}
            </span>
          )}
          {!isTodo(site.email) && (
            <a
              href={site.emailHref}
              className="hidden items-center gap-1.5 hover:text-white sm:inline-flex"
            >
              <MailIcon width={15} height={15} className="text-spot-400" />
              <span>{site.email}</span>
            </a>
          )}
        </div>
        <span className="hidden items-center gap-1.5 text-spot-200/90 md:inline-flex">
          <ClockIcon width={15} height={15} className="text-spot-400" />
          <span>{site.businessHours}</span>
        </span>
      </div>
    </div>
  );
}
