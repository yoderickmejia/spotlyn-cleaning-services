"use client";

import { useEffect, useId, useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { quoteSchema, type QuoteInput, frequencies, bedroomOptions, bathroomOptions } from "@/lib/quote";
import { serviceOptions } from "@/data/services";
import { site, isTodo } from "@/config/site";
import { Button } from "./Button";
import { Reveal } from "./Reveal";
import { ArrowRightIcon, CheckIcon, SparkIcon } from "./icons";

type Status = "idle" | "submitting" | "success" | "error";

export function QuoteSection() {
  return (
    <section id="quote" className="section-pad scroll-mt-20 bg-teal-900 text-paper">
      <div className="shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <div className="lg:pt-6">
          <Reveal
            as="h2"
            variant="wipe"
            className="font-display text-[clamp(2rem,4.5vw,3.1rem)] font-extrabold leading-[1.05]"
          >
            Get your free quote
          </Reveal>
          <p className="mt-5 max-w-sm text-lg leading-relaxed text-spot-100/85">
            A few quick details and we&apos;ll send a clear, no-obligation estimate. No account, no
            pressure — just an honest price to make your home spotless.
          </p>
          <ul className="mt-8 space-y-3 text-spot-100/90">
            {[
              "Free, no-obligation estimate",
              "Usually a same-day reply",
              "Licensed & insured in Florida",
            ].map((item) => (
              <li key={item} className="flex items-center gap-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-spot-500 text-teal-950">
                  <CheckIcon width={15} height={15} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <QuoteForm />
      </div>
    </section>
  );
}

function QuoteForm() {
  const [status, setStatus] = useState<Status>("idle");
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<QuoteInput>({
    resolver: zodResolver(quoteSchema),
    mode: "onBlur",
    defaultValues: {
      firstName: "",
      lastName: "",
      city: "",
      service: undefined,
      bedrooms: "",
      bathrooms: "",
      squareFeet: "",
      frequency: "",
      preferredDate: "",
      consentService: false,
      consentPromo: false,
      company: "",
    },
  });

  // City options: the configured service areas, plus a catch-all.
  const cityOptions = [
    ...site.serviceAreas.filter((c) => !isTodo(c)),
  ];

  // Capture attribution from the URL + referrer (client-side).
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      setValue("utmSource", params.get("utm_source") ?? "");
      setValue("utmMedium", params.get("utm_medium") ?? "");
      setValue("utmCampaign", params.get("utm_campaign") ?? "");
      setValue("utmContent", params.get("utm_content") ?? "");
      setValue("utmTerm", params.get("utm_term") ?? "");
      setValue("referrer", document.referrer ?? "");
    } catch {
      /* no-op */
    }
  }, [setValue]);

  const onSubmit = async (data: QuoteInput) => {
    setStatus("submitting");
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="flex flex-col items-start justify-center rounded-3xl bg-paper p-8 text-ink shadow-2xl md:p-10">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-spot-100 text-spot-700">
          <SparkIcon width={30} height={30} />
        </span>
        <h3 className="mt-5 font-display text-2xl font-extrabold text-teal-800">Request received!</h3>
        <p className="mt-3 max-w-sm text-ink-soft">
          Thanks — we&apos;ve got your details and will get back to you shortly with a free quote.
          Keep an eye on your phone and email. Remember, this isn&apos;t a confirmed booking yet; we
          will reach out to finalize everything.
        </p>
        <Button variant="ghost" className="mt-6 px-0" onClick={() => setStatus("idle")}>
          Send another request
        </Button>
      </div>
    );
  }

  const submitting = status === "submitting";

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-3xl bg-paper p-6 text-ink shadow-2xl md:p-8"
    >
      <div className="grid gap-x-5 gap-y-4 sm:grid-cols-2">
        <Field label="First name" error={errors.firstName?.message}>
          {(id, invalid) => (
            <input
              id={id}
              type="text"
              autoComplete="given-name"
              placeholder="Your first name"
              aria-invalid={invalid}
              className={inputCls(invalid)}
              {...register("firstName")}
            />
          )}
        </Field>

        <Field label="Last name" optional error={errors.lastName?.message}>
          {(id, invalid) => (
            <input
              id={id}
              type="text"
              autoComplete="family-name"
              placeholder="Your last name"
              aria-invalid={invalid}
              className={inputCls(invalid)}
              {...register("lastName")}
            />
          )}
        </Field>

        <Field label="Phone" error={errors.phone?.message}>
          {(id, invalid) => (
            <input
              id={id}
              type="tel"
              autoComplete="tel"
              placeholder="(555) 123-4567"
              aria-invalid={invalid}
              className={inputCls(invalid)}
              {...register("phone")}
            />
          )}
        </Field>

        <Field label="Email" error={errors.email?.message}>
          {(id, invalid) => (
            <input
              id={id}
              type="email"
              autoComplete="email"
              placeholder="you@email.com"
              aria-invalid={invalid}
              className={inputCls(invalid)}
              {...register("email")}
            />
          )}
        </Field>

        <Field label="ZIP code" error={errors.zip?.message}>
          {(id, invalid) => (
            <input
              id={id}
              type="text"
              inputMode="numeric"
              autoComplete="postal-code"
              placeholder="33101"
              aria-invalid={invalid}
              className={inputCls(invalid)}
              {...register("zip")}
            />
          )}
        </Field>

        <Field label="City" error={errors.city?.message}>
          {(id, invalid) => (
            <select
              id={id}
              defaultValue=""
              aria-invalid={invalid}
              className={selectCls(invalid)}
              style={chevronStyle}
              {...register("city")}
            >
              <option value="" disabled>
                Select your city…
              </option>
              {cityOptions.map((c) => (
                <option key={c} value={c}>
                  {c}, {site.state}
                </option>
              ))}
              <option value="Other">Other / nearby</option>
            </select>
          )}
        </Field>

        <Field label="Type of cleaning" error={errors.service?.message} className="sm:col-span-2">
          {(id, invalid) => (
            <select
              id={id}
              defaultValue=""
              aria-invalid={invalid}
              className={selectCls(invalid)}
              style={chevronStyle}
              {...register("service")}
            >
              <option value="" disabled>
                Choose a service…
              </option>
              {serviceOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
              <option value="not-sure">Not sure yet</option>
            </select>
          )}
        </Field>

        <Field label="Bedrooms" error={errors.bedrooms?.message}>
          {(id, invalid) => (
            <select
              id={id}
              defaultValue=""
              aria-invalid={invalid}
              className={selectCls(invalid)}
              style={chevronStyle}
              {...register("bedrooms")}
            >
              <option value="" disabled>
                —
              </option>
              {bedroomOptions.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          )}
        </Field>

        <Field label="Bathrooms" error={errors.bathrooms?.message}>
          {(id, invalid) => (
            <select
              id={id}
              defaultValue=""
              aria-invalid={invalid}
              className={selectCls(invalid)}
              style={chevronStyle}
              {...register("bathrooms")}
            >
              <option value="" disabled>
                —
              </option>
              {bathroomOptions.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          )}
        </Field>

        <Field label="Square feet" optional error={errors.squareFeet?.message} className="sm:col-span-2">
          {(id, invalid) => (
            <input
              id={id}
              type="text"
              inputMode="numeric"
              placeholder="Approximate living area, e.g. 1800"
              aria-invalid={invalid}
              className={inputCls(invalid)}
              {...register("squareFeet")}
            />
          )}
        </Field>

        <Field label="Frequency" optional error={errors.frequency?.message}>
          {(id, invalid) => (
            <select
              id={id}
              defaultValue=""
              aria-invalid={invalid}
              className={selectCls(invalid)}
              style={chevronStyle}
              {...register("frequency")}
            >
              <option value="">How often?</option>
              {frequencies.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
          )}
        </Field>

        <Field label="Preferred date" optional error={errors.preferredDate?.message}>
          {(id, invalid) => (
            <input
              id={id}
              type="date"
              aria-invalid={invalid}
              className={inputCls(invalid)}
              {...register("preferredDate")}
            />
          )}
        </Field>

        <Field label="Anything else?" optional error={errors.notes?.message} className="sm:col-span-2">
          {(id, invalid) => (
            <textarea
              id={id}
              rows={3}
              placeholder="Pets, preferred days, special requests, parking…"
              aria-invalid={invalid}
              className={`${inputCls(invalid)} resize-y`}
              {...register("notes")}
            />
          )}
        </Field>
      </div>

      {/* Honeypot — visually hidden (no off-screen width); real users leave it blank. */}
      <div aria-hidden className="sr-only" tabIndex={-1}>
        <label htmlFor="company-url">Company</label>
        <input id="company-url" type="text" tabIndex={-1} autoComplete="off" {...register("company")} />
      </div>

      {/* SMS consent — two separate, unchecked boxes. Neither is required. */}
      <fieldset className="mt-6 space-y-3 border-t border-mist-200 pt-5">
        <legend className="sr-only">Text message consent (optional)</legend>
        <Consent
          name="consentService"
          register={register}
          text={
            <>
              I agree to receive service-related text messages from {site.name} about my quote request
              — scheduling, appointment confirmations and reminders, property access, service updates,
              and support. Message frequency varies. Message and data rates may apply. Reply STOP to
              opt out or HELP for help. Consent is not a condition of purchase.
            </>
          }
        />
        <Consent
          name="consentPromo"
          register={register}
          text={
            <>
              I agree to receive occasional promotional text messages from {site.name} — special
              offers, seasonal promotions, referral perks, and reminders. Message frequency varies.
              Message and data rates may apply. Reply STOP to opt out or HELP for help. Consent is not
              a condition of purchase.
            </>
          }
        />
      </fieldset>

      {status === "error" && (
        <p role="alert" className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700 ring-1 ring-red-200">
          Something went wrong sending your request. Please try again
          {!site.phone.startsWith("TODO") ? <> or call us at {site.phone}.</> : <>.</>}
        </p>
      )}

      <Button type="submit" size="lg" disabled={submitting} className="mt-6 w-full">
        {submitting ? (
          <>
            <Spinner /> Sending…
          </>
        ) : (
          <>
            Request my free quote <ArrowRightIcon width={20} height={20} />
          </>
        )}
      </Button>

      <p className="mt-4 text-center text-xs leading-relaxed text-ink-soft">
        By submitting, you agree to our{" "}
        <Link href="/privacy-policy" className="font-semibold text-teal-700 underline underline-offset-2">
          Privacy Policy
        </Link>{" "}
        and{" "}
        <Link href="/terms" className="font-semibold text-teal-700 underline underline-offset-2">
          Terms
        </Link>
        . Submitting this form does not create a confirmed booking — we&apos;ll follow up to confirm
        the details.
      </p>
    </form>
  );
}

/* ── Field helpers ───────────────────────────────────────────────────────── */

function inputCls(invalid?: boolean) {
  return `h-12 w-full rounded-xl border bg-paper px-4 text-sm text-ink placeholder:text-placeholder transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-spot-500 ${
    invalid ? "border-red-400 bg-red-50/40" : "border-mist-300 hover:border-teal-600"
  }`;
}

/** Select styling: the text input look plus a custom chevron (native arrow hidden). */
function selectCls(invalid?: boolean) {
  return `${inputCls(invalid)} appearance-none bg-[length:1.1rem] bg-[right_1rem_center] bg-no-repeat pr-10`;
}

const chevronStyle: React.CSSProperties = {
  backgroundImage:
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' fill='none' stroke='%230f4c5c' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
};

function Field({
  label,
  optional,
  error,
  className = "",
  children,
}: {
  label: string;
  optional?: boolean;
  error?: string;
  className?: string;
  children: (id: string, invalid: boolean) => React.ReactNode;
}) {
  const id = useId();
  const invalid = Boolean(error);
  return (
    <div className={`flex flex-col ${className}`}>
      <label htmlFor={id} className="mb-1.5 text-sm font-semibold text-teal-800">
        {label}
        {optional && <span className="ml-1 font-normal text-ink-soft">(optional)</span>}
      </label>
      {children(id, invalid)}
      {error && (
        <span role="alert" className="mt-1.5 text-xs font-medium text-red-600">
          {error}
        </span>
      )}
    </div>
  );
}

function Consent({
  name,
  text,
  register,
}: {
  name: "consentService" | "consentPromo";
  text: React.ReactNode;
  register: ReturnType<typeof useForm<QuoteInput>>["register"];
}) {
  const id = useId();
  return (
    <div className="flex gap-3">
      <input
        id={id}
        type="checkbox"
        className="mt-1 h-5 w-5 shrink-0 cursor-pointer rounded border-mist-300 accent-spot-500"
        {...register(name)}
      />
      <label htmlFor={id} className="cursor-pointer text-xs leading-relaxed text-ink-soft">
        {text}
      </label>
    </div>
  );
}

function Spinner() {
  return (
    <svg className="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" opacity="0.25" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
