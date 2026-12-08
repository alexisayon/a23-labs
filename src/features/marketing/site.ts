const PRODUCTION_FALLBACK = "https://a23labs.app";

function normalizeOrigin(value: string) {
  try {
    return new URL(value).origin;
  } catch {
    return null;
  }
}

export function getSiteUrl() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL;
  if (configured) {
    const origin = normalizeOrigin(configured);
    if (origin) return origin;
  }

  const vercelProduction = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercelProduction) {
    const origin = normalizeOrigin(
      vercelProduction.startsWith("http")
        ? vercelProduction
        : `https://${vercelProduction}`,
    );
    if (origin) return origin;
  }

  if (process.env.VERCEL_ENV === "production") {
    return PRODUCTION_FALLBACK;
  }

  return "http://localhost:3000";
}
