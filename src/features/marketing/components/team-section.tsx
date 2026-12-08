"use client";

import Image from "next/image";

import { homeExtras } from "@/features/marketing/content/home-extras";
import { Container } from "@/features/marketing/components/container";
import { useLocale } from "@/features/marketing/components/locale-provider";
import { SectionHeading } from "@/features/marketing/components/section-heading";

export function TeamSection() {
  const { locale } = useLocale();
  const copy = homeExtras[locale].team;
  if (copy.members.length === 0) return null;

  return (
    <section
      id="team"
      aria-labelledby="team-title"
      className="a23-flow-in scroll-mt-24 border-t border-[var(--a23-line)] py-24 lg:py-32"
    >
      <Container>
        <SectionHeading index={copy.index} title={copy.title} id="team-title" />
        <ul className="mt-14 grid gap-10 border-t border-[var(--a23-line)] pt-10 sm:grid-cols-2 lg:grid-cols-3">
          {copy.members.map((member) => (
            <li key={member.name}>
              {member.photo ? (
                <div className="mb-5 aspect-square overflow-hidden border border-[var(--a23-line)]">
                  <Image
                    src={member.photo.src}
                    alt={member.photo.alt}
                    width={member.photo.width}
                    height={member.photo.height}
                    className="h-full w-full object-cover grayscale"
                  />
                </div>
              ) : null}
              <h3 className="a23-display text-2xl tracking-[-0.03em]">
                {member.name}
              </h3>
              <p className="a23-caption mt-2">{member.role}</p>
              {member.blurb ? (
                <p className="mt-4 text-sm leading-relaxed text-[var(--a23-muted)]">
                  {member.blurb}
                </p>
              ) : null}
              <div className="mt-4 flex gap-4 text-sm">
                {member.linkedin ? (
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F26A38] underline-offset-4 hover:underline"
                  >
                    LinkedIn
                  </a>
                ) : null}
                {member.github ? (
                  <a
                    href={member.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F26A38] underline-offset-4 hover:underline"
                  >
                    GitHub
                  </a>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
