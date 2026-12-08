import type { MetadataRoute } from "next";

import {
  caseStudyHasDetailPage,
  publishedCaseStudies,
} from "@/features/marketing/content/case-studies";
import { hrefFor } from "@/features/marketing/i18n/config";
import { getSiteUrl } from "@/features/marketing/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const now = new Date();

  const entries: MetadataRoute.Sitemap = [
    {
      url: `${siteUrl}${hrefFor("es", "home")}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
      alternates: {
        languages: {
          "es-MX": `${siteUrl}${hrefFor("es", "home")}`,
          en: `${siteUrl}${hrefFor("en", "home")}`,
        },
      },
    },
    {
      url: `${siteUrl}${hrefFor("en", "home")}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}${hrefFor("es", "privacy")}`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${siteUrl}${hrefFor("en", "privacy")}`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${siteUrl}${hrefFor("es", "rescue")}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}${hrefFor("en", "rescue")}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}${hrefFor("es", "redesign")}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}${hrefFor("en", "redesign")}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/llms.txt`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.3,
    },
  ];

  for (const study of publishedCaseStudies().filter(caseStudyHasDetailPage)) {
    entries.push(
      {
        url: `${siteUrl}${hrefFor("es", "workCase", { slug: study.slug })}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.6,
      },
      {
        url: `${siteUrl}${hrefFor("en", "workCase", { slug: study.slug })}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.6,
      },
    );
  }

  return entries;
}
