"use client";

import Link from "next/link";

import { Container } from "@/features/marketing/components/container";
import { useLocale } from "@/features/marketing/components/locale-provider";
import { SectionHeading } from "@/features/marketing/components/section-heading";
import { hrefFor } from "@/features/marketing/i18n/config";

export function Services() {
  const { locale, copy } = useLocale();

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
        {copy.services.items.map((service) => {
          const nicheHref =
            service.index === "04"
              ? hrefFor(locale, "rescue")
              : service.index === "05"
                ? hrefFor(locale, "redesign")
                : null;

          return (
            <li
              key={service.index}
              className="a23-flow-in a23-row border-b border-[var(--a23-line)]"
            >
              <Container className="grid gap-4 py-10 sm:py-12 lg:grid-cols-12 lg:gap-8 lg:py-14">
                <p className="a23-index a23-caption lg:col-span-3">
                  {service.index}
                </p>
                <div className="lg:col-span-4">
                  <h3 className="a23-display text-[clamp(1.8rem,3vw,2.6rem)] leading-none tracking-[-0.04em]">
                    {service.title}
                  </h3>
                  {nicheHref ? (
                    <Link
                      href={nicheHref}
                      className="mt-4 inline-flex min-h-11 items-center text-sm text-[#F26A38] underline decoration-[#F26A38]/40 underline-offset-4"
                    >
                      {locale === "es" ? "Ver servicio →" : "View service →"}
                    </Link>
                  ) : null}
                </div>
                <p className="max-w-xl text-base leading-relaxed text-[var(--a23-muted)] lg:col-span-5 lg:text-lg">
                  {service.body}
                </p>
              </Container>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
