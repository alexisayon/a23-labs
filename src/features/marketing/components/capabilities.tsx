"use client";

import { Container } from "@/features/marketing/components/container";
import { useLocale } from "@/features/marketing/components/locale-provider";
import { SectionHeading } from "@/features/marketing/components/section-heading";
import { WorkMedia } from "@/features/marketing/components/work-media";

export function Capabilities() {
  const { copy } = useLocale();

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="scroll-mt-24 border-t border-[var(--a23-line)] py-24 lg:py-32"
    >
      <Container>
        <SectionHeading
          index={copy.work.index}
          title={copy.work.title}
          id="work-title"
        >
          <p className="border-l-2 border-[#F26A38] pl-4">{copy.work.intro}</p>
        </SectionHeading>
      </Container>

      <div className="mt-16 border-t border-[var(--a23-line)]">
        {copy.work.projects.map((item) => (
          <article
            key={item.id}
            className="a23-flow-in a23-row work-row border-b border-[var(--a23-line)]"
          >
            <Container className="grid gap-8 py-12 lg:grid-cols-12 lg:items-center lg:py-16">
              <div className="lg:col-span-7">
                <p className="a23-caption">
                  <span className="a23-index text-[#F3F0E8]">{item.index}</span>
                  <span className="px-2 text-[var(--a23-line)]">/</span>
                  {item.kicker}
                </p>
                <h3 className="a23-display mt-4 text-[clamp(2rem,4vw,3.5rem)] leading-[0.95] tracking-[-0.04em]">
                  {item.title}
                </h3>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-[var(--a23-muted)]">
                  {item.body}
                </p>
                {item.resultLine ? (
                  <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#F3F0E8]">
                    <span className="a23-caption mb-1 block">
                      {copy.work.resultLabel}
                    </span>
                    {item.resultLine}
                  </p>
                ) : null}
                <p className="a23-caption mt-5">{item.stack}</p>
                <p className="mt-6 text-sm text-[#F3F0E8]">
                  <span className="a23-caption mb-1 block">{copy.work.role}</span>
                  <span className="mt-1 block">{item.roles.join(" · ")}</span>
                </p>
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[#F26A38] underline decoration-[#F26A38]/45 underline-offset-4 transition-colors hover:text-[#F3F0E8]"
                  >
                    <span>
                      {copy.work.visitNamed.replace("{name}", item.title)}
                    </span>
                    <span className="sr-only">({copy.a11y.opensNewTab})</span>
                  </a>
                ) : (
                  <p className="a23-caption mt-6 inline-flex min-h-11 items-center text-[var(--a23-caption)]">
                    {copy.work.privateLabel}
                  </p>
                )}
              </div>
              <div className="work-diagram lg:col-span-5">
                <WorkMedia id={item.id} screenshots={item.screenshots} />
              </div>
            </Container>
          </article>
        ))}
      </div>
    </section>
  );
}
