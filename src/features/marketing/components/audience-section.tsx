"use client";

import { homeExtras } from "@/features/marketing/content/home-extras";
import { Container } from "@/features/marketing/components/container";
import { useLocale } from "@/features/marketing/components/locale-provider";
import { SectionHeading } from "@/features/marketing/components/section-heading";

export function AudienceSection() {
  const { locale } = useLocale();
  const copy = homeExtras[locale].audience;

  return (
    <section
      id="audience"
      aria-labelledby="audience-title"
      className="a23-flow-in scroll-mt-24 border-t border-[var(--a23-line)] py-24 lg:py-32"
    >
      <Container>
        <SectionHeading
          index={copy.index}
          title={copy.title}
          id="audience-title"
        >
          <p>{copy.intro}</p>
        </SectionHeading>
        <ul className="mt-14 grid gap-8 border-t border-[var(--a23-line)] pt-10 md:grid-cols-3">
          {copy.profiles.map((profile) => (
            <li key={profile.title} className="a23-row">
              <h3 className="a23-display text-[clamp(1.4rem,2vw,1.9rem)] tracking-[-0.03em]">
                {profile.title}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-[var(--a23-muted)]">
                {profile.body}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
