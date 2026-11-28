import { NextResponse } from "next/server";
import { quoteSchema } from "@/lib/quote";
import { getService } from "@/data/services";
import { sendLeadEmail, row } from "@/lib/email";
import { guardForm } from "@/lib/api-guard";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const blocked = guardForm(request, "quote");
  if (blocked) return blocked;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const parsed = quoteSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "validation", issues: parsed.error.flatten().fieldErrors },
      { status: 422 },
    );
  }

  const d = parsed.data;

  // Honeypot: a filled "company" field means a bot. Silently accept, drop it.
  if (d.company) {
    return NextResponse.json({ ok: true });
  }

  const name = [d.firstName, d.lastName].filter(Boolean).join(" ");
  const serviceLabel =
    d.service === "not-sure" ? "Not sure yet" : (getService(d.service)?.name ?? d.service);
  const subject = `New quote request — ${name} (${d.city || d.zip})`;

  const html = `
  <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto">
    <h2 style="color:#0f4c5c">New Quote Request</h2>
    <table style="border-collapse:collapse;width:100%;background:#f0f7f8;border-radius:12px;overflow:hidden">
      ${row("Name", name)}
      ${row("Phone", d.phone)}
      ${row("Email", d.email)}
      ${row("ZIP", d.zip)}
      ${row("City", d.city)}
      ${row("Cleaning type", serviceLabel)}
      ${row("Bedrooms", d.bedrooms)}
      ${row("Bathrooms", d.bathrooms)}
      ${row("Square feet", d.squareFeet)}
      ${row("Frequency", d.frequency)}
      ${row("Preferred date", d.preferredDate)}
      ${row("Notes", d.notes)}
      ${row("SMS — service consent", d.consentService)}
      ${row("SMS — promotional consent", d.consentPromo)}
    </table>
    <h3 style="color:#0f4c5c;font-size:13px;margin-top:20px">Attribution</h3>
    <table style="border-collapse:collapse;width:100%">
      ${row("Source", d.utmSource)}
      ${row("Medium", d.utmMedium)}
      ${row("Campaign", d.utmCampaign)}
      ${row("Content", d.utmContent)}
      ${row("Term", d.utmTerm)}
      ${row("Referrer", d.referrer)}
    </table>
  </div>`;

  const text = [
    `Name: ${name}`,
    `Phone: ${d.phone}`,
    `Email: ${d.email}`,
    `ZIP: ${d.zip}`,
    `City: ${d.city}`,
    `Cleaning type: ${serviceLabel}`,
    `Bedrooms: ${d.bedrooms}  Bathrooms: ${d.bathrooms}  SqFt: ${d.squareFeet}`,
    `Frequency: ${d.frequency || ""}`,
    `Preferred date: ${d.preferredDate || ""}`,
    `Notes: ${d.notes ?? ""}`,
    `SMS service consent: ${d.consentService ? "Yes" : "No"}`,
    `SMS promotional consent: ${d.consentPromo ? "Yes" : "No"}`,
    `UTM: ${d.utmSource}/${d.utmMedium}/${d.utmCampaign} ref=${d.referrer}`,
  ].join("\n");

  const result = await sendLeadEmail({ subject, html, text, replyTo: d.email });
  if (!result.ok) {
    return NextResponse.json({ ok: false, error: "send_failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
