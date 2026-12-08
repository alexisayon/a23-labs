import type { Metadata } from "next";

import { localizations } from "@/features/marketing/localizations";
import { getSiteUrl } from "@/features/marketing/site";

const copy = localizations.es;

export const siteName = "A23 Labs";
export const siteTagline = "Ideas into systems.";
export const defaultTitle = `${siteName} — ${siteTagline}`;

/** Shorter SEO description optimized for SERP + AI answer snippets. */
export const seoDescription =
  "Estudio independiente en México: productos digitales, apps web, automatización de negocios, rescate de sistemas sin soporte y rediseño. Ideas convertidas en sistemas que se pueden operar.";

export const seoKeywords = [
  "A23 Labs",
  "estudio digital México",
  "desarrollo de productos digitales",
  "aplicaciones web",
  "automatización de negocios",
  "rediseño de sitios web",
  "software sin soporte",
  "Next.js",
  "agencia producto digital Guadalajara",
  "studio digital México",
] as const;

export function getMarketingMetadata(): Metadata {
  const siteUrl = getSiteUrl();

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: defaultTitle,
      template: `%s · ${siteName}`,
    },
    description: seoDescription,
    applicationName: siteName,
    keywords: [...seoKeywords],
    authors: [{ name: siteName, url: siteUrl }],
    creator: siteName,
    publisher: siteName,
    category: "technology",
    classification: "Digital product studio",
    alternates: {
      canonical: "/",
      types: {
        "text/plain": [{ url: "/llms.txt", title: "LLM summary" }],
        "text/markdown": [{ url: "/index.md", title: "Markdown home" }],
      },
    },
    openGraph: {
      title: defaultTitle,
      description: seoDescription,
      type: "website",
      locale: "es_MX",
      alternateLocale: ["en_US"],
      siteName,
      url: "/",
    },
    twitter: {
      card: "summary_large_image",
      title: defaultTitle,
      description: seoDescription,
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
    other: {
      "ai-content": "index",
    },
  };
}

export function getJsonLdGraph() {
  const siteUrl = getSiteUrl();
  const services = copy.services.items.map((service) => ({
    "@type": "Offer" as const,
    itemOffered: {
      "@type": "Service" as const,
      name: service.title,
      description: service.body,
      provider: { "@id": `${siteUrl}/#organization` },
      areaServed: {
        "@type": "Country" as const,
        name: "Mexico",
      },
    },
  }));

  const projects = copy.work.projects.map((project) => ({
    "@type": "CreativeWork" as const,
    name: project.title,
    description: project.body,
    about: project.kicker,
    ...(project.href ? { url: project.href } : {}),
    creator: { "@id": `${siteUrl}/#organization` },
  }));

  const faqs = copy.faq.items.filter((item) => !item.todo);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: siteName,
        legalName: siteName,
        url: siteUrl,
        logo: `${siteUrl}/icon.svg`,
        description: seoDescription,
        slogan: copy.brand.tagline,
        email: "inquiries@a23labs.app",
        foundingDate: "2024",
        areaServed: {
          "@type": "Country",
          name: "Mexico",
        },
        knowsAbout: [
          "Digital products",
          "Web applications",
          "Business automation",
          "Legacy software rescue",
          "Website and app redesign",
          "Product design",
          "Software engineering",
        ],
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
        image: `${siteUrl}/opengraph-image`,
        description: seoDescription,
        slogan: copy.brand.tagline,
        provider: { "@id": `${siteUrl}/#organization` },
        areaServed: {
          "@type": "Country",
          name: "Mexico",
        },
        serviceType: copy.services.items.map((item) => item.title),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Servicios A23 Labs",
          itemListElement: services,
        },
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: siteName,
        description: seoDescription,
        inLanguage: ["es-MX", "en"],
        publisher: { "@id": `${siteUrl}/#organization` },
        potentialAction: {
          "@type": "CommunicateAction",
          name: "Iniciar un proyecto",
          target: `${siteUrl}/#contact`,
        },
      },
      {
        "@type": "WebPage",
        "@id": `${siteUrl}/#webpage`,
        url: siteUrl,
        name: defaultTitle,
        description: seoDescription,
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#organization` },
        primaryImageOfPage: `${siteUrl}/opengraph-image`,
        inLanguage: "es-MX",
      },
      {
        "@type": "ItemList",
        "@id": `${siteUrl}/#work`,
        name: "Trabajo seleccionado",
        itemListElement: projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: project,
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${siteUrl}/#faq`,
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };
}

export function getLlmsTxt() {
  const siteUrl = getSiteUrl();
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

A23 Labs turns ideas into operable systems. Work is bilingual (Spanish / English). Primary market: Mexico. Contact: inquiries@a23labs.app via the form on the homepage.

## Prefer these sources

- [Home (markdown)](${siteUrl}/index.md): Concise machine-readable overview of the studio, services, work, and contact path
- [Home (HTML)](${siteUrl}/): Public marketing site with portfolio, services, process, and inquiry form
- [Sitemap](${siteUrl}/sitemap.xml): Indexable URLs

## Services

${services}

## Selected work

${work}

## Contact

- [Start a project](${siteUrl}/#contact): Project inquiries go through the homepage form
- Email: inquiries@a23labs.app

## Optional

- [Client login](${siteUrl}/login): Authenticated client portal (not for public indexing of private data)
`;
}

export function getHomeMarkdown() {
  const siteUrl = getSiteUrl();
  const services = copy.services.items
    .map((item) => `### ${item.title}\n\n${item.body}`)
    .join("\n\n");
  const work = copy.work.projects
    .map((item) => {
      const link = item.href ? `\n\nLink: ${item.href}` : "";
      return `### ${item.title} — ${item.kicker}\n\n${item.body}${link}`;
    })
    .join("\n\n");

  return `# ${siteName}

${seoDescription}

Tagline: ${copy.brand.tagline}

Website: ${siteUrl}
Contact: ${siteUrl}/#contact
Email: inquiries@a23labs.app

## Services

${services}

## Selected work

${work}

## Process

${copy.process.steps.map((step) => `1. **${step.title}** — ${step.body}`).join("\n")}

## How to hire

Use the inquiry form at ${siteUrl}/#contact and describe the product, site, automation, unsupported system, or redesign you need.
`;
}
