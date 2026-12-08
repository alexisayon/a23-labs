/**
 * Public contact channels for the marketing site.
 * Only NEXT_PUBLIC_* values are available in client components.
 *
 * TODO: set NEXT_PUBLIC_CONTACT_EMAIL and NEXT_PUBLIC_WHATSAPP_URL in env
 * when the studio confirms the public WhatsApp / inbox addresses.
 */
export function getContactChannels() {
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "";
  const whatsapp = process.env.NEXT_PUBLIC_WHATSAPP_URL?.trim() || "";

  return {
    email,
    whatsapp,
    emailHref: email ? `mailto:${email}` : null,
    whatsappHref: whatsapp || null,
  };
}
