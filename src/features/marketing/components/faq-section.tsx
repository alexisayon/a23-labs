"use client";

import { Container } from "@/features/marketing/components/container";
import { useLocale } from "@/features/marketing/components/locale-provider";
import { SectionHeading } from "@/features/marketing/components/section-heading";

export function FaqSection() {
  const { copy } = useLocale();
  // Draft FAQ rows stay in content for review but do not render until approved.
  const items = copy.faq.items.filter((item) => !item.todo);
  if (items.length === 0) return null;

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="a23-flow-in scroll-mt-24 border-t border-[var(--a23-line)] py-24 lg:py-32"
    >
      <Container>
        <SectionHeading
          index={copy.faq.index}
          title={copy.faq.title}
          id="faq-title"
        />
        <div className="mt-16 border-t border-[var(--a23-line)]">
          {items.map((item) => (
            <details
              key={item.question}
              className="group border-b border-[var(--a23-line)]"
            >
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-6 marker:content-none [&::-webkit-details-marker]:hidden">
                <span className="a23-display text-[clamp(1.25rem,2.2vw,1.75rem)] leading-tight tracking-[-0.03em]">
                  {item.question}
                </span>
                <span
                  aria-hidden="true"
                  className="a23-caption shrink-0 text-[#F26A38] transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <div className="pb-8 max-w-3xl text-base leading-relaxed text-[var(--a23-muted)] lg:text-lg">
                <p>{item.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
