"use client";

import { Container } from "@/features/marketing/components/container";
import { useLocale } from "@/features/marketing/components/locale-provider";
import { SectionHeading } from "@/features/marketing/components/section-heading";

export function Services() {
  const { copy } = useLocale();

  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="scroll-mt-24 py-24 lg:py-32"
    >
      <Container>
        <SectionHeading
          index={copy.services.index}
          title={copy.services.title}
          id="services-title"
        />
      </Container>
      <ol className="mt-16 border-t border-[var(--a23-line)]">
        {copy.services.items.map((service) => (
          <li
            key={service.index}
            className="a23-flow-in a23-row border-b border-[var(--a23-line)]"
          >
            <Container className="grid gap-4 py-10 sm:py-12 lg:grid-cols-12 lg:gap-8 lg:py-14">
              <p className="a23-index a23-caption lg:col-span-3">
                {service.index}
              </p>
              <h3 className="a23-display text-[clamp(1.8rem,3vw,2.6rem)] leading-none tracking-[-0.04em] lg:col-span-4">
                {service.title}
              </h3>
              <p className="max-w-xl text-base leading-relaxed text-[var(--a23-muted)] lg:col-span-5 lg:text-lg">
                {service.body}
              </p>
            </Container>
          </li>
        ))}
      </ol>
    </section>
  );
}
