// What a parent receives after they send a booking: one email and one WhatsApp message.
// Both thank them, repeat what they filled in, point to the trial pass purchase link (trial bookings only)
// and tell them how to speak to the team. Server only.
import { kindLabel, type Booking } from "@/lib/booking";
import { TRIAL_PASS_URL } from "@/content/site";
import { contact } from "@/content/site";

const SPEAK_URL = `https://wa.me/${contact.whatsappIntl}`;

// The purchase link is only offered for trial bookings, and only once MADDspace has supplied it.
export function purchaseUrlFor(b: Booking): string | null {
  // MADDspace's HitPay trial pass link; TRIAL_PASS_URL in the environment replaces it without a code change
  const url = process.env.TRIAL_PASS_URL?.trim() || TRIAL_PASS_URL;
  return b.kind === "trial" && url && /^https:\/\//.test(url) ? url : null;
}

const first = (name: string) => name.trim().split(/\s+/)[0] || "there";

// The fields they filled in, in the order they appear in the messages. Empty ones are left out.
export function bookingLines(b: Booking): [string, string][] {
  const when = [b.day, b.time].filter(Boolean).join(", ");
  const rows: [string, string][] = [
    ["Request", kindLabel[b.kind]],
    [b.kind === "consultation" ? "Level" : "Class", b.programme],
    ["When", when],
    ["Where", b.location],
    ["Ages", b.ages],
    ["Parent", b.parentName],
    ["Phone", b.phone],
    ["Email", b.email],
    ["Child", b.childName],
    ["Age", b.childAge],
    ["Message", b.message],
  ];
  return rows.filter(([, v]) => v);
}

function intro(b: Booking) {
  if (b.kind === "waitlist") return "Thank you for your interest in MADDspace. You are on the waitlist for the class below, and our team will contact you as soon as a place opens.";
  if (b.kind === "audition") return "Thank you for your interest in the MADD Entertainment artiste programme. We have received your application and our team will contact you about the next steps.";
  if (b.kind === "consultation") return "Thank you for your interest in The DSA Academy by MADDspace. We have received your request for a free DSA consultation and our team will contact you to arrange it.";
  if (b.kind === "enquiry") return "Thank you for your interest in MADDspace. We have received your enquiry and our team will contact you shortly.";
  return "Thank you for your interest in MADDspace. We have received your trial class request.";
}

function nextStep(b: Booking, purchaseUrl: string | null) {
  if (b.kind !== "trial") return "";
  return purchaseUrl ? "Next step: purchase your trial pass to secure your slot." : "Next step: our team will send you the link to purchase your trial pass.";
}

// ── WhatsApp ────────────────────────────────────────────────────────────────────────────────────────
export function whatsappText(b: Booking, purchaseUrl: string | null) {
  const lines = bookingLines(b).map(([k, v]) => `• ${k}: ${v}`).join("\n");
  const parts = [`Hi ${first(b.parentName)}, ${intro(b).replace(/^Thank you/, "thank you")}`, `*Your details*\n${lines}`];
  const step = nextStep(b, purchaseUrl);
  if (step) parts.push(purchaseUrl ? `*${step}*\n${purchaseUrl}` : step);
  parts.push("Have a question? Just reply to this message to speak to us.");
  return parts.join("\n\n");
}

// Singapore numbers arrive as 8 digits; WhatsApp needs the country code and digits only.
export function whatsappNumber(phone: string) {
  const digits = phone.replace(/\D/g, "");
  return digits.length === 8 ? `65${digits}` : digits;
}

