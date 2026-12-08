"use client";

import { Container } from "@/features/marketing/components/container";
import { useLocale } from "@/features/marketing/components/locale-provider";
import { SectionHeading } from "@/features/marketing/components/section-heading";

export function ProcessSection() {
  const { copy } = useLocale();

  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="scroll-mt-24 py-24 lg:py-32"
    >
      <Container>
        <SectionHeading
          index={copy.process.index}
          title={copy.process.title}
          id="process-title"
        >
          {copy.process.intro}
        </SectionHeading>
        <ol className="mt-16 grid gap-12 md:grid-cols-4 md:gap-6">
          {copy.process.steps.map((step) => (
            <li
              key={step.index}
              className="a23-flow-in a23-row border-t border-[var(--a23-line)] pt-6"
            >
              <p className="a23-index a23-caption">{step.index}</p>
              <h3 className="a23-display mt-8 text-[clamp(2rem,3vw,2.75rem)] tracking-[-0.04em]">
                {step.title}
              </h3>
              <p className="mt-4 leading-relaxed text-[var(--a23-muted)]">
                {step.body}
              </p>
              {step.deliverable ? (
                <p className="mt-4 text-sm text-[#F3F0E8]">
                  <span className="a23-caption mb-1 block">
                    {copy.process.deliverableLabel}
                  </span>
                  {step.deliverable}
                </p>
              ) : null}
              {step.typicalDuration ? (
                <p className="mt-3 text-sm text-[var(--a23-muted)]">
                  <span className="a23-caption mb-1 block">
                    {copy.process.typicalDurationLabel}
                  </span>
                  {step.typicalDuration}
                </p>
              ) : null}
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
