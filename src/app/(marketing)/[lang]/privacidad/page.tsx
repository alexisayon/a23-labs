"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import { use } from "react";

import { Container } from "@/features/marketing/components/container";
import { useLocale } from "@/features/marketing/components/locale-provider";
import { hrefFor } from "@/features/marketing/i18n/config";

export default function PrivacyPageEs({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = use(params);
  const { locale, copy } = useLocale();
  if (lang !== "es") notFound();

  return (
    <main id="main" className="flex-1 border-t border-[var(--a23-line)]">
      <Container className="max-w-3xl py-20 lg:py-28">
        <p className="a23-caption">A23 Labs</p>
        <h1 className="a23-display mt-4 text-[clamp(2.4rem,5vw,4rem)] tracking-[-0.045em]">
          {copy.privacy.title}
        </h1>
        <p className="mt-4 text-sm text-[var(--a23-muted)]">{copy.privacy.updated}</p>
        <div className="mt-10 grid gap-6 text-lg leading-relaxed text-[var(--a23-muted)]">
          {copy.privacy.body.map((paragraph) => (
            <p key={paragraph.slice(0, 48)}>{paragraph}</p>
          ))}
        </div>
        <Link
          href={hrefFor(locale, "home", { hash: "contact" })}
          className="mt-12 inline-flex min-h-11 items-center text-[#F26A38] underline decoration-[#F26A38]/40 underline-offset-4"
        >
          {copy.footer.start}
        </Link>
      </Container>
    </main>
  );
}
