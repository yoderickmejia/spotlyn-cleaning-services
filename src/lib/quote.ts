import { z } from "zod";
import { serviceSlugs } from "@/data/services";

/** Cleaning-type values for the select: the service slugs plus a "not sure" catch-all. */
export const SERVICE_IDS = [...serviceSlugs, "not-sure"] as [string, ...string[]];

/** Option lists shown in the quote form selects. */
export const frequencies = ["One-time", "Weekly", "Bi-weekly", "Monthly"] as const;
export const bedroomOptions = ["Studio", "1", "2", "3", "4", "5", "6+"] as const;
export const bathroomOptions = ["1", "1.5", "2", "2.5", "3", "3.5", "4+"] as const;

const phoneRegex = /^[\d\s()+\-.]{7,20}$/;
const zipRegex = /^\d{5}(-\d{4})?$/;

/**
 * Shared Zod schema for the Get A Quote form.
 * Used client-side (react-hook-form resolver) and server-side (/api/quote).
 */
export const quoteSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(2, "Please enter your first name.")
    .max(60, "That name is a little too long."),
  lastName: z.string().trim().max(60, "That name is a little too long.").optional().default(""),
  phone: z
    .string()
    .trim()
    .regex(phoneRegex, "Enter a valid phone number."),
  email: z
    .string()
    .trim()
    .email("Enter a valid email address.")
    .max(120, "That email is a little too long."),
  zip: z
    .string()
    .trim()
    .regex(zipRegex, "Enter a valid US ZIP code."),
  city: z.string().trim().min(1, "Please select your city."),
  service: z.enum(SERVICE_IDS, {
    errorMap: () => ({ message: "Please choose a cleaning type." }),
  }),
  bedrooms: z.string().min(1, "Required."),
  bathrooms: z.string().min(1, "Required."),
  squareFeet: z.string().trim().max(10, "That seems too long.").optional().default(""),
  frequency: z.union([z.enum(frequencies), z.literal("")]).optional().default(""),
  preferredDate: z.string().trim().max(40).optional().default(""),
  notes: z.string().trim().max(1000, "Please keep notes under 1000 characters.").optional().or(z.literal("")),

  // SMS consent — two separate, unchecked boxes. Neither is required to submit.
  consentService: z.boolean().optional().default(false),
  consentPromo: z.boolean().optional().default(false),

  // Attribution (hidden, filled from the URL).
  utmSource: z.string().optional().default(""),
  utmMedium: z.string().optional().default(""),
  utmCampaign: z.string().optional().default(""),
  utmContent: z.string().optional().default(""),
  utmTerm: z.string().optional().default(""),
  referrer: z.string().optional().default(""),

  // Honeypot — must stay empty (real users never see it).
  company: z.string().max(0, "Unexpected value.").optional().default(""),
});

export type QuoteInput = z.input<typeof quoteSchema>;
export type QuoteData = z.output<typeof quoteSchema>;
