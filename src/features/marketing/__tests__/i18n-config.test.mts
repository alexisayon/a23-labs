/**
 * Self-contained tests for locale routing helpers.
 * Duplicates pure logic so Node can run without Next `@/` path aliases.
 */
import assert from "node:assert/strict";
import { describe, it } from "node:test";

type Locale = "es" | "en";
type AppPathKey = "home" | "privacy" | "workCase" | "rescue" | "redesign";

const defaultLocale: Locale = "es";

const localizedPaths: Record<AppPathKey, Record<Locale, string>> = {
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

function isLocale(value: unknown): value is Locale {
  return value === "es" || value === "en";
}

function detectLocaleFromHeader(acceptLanguage: string | null): Locale {
  if (!acceptLanguage) return defaultLocale;
  const lowered = acceptLanguage.toLowerCase();
  if (lowered.includes("en") && !lowered.includes("es")) return "en";
  if (/(^|,)\s*en\b/.test(lowered) && !/(^|,)\s*es\b/.test(lowered)) {
    return "en";
  }
  const parts = lowered.split(",").map((part) => part.trim().split(";")[0]);
  for (const part of parts) {
    if (part.startsWith("es")) return "es";
    if (part.startsWith("en")) return "en";
  }
  return defaultLocale;
}

function stripLangPrefix(pathname: string): {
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

function hrefFor(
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

function swapLocalePath(pathname: string, nextLocale: Locale): string {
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

  return hrefFor(nextLocale, "home");
}

describe("marketing i18n config", () => {
  it("defaults Accept-Language to Spanish", () => {
    assert.equal(detectLocaleFromHeader(null), "es");
    assert.equal(detectLocaleFromHeader("fr-FR,fr;q=0.9"), "es");
  });

  it("detects English from Accept-Language", () => {
    assert.equal(detectLocaleFromHeader("en-US,en;q=0.9"), "en");
  });

  it("builds localized hrefs", () => {
    assert.equal(hrefFor("es", "home"), "/es");
    assert.equal(hrefFor("en", "privacy"), "/en/privacy");
    assert.equal(hrefFor("es", "rescue"), "/es/rescate-de-software");
    assert.equal(
      hrefFor("en", "workCase", { slug: "refut" }),
      "/en/work/refut",
    );
  });

  it("swaps locale while preserving page kind", () => {
    assert.equal(
      swapLocalePath("/es/rescate-de-software", "en"),
      "/en/unsupported-software-rescue",
    );
    assert.equal(swapLocalePath("/en/privacy", "es"), "/es/privacidad");
    assert.equal(swapLocalePath("/es/trabajo/refut", "en"), "/en/work/refut");
  });
});
