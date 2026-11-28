import { site, isTodo } from "@/config/site";

export type Faq = { q: string; a: string };

/**
 * Frequently asked questions — the single source of truth, consumed by both the
 * <Faq> UI and the FAQPage JSON-LD (so Google can surface them as rich results).
 */
export const faqs: Faq[] = [
  {
    q: "What areas do you serve?",
    a: isTodo(site.serviceAreas[0])
      ? "We serve homeowners across our local Florida communities and the surrounding areas. Not sure if you're covered? Send a quote request with your ZIP and we'll let you know right away."
      : `We serve ${site.serviceAreas.filter((x) => !isTodo(x)).join(", ")} and nearby areas. Not sure if you're covered? Send your ZIP in a quote request and we'll confirm.`,
  },
  {
    q: "What's included in a standard clean?",
    a: "A standard clean covers kitchens and bathrooms, dusting, floors (vacuum and mop), surfaces, and a general tidy of your living areas. Need build-up, grout, baseboards, or inside appliances? That's a deep clean — just let us know.",
  },
  {
    q: "Do I need to be home during the cleaning?",
    a: "No. Many clients give us access instructions and come home to a spotless house. If you'd rather be there, that's perfectly fine too — whatever makes you comfortable.",
  },
  {
    q: "Do you bring your own cleaning supplies?",
    a: "Yes. Our team arrives fully equipped with supplies and equipment. If you'd prefer we use specific products you keep at home, just mention it in your request.",
  },
  {
    q: "Are you licensed and insured?",
    a: "Yes. Spotlyn Cleaning Services LLC is a registered Florida company, and we carry insurance for your peace of mind.",
  },
  {
    q: "How is my quote calculated?",
    a: "Your quote is based on the type of clean, your home's size (square feet), and the number of bedrooms and bathrooms. That's why we ask for those details up front — so your estimate is accurate, with no surprises.",
  },
  {
    q: "How do I book, and what if I need to reschedule?",
    a: "Start by requesting a free quote. Once you approve it, we'll confirm a time that works for you. Need to reschedule? Just reach out ahead of time and we'll find a new slot — flexibility is part of the service.",
  },
];
