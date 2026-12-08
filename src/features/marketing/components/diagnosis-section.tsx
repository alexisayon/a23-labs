"use client";

import { homeExtras } from "@/features/marketing/content/home-extras";
import { Container } from "@/features/marketing/components/container";
import { CtaLink } from "@/features/marketing/components/cta";
import { useLocale } from "@/features/marketing/components/locale-provider";
import { SectionHeading } from "@/features/marketing/components/section-heading";
import { hrefFor } from "@/features/marketing/i18n/config";
import { track } from "@/features/marketing/analytics/track";

export function DiagnosisSection() {
  const { locale } = useLocale();
  const copy = homeExtras[locale].diagnosis;
  const booking = process.env.NEXT_PUBLIC_BOOKING_URL?.trim();

  const href = booking
    ? booking
    : `${hrefFor(locale, "home", { hash: "contact", query: { tipo: "diagnostico" } })}`;

  return (
    <section
      id="diagnosis"
      aria-labelledby="diagnosis-title"
      className="a23-flow-in scroll-mt-24 border-t border-[var(--a23-line)] py-24 lg:py-32"
    >
      <Container>
        <SectionHeading
          index={copy.index}
          title={copy.title}
          id="diagnosis-title"
        >
          <p>{copy.body}</p>
        </SectionHeading>
        <ul className="mt-12 grid gap-6 border-t border-[var(--a23-line)] pt-10 md:grid-cols-3">
          {copy.points.map((point) => (
            <li
              key={point}
              className="border-l-2 border-[#F26A38] pl-4 text-base leading-relaxed text-[var(--a23-muted)]"
            >
              {point}
            </li>
          ))}
        </ul>
        <div className="mt-12">
          {booking ? (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="a23-display inline-flex min-h-11 items-center justify-center gap-3 bg-[#F26A38] px-5 text-[0.95rem] tracking-[-0.03em] text-[#151515] transition-colors hover:bg-[#F3F0E8]"
              onClick={() => track("cta_click", { location: "diagnosis" })}
            >
              {copy.cta}
              <span aria-hidden="true" className="h-px w-6 bg-current" />
            </a>
          ) : (
            <CtaLink
              href={href}
              onClick={() => track("cta_click", { location: "diagnosis" })}
            >
              {copy.cta}
            </CtaLink>
          )}
        </div>
      </Container>
    </section>
  );
}
