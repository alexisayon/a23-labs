"use client";

import { homeExtras } from "@/features/marketing/content/home-extras";
import { Container } from "@/features/marketing/components/container";
import { useLocale } from "@/features/marketing/components/locale-provider";
import { SectionHeading } from "@/features/marketing/components/section-heading";

export function PricingSection() {
  const { locale } = useLocale();
  const copy = homeExtras[locale].pricing;
  if (copy.packages.length === 0) return null;

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-title"
      className="a23-flow-in scroll-mt-24 border-t border-[var(--a23-line)] py-24 lg:py-32"
    >
      <Container>
        <SectionHeading
          index={copy.index}
          title={copy.title}
          id="pricing-title"
        >
          <p>{copy.intro}</p>
        </SectionHeading>
        <ul className="mt-14 grid gap-8 border-t border-[var(--a23-line)] pt-10 md:grid-cols-3">
          {copy.packages.map((pack) => (
            <li
              key={pack.name}
              className="border border-[var(--a23-line)] p-6"
            >
              <h3 className="a23-display text-2xl tracking-[-0.03em]">
                {pack.name}
              </h3>
              <p className="a23-caption mt-3 text-[#F26A38]">{pack.fromLabel}</p>
              <ul className="mt-6 grid gap-2 text-sm text-[var(--a23-muted)]">
                {pack.includes.map((line) => (
                  <li key={line}>— {line}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
