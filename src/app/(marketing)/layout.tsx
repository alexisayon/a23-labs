import { IBM_Plex_Mono, Inter, Space_Grotesk } from "next/font/google";

import { RevealOnView } from "@/features/marketing/components/reveal-on-view";
import { ScrollFlow } from "@/features/marketing/components/scroll-flow";
import { SiteFooter } from "@/features/marketing/components/site-footer";
import { SiteHeader } from "@/features/marketing/components/site-header";
import {
  LocaleProvider,
  SkipLink,
} from "@/features/marketing/components/locale-provider";
import {
  getJsonLdGraph,
  getMarketingMetadata,
} from "@/features/marketing/seo";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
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

export const metadata = getMarketingMetadata();

const jsonLd = getJsonLdGraph();

export default function MarketingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      className={`${display.variable} ${body.variable} ${mono.variable} a23-site relative flex min-h-svh flex-col`}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <ScrollFlow />
      <LocaleProvider>
        <RevealOnView />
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
