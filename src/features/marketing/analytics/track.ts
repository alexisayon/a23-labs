export type TrackProps = Record<
  string,
  string | number | boolean | null | undefined
>;

type AnalyticsProvider = "plausible" | "posthog" | "ga4" | "none";

function provider(): AnalyticsProvider {
  if (typeof window === "undefined") return "none";
  if (process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN) return "plausible";
  if (process.env.NEXT_PUBLIC_POSTHOG_KEY) return "posthog";
  if (process.env.NEXT_PUBLIC_GA4_ID) return "ga4";
  return "none";
}

function dntEnabled() {
  if (typeof navigator === "undefined") return false;
  return (
    navigator.doNotTrack === "1" ||
    // @ts-expect-error legacy
    navigator.msDoNotTrack === "1" ||
    // @ts-expect-error legacy
    window.doNotTrack === "1"
  );
}

/**
 * Lightweight analytics shim. No-ops when no provider env is set or DNT is on.
 * Never send PII in props.
 */
export function track(event: string, props: TrackProps = {}) {
  if (typeof window === "undefined") return;
  if (dntEnabled()) return;

  const clean = Object.fromEntries(
    Object.entries(props).filter(([, value]) => value != null),
  );

  const kind = provider();
  if (kind === "none") return;

  try {
    if (kind === "plausible") {
      // @ts-expect-error plausible global optional
      window.plausible?.(event, { props: clean });
      return;
    }
    if (kind === "posthog") {
      // @ts-expect-error posthog global optional
      window.posthog?.capture?.(event, clean);
      return;
    }
    if (kind === "ga4") {
      // @ts-expect-error gtag optional
      window.gtag?.("event", event, clean);
    }
  } catch {
    // Swallow analytics errors — never break UX.
  }
}

export function analyticsProvider() {
  return provider();
}
