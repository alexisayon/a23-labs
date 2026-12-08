"use client";

import { track } from "@/features/marketing/analytics/track";
import { Container } from "@/features/marketing/components/container";
import { CtaLink } from "@/features/marketing/components/cta";
import { useLocale } from "@/features/marketing/components/locale-provider";
import { SystemFigure } from "@/features/marketing/components/system-figure";
import { hrefFor } from "@/features/marketing/i18n/config";

export function Hero() {
  const { locale, copy } = useLocale();
  const headlineText = copy.hero.headline.join(" ");
  const home = hrefFor(locale, "home");

  return (
    <section id="top" className="flex min-h-[calc(100svh-4rem)] flex-col">
      <Container className="grid flex-1 items-center gap-10 py-10 lg:grid-cols-12 lg:gap-8 lg:py-12">
        <div className="lg:col-span-7">
          <p className="a23-caption">{copy.hero.eyebrow}</p>
          <h1
            className="a23-display mt-5 text-[clamp(3.25rem,7.2vw,7.6rem)] tracking-[-0.055em]"
            aria-label={headlineText}
          >
            {copy.hero.headline.map((line, index) => (
              <span
                className="a23-mask"
                key={`${line}-${index}`}
                aria-hidden="true"
              >
                <span className={index === 1 ? "text-[#F26A38]" : undefined}>
                  {line}
                </span>
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-[var(--a23-muted)]">
            {copy.hero.description}
          </p>
          <p className="mt-4 max-w-md border-l-2 border-[#F26A38] pl-4 text-base leading-relaxed text-[#F3F0E8]">
            {copy.hero.highlight}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <CtaLink
              href={`${home}#contact`}
              onClick={() => track("cta_click", { location: "hero_primary" })}
            >
              {copy.hero.primary}
            </CtaLink>
            <CtaLink
              href={`${home}#work`}
              variant="secondary"
              onClick={() => track("cta_click", { location: "hero_secondary" })}
            >
              {copy.hero.secondary}
            </CtaLink>
          </div>
        </div>
        <figure className="flex h-[280px] flex-col sm:h-[380px] lg:col-span-5 lg:h-[min(68vh,640px)]">
          <SystemFigure />
          <figcaption className="sr-only">{copy.hero.figure}</figcaption>
        </figure>
      </Container>
      <Container className="pb-6">
        <div className="flex flex-col gap-3 border-t border-[var(--a23-line)] py-4 sm:flex-row sm:items-center sm:justify-between">
          <ul className="a23-caption flex flex-wrap gap-x-4 gap-y-2">
            {copy.hero.disciplines.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="a23-caption text-[#F3F0E8]">{copy.hero.secondaryLine}</p>
        </div>
      </Container>
    </section>
  );
}