// Sends the WhatsApp message through MADDspace's WAPI account. The endpoint, token and field names come from
// environment variables so the same code works whichever "send text message" endpoint their plan exposes.
// Returns "sent", "off" (not configured) or "failed". It never throws: a booking must not fail because of it.
export async function sendWhatsApp(b: Booking, purchaseUrl: string | null): Promise<"sent" | "off" | "failed"> {
  const url = process.env.WAPI_URL?.trim();
  const token = process.env.WAPI_TOKEN?.trim();
  if (!url || !token) return "off";
  const toField = process.env.WAPI_TO_FIELD?.trim() || "to";
  const textField = process.env.WAPI_TEXT_FIELD?.trim() || "body";
  const scheme = process.env.WAPI_AUTH_SCHEME?.trim() ?? "Bearer";
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json", Authorization: scheme ? `${scheme} ${token}` : token },
      body: JSON.stringify({ [toField]: whatsappNumber(b.phone), [textField]: whatsappText(b, purchaseUrl) }),
      signal: AbortSignal.timeout(8_000),
    });
    if (!res.ok) throw new Error(`WAPI responded ${res.status}`);
    return "sent";
  } catch (err) {
    console.error("book-trial: WhatsApp message not sent", err);
    return "failed";
  }
}

// ── Email ───────────────────────────────────────────────────────────────────────────────────────────
// Built here, sent by the Google Apps Script that also writes the sheet row (from MADDspace's own Google account).
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function confirmationEmail(b: Booking, purchaseUrl: string | null) {
  const subject = b.kind === "trial" ? "We've received your MADDspace trial request" : b.kind === "waitlist" ? "You're on the MADDspace waitlist" : b.kind === "audition" ? "We've received your artiste programme application" : b.kind === "enquiry" ? "We've received your MADDspace enquiry" : "We've received your DSA consultation request";
  const rows = bookingLines(b);
  const step = nextStep(b, purchaseUrl);
  const button = (href: string, label: string, primary: boolean) =>
    `<a href="${esc(href)}" style="display:inline-block;margin:0 8px 8px 0;padding:13px 22px;font-size:15px;font-weight:600;text-decoration:none;${primary ? "background:#22d3d3;color:#041012;" : "background:#ffffff;color:#0b0d10;border:1px solid #0b0d10;"}">${esc(label)}</a>`;
  const html = `<!doctype html><html><body style="margin:0;background:#f3f4f6;font-family:Arial,Helvetica,sans-serif;color:#0b0d10;">
<div style="max-width:560px;margin:0 auto;padding:24px 16px;">
  <div style="background:#0b0d10;padding:22px 28px;color:#ffffff;font-size:20px;font-weight:700;letter-spacing:-0.01em;">MADDspace</div>
  <div style="background:#ffffff;padding:28px;">
    <p style="margin:0 0 14px;font-size:16px;">Hi ${esc(first(b.parentName))},</p>
    <p style="margin:0 0 20px;font-size:15px;line-height:1.6;">${esc(intro(b))}</p>
    <table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse;font-size:14px;">
      ${rows.map(([k, v]) => `<tr><td style="padding:8px 12px 8px 0;border-top:1px solid #e5e7eb;color:#6b7280;white-space:nowrap;vertical-align:top;">${esc(k)}</td><td style="padding:8px 0;border-top:1px solid #e5e7eb;">${esc(v)}</td></tr>`).join("\n      ")}
    </table>
    ${step ? `<p style="margin:24px 0 14px;font-size:15px;line-height:1.6;font-weight:600;">${esc(step)}</p>` : `<div style="height:24px"></div>`}
    <div>${purchaseUrl ? button(purchaseUrl, "Purchase your trial pass", true) : ""}${button(SPEAK_URL, "Speak to us on WhatsApp", !purchaseUrl)}</div>
    <p style="margin:18px 0 0;font-size:13px;line-height:1.6;color:#6b7280;">Have a question? Reply to this email, WhatsApp us at ${esc(contact.whatsapp)}, or write to ${esc(contact.email)}.</p>
  </div>
  <p style="margin:14px 0 0;font-size:12px;color:#6b7280;text-align:center;">MADDspace · School of Music, Art, Drama &amp; Dance</p>
</div></body></html>`;
  const text = [`Hi ${first(b.parentName)},`, intro(b), rows.map(([k, v]) => `${k}: ${v}`).join("\n"), step && (purchaseUrl ? `${step}\n${purchaseUrl}` : step), `Speak to us on WhatsApp: ${SPEAK_URL}`].filter(Boolean).join("\n\n");
  return { to: b.email, subject, html, text, replyTo: contact.email };
}
