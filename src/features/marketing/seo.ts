import type { Metadata } from "next";

import {
  hreflangAlternates,
  hrefFor,
  type AppPathKey,
} from "@/features/marketing/i18n/config";
import { localizations, type Locale } from "@/features/marketing/localizations";
import { getSiteUrl } from "@/features/marketing/site";

export const siteName = "A23 Labs";

const descriptions: Record<Locale, string> = {
  es: "Estudio independiente en México: productos digitales, apps web, automatización de negocios, rescate de sistemas sin soporte y rediseño. Ideas convertidas en sistemas que se pueden operar.",
  en: "Independent studio in Mexico: digital products, web apps, business automation, unsupported-system rescue, and redesign. Ideas turned into systems you can run.",
};

const keywords: Record<Locale, string[]> = {
  es: [
    "A23 Labs",
    "estudio digital México",
    "productos digitales",
    "aplicaciones web",
    "automatización de negocios",
    "software sin soporte",
    "rediseño web",
  ],
  en: [
    "A23 Labs",
    "digital studio Mexico",
    "digital products",
    "web applications",
    "business automation",
    "unsupported software",
    "website redesign",
  ],
};

export function getMarketingMetadata(
  locale: Locale,
  opts?: {
    title?: string;
    description?: string;
    pathKey?: AppPathKey;
    slug?: string;
  },
): Metadata {
  const siteUrl = getSiteUrl();
  const copy = localizations[locale];
  const title = opts?.title ?? copy.brand.documentTitle;
  const description = opts?.description ?? descriptions[locale];
  const pathKey = opts?.pathKey ?? "home";
  const canonicalPath = hrefFor(locale, pathKey, { slug: opts?.slug });
  const alternates = hreflangAlternates(siteUrl, pathKey, {
    slug: opts?.slug,
  });

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: title,
      template: `%s · ${siteName}`,
    },
    description,
    applicationName: siteName,
    keywords: keywords[locale],
    authors: [{ name: siteName, url: siteUrl }],
    creator: siteName,
    publisher: siteName,
    category: "technology",
    alternates: {
      canonical: canonicalPath,
      languages: alternates.languages,
      types: {
        "text/plain": [{ url: "/llms.txt", title: "LLM summary" }],
        "text/markdown": [{ url: "/index.md", title: "Markdown home" }],
      },
    },
    openGraph: {
      title,
      description,
      type: "website",
      locale: locale === "es" ? "es_MX" : "en_US",
      alternateLocale: locale === "es" ? ["en_US"] : ["es_MX"],
      siteName,
      url: canonicalPath,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

export function getJsonLdGraph(locale: Locale) {
  const siteUrl = getSiteUrl();
  const copy = localizations[locale];
  const description = descriptions[locale];
  const home = hrefFor(locale, "home");

  const services = copy.services.items.map((service) => ({
    "@type": "Offer" as const,
    itemOffered: {
      "@type": "Service" as const,
      name: service.title,
      description: service.body,
      provider: { "@id": `${siteUrl}/#organization` },
      areaServed: { "@type": "Country" as const, name: "Mexico" },
    },
  }));

  const faqs = copy.faq.items.filter((item) => !item.todo);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: siteName,
        url: siteUrl,
        logo: `${siteUrl}/icon.svg`,
        description,
        slogan: copy.brand.tagline,
        email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || undefined,
        areaServed: { "@type": "Country", name: "Mexico" },
        sameAs: [
          "https://landing.refut.app",
          "https://barbex.mx",
          "https://www.brumaparfums.app",
        ],
      },
      {
        "@type": "ProfessionalService",
        "@id": `${siteUrl}/#service`,
        name: siteName,
        url: siteUrl,
        description,
        slogan: copy.brand.tagline,
        provider: { "@id": `${siteUrl}/#organization` },
        areaServed: { "@type": "Country", name: "Mexico" },
        serviceType: copy.services.items.map((item) => item.title),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "A23 Labs",
          itemListElement: services,
        },
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: siteName,
        inLanguage: locale === "es" ? "es-MX" : "en",
        publisher: { "@id": `${siteUrl}/#organization` },
      },
      {
        "@type": "WebPage",
        "@id": `${siteUrl}${home}#webpage`,
        url: `${siteUrl}${home}`,
        name: copy.brand.documentTitle,
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#organization` },
        inLanguage: locale === "es" ? "es-MX" : "en",
      },
      {
        "@type": "FAQPage",
        "@id": `${siteUrl}${home}#faq`,
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  };
}

export function getServiceJsonLd(
  locale: Locale,
  input: { name: string; description: string; url: string },
) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: input.description,
    url: input.url,
    provider: {
      "@type": "Organization",
      name: siteName,
      url: siteUrl,
    },
    areaServed: { "@type": "Country", name: "Mexico" },
  };
}

export function getFaqJsonLd(
  faqs: { question: string; answer: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export { descriptions as seoDescriptions };

export function getLlmsTxt() {
  const siteUrl = getSiteUrl();
  const copy = localizations.es;
  const services = copy.services.items
    .map((item) => `- **${item.title}**: ${item.body}`)
    .join("\n");
  const work = copy.work.projects
    .map((item) => {
      const link = item.href ? ` — ${item.href}` : "";
      return `- **${item.title}** (${item.kicker})${link}: ${item.body}`;
    })
    .join("\n");

  return `# ${siteName}

> Independent digital product studio. We design and build products, web apps, websites, and business automation — and we take over software and sites left without support.

Base URL: ${siteUrl}/

Primary locales: ${siteUrl}/es and ${siteUrl}/en. Contact: inquiries via the homepage form.

## Prefer these sources

- [Home ES](${siteUrl}/es): Spanish marketing site
- [Home EN](${siteUrl}/en): English marketing site
- [Home markdown](${siteUrl}/index.md): Concise overview
- [Sitemap](${siteUrl}/sitemap.xml)

## Services

${services}

## Selected work

${work}

## Contact

- [Start a project (ES)](${siteUrl}/es#contact)
- [Start a project (EN)](${siteUrl}/en#contact)
`;
}

export function getHomeMarkdown() {
  const siteUrl = getSiteUrl();
  const copy = localizations.es;
  return `# ${siteName}

${descriptions.es}

Website: ${siteUrl}/es
English: ${siteUrl}/en
Contact: ${siteUrl}/es#contact

## Services

${copy.services.items.map((item) => `### ${item.title}\n\n${item.body}`).join("\n\n")}

## Selected work

${copy.work.projects
  .map((item) => {
    const link = item.href ? `\n\nLink: ${item.href}` : "";
    return `### ${item.title} — ${item.kicker}\n\n${item.body}${link}`;
  })
  .join("\n\n")}
`;
}
