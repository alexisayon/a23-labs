"use server";

import { Resend } from "resend";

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

  if (parsed.data.company_website.trim().length > 0) {
    return { ok: true };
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
    "",
    parsed.data.message,
    "",
    submittedAt,
  ].join("\n");
  const html = `<p><strong>Nombre:</strong> ${escapeHtml(parsed.data.name)}</p>
<p><strong>Correo:</strong> ${escapeHtml(parsed.data.email)}</p>
<p><strong>Trabajo:</strong> ${escapeHtml(interest)}</p>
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
  } catch {
    return { ok: false, error: copy.form.sendFailed };
  }

  return { ok: true };
}
