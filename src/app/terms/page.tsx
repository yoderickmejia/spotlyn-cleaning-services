import type { Metadata } from "next";
import { LegalShell, LegalSection } from "@/components/LegalShell";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `The terms that govern your use of the ${site.name} website and services.`,
  robots: { index: false, follow: true },
};

export default function Terms() {
  return (
    <LegalShell title="Terms of Service" updated="TODO: add date">
      <p>
        These Terms of Service govern your use of the {site.name} website and the services we provide.
        By using this site or submitting a request, you agree to these terms.
      </p>

      <LegalSection heading="Quote requests & bookings">
        <p>
          Submitting a quote request does <strong>not</strong> create a confirmed booking. A quote is
          an estimate; services are only confirmed once we follow up and agree on scope, pricing, and a
          scheduled time.
        </p>
      </LegalSection>

      <LegalSection heading="Pricing & estimates">
        <p>
          TODO: Explain how estimates may change based on actual home size, condition, or scope, and
          your policy for adjustments on-site.
        </p>
      </LegalSection>

      <LegalSection heading="Scheduling, cancellations & rescheduling">
        <p>
          TODO: Describe your cancellation/rescheduling window, any fees, and how customers should
          contact you to make changes.
        </p>
      </LegalSection>

      <LegalSection heading="Satisfaction guarantee">
        <p>
          TODO: State the exact terms of the satisfaction guarantee (e.g., report any missed spot
          within a set window and we will return to re-clean the affected area).
        </p>
      </LegalSection>

      <LegalSection heading="Liability & insurance">
        <p>
          TODO: Add your liability, insurance, and limitation-of-liability language, reviewed by an
          attorney.
        </p>
      </LegalSection>

      <LegalSection heading="Contact us">
        <p>
          Questions about these terms? Contact {site.name}
          {!site.email.startsWith("TODO") ? ` at ${site.email}` : " (TODO: add contact email)"}.
        </p>
      </LegalSection>
    </LegalShell>
  );
}
