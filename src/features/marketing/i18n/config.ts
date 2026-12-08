import { isLocale, type Locale } from "../localizations";

export const locales = ["es", "en"] as const;
export const defaultLocale: Locale = "es";
export const localeCookieName = "a23-locale";

export type AppPathKey =
  | "home"
  | "privacy"
  | "workCase"
  | "rescue"
  | "redesign";

/** Localized path segments (no leading slash, no lang prefix). */
export const localizedPaths: Record<
  AppPathKey,
  Record<Locale, string>
> = {
  home: { es: "", en: "" },
  privacy: { es: "privacidad", en: "privacy" },
  workCase: { es: "trabajo", en: "work" },
  rescue: {
    es: "rescate-de-software",
    en: "unsupported-software-rescue",
  },
  redesign: {
    es: "rediseno-web",
    en: "website-app-redesign",
  },
};

export function localeFromParam(value: string | undefined): Locale | null {
  return isLocale(value) ? value : null;
}

export function detectLocaleFromHeader(acceptLanguage: string | null): Locale {
  if (!acceptLanguage) return defaultLocale;
  const lowered = acceptLanguage.toLowerCase();
  if (lowered.includes("en") && !lowered.includes("es")) return "en";
  if (/(^|,)\s*en\b/.test(lowered) && !/(^|,)\s*es\b/.test(lowered)) {
    return "en";
  }
  // Prefer Spanish when both appear or when es is listed first-ish.
  const parts = lowered.split(",").map((part) => part.trim().split(";")[0]);
  for (const part of parts) {
    if (part.startsWith("es")) return "es";
    if (part.startsWith("en")) return "en";
  }
  return defaultLocale;
}

export function isBotUserAgent(ua: string | null): boolean {
  if (!ua) return false;
  return /bot|crawl|spider|slurp|facebookexternalhit|preview|whatsapp|telegram|discord|linkedin|embedly|quora|pinterest|reddit|googleother|bingpreview|applebot|gptbot|claudebot|perplexity|oai-search/i.test(
    ua,
  );
}

export function stripLangPrefix(pathname: string): {
  locale: Locale | null;
  rest: string;
} {
  const segments = pathname.split("/").filter(Boolean);
  const maybe = segments[0];
  if (isLocale(maybe)) {
    return {
      locale: maybe,
      rest: `/${segments.slice(1).join("/")}`.replace(/\/$/, "") || "/",
    };
  }
  return { locale: null, rest: pathname || "/" };
}

export function hrefFor(
  locale: Locale,
  key: AppPathKey,
  opts?: { slug?: string; hash?: string; query?: Record<string, string> },
): string {
  const base = localizedPaths[key][locale];
  let path =
    key === "workCase" && opts?.slug
      ? `/${locale}/${base}/${opts.slug}`
      : base
        ? `/${locale}/${base}`
        : `/${locale}`;

  if (opts?.query && Object.keys(opts.query).length > 0) {
    const params = new URLSearchParams(opts.query);
    path += `?${params.toString()}`;
  }
  if (opts?.hash) {
    path += opts.hash.startsWith("#") ? opts.hash : `#${opts.hash}`;
  }
  return path;
}

/** Map current pathname to the equivalent path in another locale. */
export function swapLocalePath(pathname: string, nextLocale: Locale): string {
  const { locale, rest } = stripLangPrefix(pathname);
  if (!locale) {
    return hrefFor(nextLocale, "home");
  }

  const restClean = rest === "/" ? "" : rest.replace(/^\//, "");
  const segments = restClean ? restClean.split("/") : [];

  if (segments.length === 0) {
    return hrefFor(nextLocale, "home");
  }

  const [first, ...tail] = segments;

  for (const key of Object.keys(localizedPaths) as AppPathKey[]) {
    if (key === "home") continue;
    if (localizedPaths[key][locale] === first) {
      if (key === "workCase") {
        return hrefFor(nextLocale, "workCase", { slug: tail[0] });
      }
      return hrefFor(nextLocale, key);
    }
  }

  // Hash-only marketing sections stay on home with same hash handled by caller.
  return hrefFor(nextLocale, "home");
}

export function hreflangAlternates(
  siteUrl: string,
  key: AppPathKey,
  opts?: { slug?: string },
) {
  const es = `${siteUrl}${hrefFor("es", key, opts)}`;
  const en = `${siteUrl}${hrefFor("en", key, opts)}`;
  return {
    languages: {
      "es-MX": es,
      en: en,
      "x-default": es,
    },
  };
}
