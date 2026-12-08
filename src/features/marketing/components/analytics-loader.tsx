"use client";

import Script from "next/script";

import { analyticsProvider } from "@/features/marketing/analytics/track";

/**
 * Loads third-party analytics only when a public env key/domain is present.
 * Respects Do Not Track via the track() helper (scripts still load if configured;
 * events are suppressed under DNT).
 */
export function AnalyticsLoader() {
  if (typeof window !== "undefined") {
    // Client-only branch for SSR safety below uses env at build time.
  }

  const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  const posthogKey = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  const posthogHost =
    process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com";
  const ga4 = process.env.NEXT_PUBLIC_GA4_ID;

  // Decide at render time from inlined public env (no scripts without config).
  if (plausibleDomain) {
    return (
      <Script
        defer
        data-domain={plausibleDomain}
        src="https://plausible.io/js/script.js"
        strategy="afterInteractive"
      />
    );
  }

  if (posthogKey) {
    return (
      <Script id="posthog-init" strategy="afterInteractive">{`
        !function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.async=!0,p.src=s.api_host+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="capture identify alias people.set people.set_once".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
        posthog.init(${JSON.stringify(posthogKey)},{api_host:${JSON.stringify(posthogHost)},capture_pageview:true});
      `}</Script>
    );
  }

  if (ga4) {
    return (
      <>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${ga4}`}
          strategy="afterInteractive"
        />
        <Script id="ga4-init" strategy="afterInteractive">{`
          window.dataLayer=window.dataLayer||[];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', ${JSON.stringify(ga4)}, { anonymize_ip: true });
        `}</Script>
      </>
    );
  }

  void analyticsProvider;
  return null;
}
