import type { Metadata } from "next";
import { LegalShell, LegalSection } from "@/components/LegalShell";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} collects, uses, and protects your information.`,
  robots: { index: false, follow: true },
};

export default function PrivacyPolicy() {
  return (
    <LegalShell title="Privacy Policy" updated="TODO: add date">
      <p>
        This Privacy Policy explains how {site.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) collects,
        uses, and protects the information you provide through this website. By using our site or
        submitting a quote request, you agree to this policy.
      </p>

      <LegalSection heading="Information we collect">
        <p>
          When you request a quote, we collect the details you provide — such as your name, phone
          number, email address, ZIP code, and property details — along with basic analytics and
          marketing attribution data (for example, UTM parameters and referring URL).
        </p>
      </LegalSection>

      <LegalSection heading="How we use your information">
        <p>
          We use your information to prepare and send your quote, schedule and deliver services,
          respond to inquiries, and improve our services. If you opt in, we may also send you service
          or promotional text messages (see below).
        </p>
      </LegalSection>

      <LegalSection heading="Text messaging (SMS)">
        <p>
          Consent to receive text messages is optional and is never a condition of purchase. We offer
          two separate opt-ins: service-related messages and promotional messages. Message frequency
          varies, and message and data rates may apply. You can reply STOP to opt out or HELP for help
          at any time. We do not share your mobile opt-in or phone number with third parties for their
          own marketing.
        </p>
      </LegalSection>

      <LegalSection heading="Sharing your information">
        <p>
          TODO: Describe any service providers or tools used to process leads (e.g., your CRM or
          scheduling software) and confirm you do not sell personal information.
        </p>
      </LegalSection>

      <LegalSection heading="Data retention & your rights">
        <p>
          TODO: Describe how long you retain lead data and how customers can request access or
          deletion. Include any state-specific rights that apply.
        </p>
      </LegalSection>

      <LegalSection heading="Contact us">
        <p>
          Questions about this policy? Contact {site.name}
          {!site.email.startsWith("TODO") ? ` at ${site.email}` : " (TODO: add contact email)"}.
        </p>
      </LegalSection>
    </LegalShell>
  );
}
