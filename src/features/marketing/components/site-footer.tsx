"use client";

import Link from "next/link";

import { track } from "@/features/marketing/analytics/track";
import { getContactChannels } from "@/features/marketing/contact-config";
import { Container } from "@/features/marketing/components/container";
import { useLocale } from "@/features/marketing/components/locale-provider";
import { Monogram } from "@/features/marketing/components/monogram";
import { hrefFor } from "@/features/marketing/i18n/config";

export function SiteFooter() {
  const { locale, copy } = useLocale();
  const year = new Date().getFullYear();
  const channels = getContactChannels();
  const home = hrefFor(locale, "home");

  return (
    <footer className="border-t border-[var(--a23-line)]">
      <Container className="grid gap-12 py-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Link href={home} className="inline-flex items-center gap-3">
            <Monogram className="size-8 text-[#F3F0E8]" />
            <span className="a23-display text-xl lowercase tracking-[-0.05em]">
              {copy.brand.name}
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-[var(--a23-muted)]">
            {copy.brand.tagline}
          </p>
        </div>
        <nav className="lg:col-span-3" aria-label={copy.a11y.footerNav}>
          <ul className="grid gap-3">
            {copy.nav.items.map((item) => (
              <li key={item.href}>
                <a
                  href={`${home}${item.href}`}
                  className="inline-flex min-h-11 items-center text-[#F3F0E8] transition-colors hover:text-[#F26A38]"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <Link
                href={hrefFor(locale, "rescue")}
                className="inline-flex min-h-11 items-center text-[#F3F0E8] transition-colors hover:text-[#F26A38]"
              >
                {locale === "es" ? "Rescate de software" : "Software rescue"}
              </Link>
            </li>
            <li>
              <Link
                href={hrefFor(locale, "redesign")}
                className="inline-flex min-h-11 items-center text-[#F3F0E8] transition-colors hover:text-[#F26A38]"
              >
                {locale === "es" ? "Rediseño" : "Redesign"}
              </Link>
            </li>
          </ul>
        </nav>
        <div className="lg:col-span-5">
          <p className="a23-caption">{copy.footer.inquiries}</p>
          <a
            href={`${home}#contact`}
            className="mt-3 inline-flex min-h-11 items-center text-[#F3F0E8] transition-colors hover:text-[#F26A38]"
            onClick={() => track("cta_click", { location: "footer" })}
          >
            {copy.footer.start}
          </a>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-[var(--a23-muted)]">
            {copy.footer.note}
          </p>
          <ul className="mt-6 grid gap-2">
            {channels.emailHref ? (
              <li>
                <a
                  href={channels.emailHref}
                  className="inline-flex min-h-11 items-center text-sm text-[var(--a23-muted)] underline decoration-[#F3F0E8]/30 underline-offset-4 transition-colors hover:text-[#F3F0E8]"
                  onClick={() =>
                    track("contact_channel_click", {
                      channel: "email",
                      location: "footer",
                    })
                  }
                >
                  {copy.footer.email}: {channels.email}
                </a>
              </li>
            ) : null}
            {channels.whatsappHref ? (
              <li>
                <a
                  href={channels.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center text-sm text-[var(--a23-muted)] underline decoration-[#F3F0E8]/30 underline-offset-4 transition-colors hover:text-[#F3F0E8]"
                  onClick={() =>
                    track("contact_channel_click", {
                      channel: "whatsapp",
                      location: "footer",
                    })
                  }
                >
                  {copy.footer.whatsapp}
                  <span className="sr-only"> ({copy.a11y.opensNewTab})</span>
                </a>
              </li>
            ) : null}
            <li>
              <Link
                href={hrefFor(locale, "privacy")}
                className="inline-flex min-h-11 items-center text-sm text-[var(--a23-muted)] underline decoration-[#F3F0E8]/30 underline-offset-4 transition-colors hover:text-[#F3F0E8]"
              >
                {copy.footer.privacy}
              </Link>
            </li>
            <li>
              <Link
                href="/login"
                className="inline-flex min-h-11 items-center text-sm text-[var(--a23-muted)] underline decoration-[#F3F0E8]/30 underline-offset-4 transition-colors hover:text-[#F3F0E8]"
              >
                {copy.footer.login}
              </Link>
            </li>
          </ul>
        </div>
      </Container>
      <Container className="border-t border-[var(--a23-line)] py-4">
        <p className="a23-caption">© {year} A23 Labs</p>
      </Container>
    </footer>
  );
}
