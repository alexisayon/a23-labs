import Link from "next/link";

import { Container } from "@/features/marketing/components/container";
import type { NicheCopy } from "@/features/marketing/content/niche-pages";
import { hrefFor } from "@/features/marketing/i18n/config";
import { getFaqJsonLd, getServiceJsonLd } from "@/features/marketing/seo";
import { getSiteUrl } from "@/features/marketing/site";
import type { Locale } from "@/features/marketing/localizations";

export function NichePageView({
  locale,
  copy,
}: {
  locale: Locale;
  copy: NicheCopy;
}) {
  const siteUrl = getSiteUrl();
  const url = `${siteUrl}${hrefFor(locale, copy.pathKey)}`;
  const serviceLd = getServiceJsonLd(locale, {
    name: copy.title,
    description: copy.description,
    url,
  });
  const faqLd = getFaqJsonLd(copy.faqs);
  const diagnosisHref = hrefFor(locale, "home", {
    hash: "diagnosis",
    query: { tipo: "diagnostico" },
  });

  return (
    <main id="main" className="flex-1">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqLd).replace(/</g, "\\u003c"),
        }}
      />
      <Container className="py-20 lg:py-28">
        <p className="a23-caption text-[#F26A38]">A23 Labs</p>
        <h1 className="a23-display mt-4 max-w-4xl text-[clamp(2.4rem,5vw,4.4rem)] tracking-[-0.045em]">
          {copy.title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--a23-muted)]">
          {copy.description}
        </p>

        <section className="mt-20 border-t border-[var(--a23-line)] pt-12">
          <h2 className="a23-display text-[clamp(1.8rem,3vw,2.6rem)] tracking-[-0.04em]">
            {copy.problemTitle}
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[var(--a23-muted)]">
            {copy.problemBody}
          </p>
        </section>

        <section className="mt-16 border-t border-[var(--a23-line)] pt-12">
          <h2 className="a23-display text-[clamp(1.8rem,3vw,2.6rem)] tracking-[-0.04em]">
            {copy.whatTitle}
          </h2>
          <ul className="mt-8 grid gap-4">
            {copy.whatItems.map((item) => (
              <li
                key={item}
                className="border-l-2 border-[#F26A38] pl-4 text-[var(--a23-muted)]"
              >
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16 border-t border-[var(--a23-line)] pt-12">
          <h2 className="a23-display text-[clamp(1.8rem,3vw,2.6rem)] tracking-[-0.04em]">
            {copy.processTitle}
          </h2>
          <ol className="mt-8 grid gap-6 md:grid-cols-2">
            {copy.processItems.map((item, index) => (
              <li key={item}>
                <p className="a23-caption">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <p className="mt-3 text-[var(--a23-muted)]">{item}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-16 border-t border-[var(--a23-line)] pt-12">
          <h2 className="a23-display text-[clamp(1.8rem,3vw,2.6rem)] tracking-[-0.04em]">
            {copy.faqTitle}
          </h2>
          <div className="mt-8">
            {copy.faqs.map((item) => (
              <details
                key={item.question}
                className="group border-b border-[var(--a23-line)]"
              >
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-5 marker:content-none [&::-webkit-details-marker]:hidden">
                  <span className="a23-display text-xl tracking-[-0.03em]">
                    {item.question}
                  </span>
                  <span aria-hidden="true" className="text-[#F26A38]">
                    +
                  </span>
                </summary>
                <p className="pb-6 max-w-3xl text-[var(--a23-muted)]">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        <section className="mt-16 border-t border-[var(--a23-line)] pt-12">
          <h2 className="a23-display text-[clamp(1.8rem,3vw,2.6rem)] tracking-[-0.04em]">
            {copy.ctaTitle}
          </h2>
          <p className="mt-4 max-w-xl text-[var(--a23-muted)]">{copy.ctaBody}</p>
          <Link
            href={diagnosisHref}
            className="mt-8 inline-flex min-h-11 items-center bg-[#F26A38] px-5 text-[#151515] transition-colors hover:bg-[#F3F0E8]"
          >
            {copy.ctaLabel}
          </Link>
        </section>
      </Container>
    </main>
  );
}
