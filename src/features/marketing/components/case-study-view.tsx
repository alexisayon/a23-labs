import Image from "next/image";
import Link from "next/link";

import { Container } from "@/features/marketing/components/container";
import type { CaseStudy } from "@/features/marketing/content/case-studies";
import { homeExtras } from "@/features/marketing/content/home-extras";
import { hrefFor } from "@/features/marketing/i18n/config";
import type { Locale } from "@/features/marketing/localizations";

export function CaseStudyView({
  locale,
  study,
}: {
  locale: Locale;
  study: CaseStudy;
}) {
  const filters = homeExtras[locale].workFilters;
  const typeLabel =
    study.type === "nuevo"
      ? filters.nuevo
      : study.type === "rescate"
        ? filters.rescate
        : filters.rediseno;

  const labels =
    locale === "es"
      ? {
          problem: "Problema",
          decisions: "Decisiones",
          result: "Resultado",
          visit: `Visitar ${study.title.es} ↗`,
          back: "Volver al trabajo",
        }
      : {
          problem: "Problem",
          decisions: "Decisions",
          result: "Result",
          visit: `Visit ${study.title.en} ↗`,
          back: "Back to work",
        };

  return (
    <main id="main" className="flex-1">
      <Container className="py-20 lg:py-28">
        <p className="a23-caption text-[#F26A38]">{typeLabel}</p>
        <h1 className="a23-display mt-4 text-[clamp(2.4rem,5vw,4.2rem)] tracking-[-0.045em]">
          {study.title[locale]}
        </h1>
        {study.summary?.[locale] ? (
          <p className="mt-6 max-w-2xl text-lg text-[var(--a23-muted)]">
            {study.summary[locale]}
          </p>
        ) : null}
        {study.stack ? <p className="a23-caption mt-6">{study.stack}</p> : null}

        {study.problem?.[locale] ? (
          <section className="mt-16 border-t border-[var(--a23-line)] pt-10">
            <h2 className="a23-display text-3xl tracking-[-0.03em]">
              {labels.problem}
            </h2>
            <p className="mt-4 max-w-2xl text-[var(--a23-muted)]">
              {study.problem[locale]}
            </p>
          </section>
        ) : null}
        {study.decisions?.[locale] ? (
          <section className="mt-12 border-t border-[var(--a23-line)] pt-10">
            <h2 className="a23-display text-3xl tracking-[-0.03em]">
              {labels.decisions}
            </h2>
            <p className="mt-4 max-w-2xl text-[var(--a23-muted)]">
              {study.decisions[locale]}
            </p>
          </section>
        ) : null}
        {study.result?.[locale] ? (
          <section className="mt-12 border-t border-[var(--a23-line)] pt-10">
            <h2 className="a23-display text-3xl tracking-[-0.03em]">
              {labels.result}
            </h2>
            <p className="mt-4 max-w-2xl text-[var(--a23-muted)]">
              {study.result[locale]}
            </p>
          </section>
        ) : null}

        {study.gallery?.length ? (
          <section className="mt-12 grid gap-6 border-t border-[var(--a23-line)] pt-10">
            {study.gallery.map((image) => (
              <Image
                key={image.src}
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                className="border border-[var(--a23-line)]"
              />
            ))}
          </section>
        ) : null}

        <div className="mt-14 flex flex-wrap gap-4">
          {study.externalUrl ? (
            <a
              href={study.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center text-[#F26A38] underline underline-offset-4"
            >
              {labels.visit}
            </a>
          ) : null}
          <Link
            href={hrefFor(locale, "home", { hash: "work" })}
            className="inline-flex min-h-11 items-center text-[var(--a23-muted)] underline underline-offset-4"
          >
            {labels.back}
          </Link>
        </div>
      </Container>
    </main>
  );
}
