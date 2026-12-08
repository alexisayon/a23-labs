import type { MetadataRoute } from "next";

import { getSiteUrl } from "@/features/marketing/site";

const aiUserAgents = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "anthropic-ai",
  "PerplexityBot",
  "Google-Extended",
  "Googlebot",
  "Bingbot",
  "Applebot",
  "CCBot",
  "meta-externalagent",
] as const;

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();

  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/llms.txt", "/index.md", "/sitemap.xml"],
        disallow: [
          "/dashboard",
          "/dashboard/",
          "/login",
          "/register",
          "/reset-password",
          "/api/",
        ],
      },
      ...aiUserAgents.map((userAgent) => ({
        userAgent,
        allow: ["/", "/llms.txt", "/index.md", "/sitemap.xml"],
        disallow: [
          "/dashboard",
          "/dashboard/",
          "/login",
          "/register",
          "/reset-password",
          "/api/",
        ],
      })),
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
