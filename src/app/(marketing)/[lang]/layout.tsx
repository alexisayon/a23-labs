import { IBM_Plex_Mono, Inter, Space_Grotesk } from "next/font/google";
import { notFound } from "next/navigation";

import { AnalyticsLoader } from "@/features/marketing/components/analytics-loader";
import { RevealOnView } from "@/features/marketing/components/reveal-on-view";
import { ScrollAnalytics } from "@/features/marketing/components/scroll-analytics";
import { ScrollFlow } from "@/features/marketing/components/scroll-flow";
import { SiteFooter } from "@/features/marketing/components/site-footer";
import { SiteHeader } from "@/features/marketing/components/site-header";
import {
  LocaleProvider,
  SkipLink,
} from "@/features/marketing/components/locale-provider";
import { localeFromParam } from "@/features/marketing/i18n/config";
import {
  getJsonLdGraph,
  getMarketingMetadata,
} from "@/features/marketing/seo";
import { localizations, type Locale } from "@/features/marketing/localizations";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-body",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex",
  display: "swap",
  preload: false,
});

type LangParams = Promise<{ lang: string }>;

export async function generateStaticParams() {
  return [{ lang: "es" }, { lang: "en" }];
}

export async function generateMetadata({ params }: { params: LangParams }) {
  const { lang } = await params;
  const locale = localeFromParam(lang);
  if (!locale) return {};
  return getMarketingMetadata(locale);
}

export default async function LangLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: LangParams;
}>) {
  const { lang } = await params;
  const locale = localeFromParam(lang);
  if (!locale) notFound();

  const jsonLd = getJsonLdGraph(locale);

  return (
    <div
      className={`${display.variable} ${body.variable} ${mono.variable} a23-site relative flex min-h-svh flex-col`}
      lang={locale}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <ScrollFlow />
      <LocaleProvider locale={locale} copy={localizations[locale as Locale]}>
        <AnalyticsLoader />
        <RevealOnView />
        <ScrollAnalytics />
        <SkipLink />
        <SiteHeader />
        <div id="site-content" className="flex flex-1 flex-col">
          {children}
          <SiteFooter />
        </div>
      </LocaleProvider>
    </div>
  );
}
