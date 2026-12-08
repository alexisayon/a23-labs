"use server";

import { headers } from "next/headers";
import { Resend } from "resend";

import { consumeRateLimit } from "@/features/marketing/lib/rate-limit";
import { verifyTurnstileToken } from "@/features/marketing/lib/turnstile";
import {
  isLocale,
  localizations,
  type Locale,
} from "@/features/marketing/localizations";
import {
  createInquirySchema,
  type InquiryFormValues,
} from "@/features/marketing/types/schemas";

export type InquiryActionResult =
  | { ok: true }
  | { ok: false; error: string };

const defaultFrom = "A23 Labs <inquiries@a23labs.app>";

function inboxAddress(value: string | undefined) {
  const email = value?.trim() ?? "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return null;
  return email;
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

async function notifyWebhook(payload: Record<string, unknown>) {
  const url = process.env.CONTACT_NOTIFY_WEBHOOK_URL?.trim();
  if (!url) return;
  try {
    await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    });
  } catch {
    console.warn("CONTACT_NOTIFY_WEBHOOK_URL notify failed.");
  }
}

async function sendVisitorConfirmation(opts: {
  resend: Resend;
  from: string;
  to: string;
  locale: Locale;
  name: string;
}) {
  // Uses existing Resend setup — no new mail vendor.
  const copy = localizations[opts.locale];
  const isEs = opts.locale === "es";
  const subject = isEs
    ? "Recibimos tu consulta · A23 Labs"
    : "We received your inquiry · A23 Labs";
  const greeting = isEs ? `Hola ${opts.name},` : `Hi ${opts.name},`;
  const received = isEs
    ? "Recibimos tu mensaje."
    : "We received your message.";
  const text = `${greeting}\n\n${received} ${copy.contact.replyExpectation}.\n\n— A23 Labs`;

  try {
    await opts.resend.emails.send({
      from: opts.from,
      to: [opts.to],
      subject,
      text,
    });
  } catch {
    // Confirmation is best-effort; do not fail the inquiry.
    console.warn("Visitor confirmation email failed.");
  }
}

export async function submitInquiryAction(
  input: InquiryFormValues,
  locale: Locale,
): Promise<InquiryActionResult> {
  const copy = localizations[isLocale(locale) ? locale : "es"];
  const parsed = createInquirySchema(copy.form.errors).safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? copy.form.errors.check,
    };
  }

  // Honeypot — pretend success.
  if (parsed.data.company_website.trim().length > 0) {
    return { ok: true };
  }

  const headerStore = await headers();
  const ip =
    headerStore.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    headerStore.get("x-real-ip") ||
    "unknown";

  const limited = consumeRateLimit(`inquiry:${ip}`, 5, 60 * 60 * 1000);
  if (!limited.ok) {
    return { ok: false, error: copy.form.sendFailed };
  }

  const turnstileConfigured = Boolean(
    process.env.TURNSTILE_SECRET_KEY?.trim() &&
      process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim(),
  );
  if (turnstileConfigured) {
    const ok = await verifyTurnstileToken(
      parsed.data.turnstileToken ?? "",
      ip,
    );
    if (!ok) {
      return { ok: false, error: copy.form.errors.check };
    }
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const inbox = inboxAddress(process.env.CONTACT_INBOX);
  const from = process.env.CONTACT_FROM?.trim() || defaultFrom;
  if (!apiKey || !inbox) {
    console.warn(
      "Project inquiry was not delivered: RESEND_API_KEY or CONTACT_INBOX is unset.",
    );
    return { ok: false, error: copy.form.deliveryClosed };
  }

  const interest =
    copy.form.interests.find((item) => item.value === parsed.data.interest)
      ?.label ?? parsed.data.interest;
  const submittedAt = new Date().toISOString();
  const text = [
    `Nombre: ${parsed.data.name}`,
    `Correo: ${parsed.data.email}`,
    `Trabajo: ${interest}`,
    `Presupuesto: ${parsed.data.budget || "—"}`,
    `Plazo: ${parsed.data.timeline || "—"}`,
    "",
    parsed.data.message,
    "",
    submittedAt,
  ].join("\n");
  const html = `<p><strong>Nombre:</strong> ${escapeHtml(parsed.data.name)}</p>
<p><strong>Correo:</strong> ${escapeHtml(parsed.data.email)}</p>
<p><strong>Trabajo:</strong> ${escapeHtml(interest)}</p>
<p><strong>Presupuesto:</strong> ${escapeHtml(parsed.data.budget || "—")}</p>
<p><strong>Plazo:</strong> ${escapeHtml(parsed.data.timeline || "—")}</p>
<p>${escapeHtml(parsed.data.message).replaceAll("\n", "<br />")}</p>
<p>${escapeHtml(submittedAt)}</p>`;

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to: [inbox],
      replyTo: parsed.data.email,
      subject: `A23 Labs · ${parsed.data.name}`,
      text,
      html,
    });

    if (error) {
      console.warn("Project inquiry was not delivered.", error.name);
      return { ok: false, error: copy.form.sendFailed };
    }

    await notifyWebhook({
      type: "a23.inquiry",
      name: parsed.data.name,
      email: parsed.data.email,
      interest: parsed.data.interest,
      budget: parsed.data.budget || null,
      timeline: parsed.data.timeline || null,
      locale,
      at: submittedAt,
    });

    await sendVisitorConfirmation({
      resend,
      from,
      to: parsed.data.email,
      locale: isLocale(locale) ? locale : "es",
      name: parsed.data.name,
    });
  } catch {
    return { ok: false, error: copy.form.sendFailed };
  }

  return { ok: true };
}
