import { cookies, headers } from "next/headers";
import Link from "next/link";

import { getContactChannels } from "@/features/marketing/contact-config";
import { homeExtras } from "@/features/marketing/content/home-extras";
import {
  defaultLocale,
  detectLocaleFromHeader,
  localeCookieName,
} from "@/features/marketing/i18n/config";
import { isLocale, type Locale } from "@/features/marketing/localizations";

async function resolveNotFoundLocale(): Promise<Locale> {
  const jar = await cookies();
  const fromCookie = jar.get(localeCookieName)?.value;
  if (isLocale(fromCookie)) return fromCookie;

  const headerStore = await headers();
  return detectLocaleFromHeader(headerStore.get("accept-language")) ?? defaultLocale;
}

export default async function NotFound() {
  const locale = await resolveNotFoundLocale();
  const copy = homeExtras[locale].notFound;
  const channels = getContactChannels();
  const homeHref = `/${locale}`;
  const contactHref = `/${locale}#contact`;

  return (
    <main className="a23-site flex min-h-svh flex-col items-start justify-center px-[var(--a23-page-gutter,1.25rem)] py-24">
      <p className="a23-caption text-[#F26A38]">404</p>
      <h1 className="a23-display mt-4 text-[clamp(2.4rem,6vw,4.5rem)] tracking-[-0.045em]">
        {copy.title}
      </h1>
      <p className="mt-5 max-w-md text-lg text-[var(--a23-muted)]">{copy.body}</p>
      <div className="mt-10 flex flex-wrap gap-4">
        <Link
          href={homeHref}
          className="inline-flex min-h-11 items-center bg-[#F26A38] px-5 text-[#151515]"
        >
          {copy.home}
        </Link>
        <Link
          href={contactHref}
          className="inline-flex min-h-11 items-center border border-[#F3F0E8]/45 px-5 text-[#F3F0E8]"
        >
          {copy.contact}
        </Link>
        {channels.whatsappHref ? (
          <a
            href={channels.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center text-[#F26A38] underline underline-offset-4"
          >
            WhatsApp
          </a>
        ) : null}
        {channels.emailHref ? (
          <a
            href={channels.emailHref}
            className="inline-flex min-h-11 items-center text-[#F26A38] underline underline-offset-4"
          >
            {channels.email}
          </a>
        ) : null}
      </div>
    </main>
  );
}
