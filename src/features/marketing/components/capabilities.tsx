"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { track } from "@/features/marketing/analytics/track";
import {
  caseStudyForProject,
  caseStudyHasDetailPage,
  caseTypeForProject,
  type CaseStudyType,
} from "@/features/marketing/content/case-studies";
import { homeExtras } from "@/features/marketing/content/home-extras";
import { Container } from "@/features/marketing/components/container";
import { useLocale } from "@/features/marketing/components/locale-provider";
import { SectionHeading } from "@/features/marketing/components/section-heading";
import { WorkMedia } from "@/features/marketing/components/work-media";
import { hrefFor } from "@/features/marketing/i18n/config";

const FILTERS: Array<CaseStudyType | "all"> = [
  "all",
  "nuevo",
  "rescate",
  "rediseno",
];

export function Capabilities() {
  const { locale, copy } = useLocale();
  const filters = homeExtras[locale].workFilters;
  const [filter, setFilter] = useState<CaseStudyType | "all">("all");

  const projects = useMemo(() => {
    return copy.work.projects.filter((item) => {
      if (filter === "all") return true;
      return caseTypeForProject(item.id) === filter;
    });
  }, [copy.work.projects, filter]);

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

        <div
          role="group"
          aria-label={filters.all}
          className="mt-10 flex flex-wrap gap-2"
        >
          {FILTERS.map((value) => {
            const active = filter === value;
            const label =
              value === "all"
                ? filters.all
                : value === "nuevo"
                  ? filters.nuevo
                  : value === "rescate"
                    ? filters.rescate
                    : filters.rediseno;
            return (
              <button
                key={value}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(value)}
                className={
                  active
                    ? "a23-caption inline-flex min-h-11 items-center border border-[#F26A38] px-3 text-[#F26A38]"
                    : "a23-caption inline-flex min-h-11 items-center border border-[var(--a23-line)] px-3 text-[var(--a23-caption)] hover:border-[#F3F0E8] hover:text-[#F3F0E8]"
                }
              >
                {label}
              </button>
            );
          })}
        </div>
      </Container>

      <div className="mt-16 border-t border-[var(--a23-line)]">
        {projects.map((item) => {
          const type = caseTypeForProject(item.id);
          const typeLabel =
            type === "nuevo"
              ? filters.nuevo
              : type === "rescate"
                ? filters.rescate
                : filters.rediseno;
          const study = caseStudyForProject(item.id);
          const showCase =
            study && caseStudyHasDetailPage(study)
              ? hrefFor(locale, "workCase", { slug: study.slug })
              : null;

          return (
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
                    <span className="mx-2 text-[var(--a23-line)]">·</span>
                    <span className="text-[#F26A38]">{typeLabel}</span>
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
                  {item.stack ? (
                    <p className="a23-caption mt-5">{item.stack}</p>
                  ) : null}
                  <p className="mt-6 text-sm text-[#F3F0E8]">
                    <span className="a23-caption mb-1 block">{copy.work.role}</span>
                    <span className="mt-1 block">{item.roles.join(" · ")}</span>
                  </p>
                  <div className="mt-6 flex flex-wrap gap-4">
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[#F26A38] underline decoration-[#F26A38]/45 underline-offset-4 transition-colors hover:text-[#F3F0E8]"
                        onClick={() =>
                          track("project_link_click", {
                            project: item.id,
                            target: "external",
                          })
                        }
                      >
                        <span>
                          {copy.work.visitNamed.replace("{name}", item.title)}
                        </span>
                        <span className="sr-only">
                          ({copy.a11y.opensNewTab})
                        </span>
                      </a>
                    ) : (
                      <p className="a23-caption inline-flex min-h-11 items-center text-[var(--a23-caption)]">
                        {copy.work.privateLabel}
                      </p>
                    )}
                    {showCase ? (
                      <Link
                        href={showCase}
                        className="inline-flex min-h-11 items-center text-sm text-[#F3F0E8] underline decoration-[#F3F0E8]/35 underline-offset-4"
                        onClick={() =>
                          track("project_link_click", {
                            project: item.id,
                            target: "case",
                          })
                        }
                      >
                        {filters.caseStudy}
                      </Link>
                    ) : null}
                  </div>
                </div>
                <div className="work-diagram lg:col-span-5">
                  <WorkMedia id={item.id} screenshots={item.screenshots} />
                </div>
              </Container>
            </article>
          );
        })}
      </div>
    </section>
  );
}
