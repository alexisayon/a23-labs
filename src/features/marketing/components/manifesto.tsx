"use client";

import { Container } from "@/features/marketing/components/container";
import { useLocale } from "@/features/marketing/components/locale-provider";

export function Manifesto() {
  const { copy } = useLocale();

  return (
    <section
      id="approach"
      aria-labelledby="approach-title"
      className="scroll-mt-24 bg-[#F3F0E8] text-[#151515] [color-scheme:light]"
    >
      <Container className="py-24 lg:py-36">
        <span aria-hidden="true" className="mb-6 block h-1 w-12 bg-[#F26A38]" />
        <p className="a23-caption text-[#5c5c58]">{copy.approach.index}</p>
        <div className="mt-8 grid items-end gap-10 lg:grid-cols-12">
          <h2
            id="approach-title"
            className="a23-display max-w-[9em] text-[clamp(2.7rem,6vw,5.6rem)] leading-[0.9] tracking-[-0.045em] lg:col-span-7"
          >
            {copy.approach.title}
          </h2>
          <p className="max-w-md text-lg leading-relaxed text-[#2c2c2a] lg:col-span-5">
            {copy.approach.body}
          </p>
        </div>
        <ol className="mt-16 grid gap-10 border-t border-[#151515]/15 pt-10 md:grid-cols-3 md:gap-8">
          {copy.approach.principles.map((principle) => (
            <li key={principle.index} className="a23-flow-in">
              <p className="a23-caption text-[#5c5c58]">{principle.index}</p>
              <h3 className="a23-display mt-4 text-2xl tracking-[-0.03em]">
                {principle.title}
              </h3>
              <p className="mt-3 leading-relaxed text-[#2c2c2a]">
                {principle.body}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
