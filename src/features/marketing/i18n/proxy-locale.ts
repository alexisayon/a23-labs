import { NextResponse, type NextRequest } from "next/server";

import {
  defaultLocale,
  detectLocaleFromHeader,
  isBotUserAgent,
  localeCookieName,
  locales,
  stripLangPrefix,
} from "@/features/marketing/i18n/config";
import { isLocale, type Locale } from "@/features/marketing/localizations";

const SKIP_PREFIXES = [
  "/api",
  "/dashboard",
  "/login",
  "/register",
  "/reset-password",
  "/_next",
  "/llms.txt",
  "/index.md",
  "/robots.txt",
  "/sitemap.xml",
  "/manifest.webmanifest",
  "/icon",
  "/apple-icon",
  "/opengraph-image",
  "/twitter-image",
];

function shouldSkip(pathname: string) {
  if (pathname.includes(".")) {
    // Static assets and metadata file routes with extensions
    if (
      pathname.endsWith(".xml") ||
      pathname.endsWith(".txt") ||
      pathname.endsWith(".md") ||
      pathname.endsWith(".ico") ||
      pathname.endsWith(".svg") ||
      pathname.endsWith(".webmanifest")
    ) {
      return true;
    }
  }
  return SKIP_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

function cookieLocale(request: NextRequest): Locale | null {
  const value = request.cookies.get(localeCookieName)?.value;
  return isLocale(value) ? value : null;
}

export function handleMarketingLocale(request: NextRequest): NextResponse | null {
  const { pathname } = request.nextUrl;

  if (shouldSkip(pathname)) return null;

  const { locale: pathLocale } = stripLangPrefix(pathname);

  if (pathLocale) {
    const response = NextResponse.next();
    response.cookies.set(localeCookieName, pathLocale, {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
    });
    return response;
  }

  // Root or unprefixed marketing paths → choose locale once.
  const preferred =
    cookieLocale(request) ??
    detectLocaleFromHeader(request.headers.get("accept-language"));

  const targetPath =
    pathname === "/"
      ? `/${preferred}`
      : `/${preferred}${pathname.startsWith("/") ? pathname : `/${pathname}`}`;

  const url = request.nextUrl.clone();
  url.pathname = targetPath;

  // Bots: rewrite (no redirect) so crawlers get content at the requested URL
  // without a redirect chain. Humans get a single redirect.
  if (isBotUserAgent(request.headers.get("user-agent"))) {
    const rewrite = NextResponse.rewrite(url);
    rewrite.cookies.set(localeCookieName, preferred, {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
    });
    return rewrite;
  }

  const redirect = NextResponse.redirect(url);
  redirect.cookies.set(localeCookieName, preferred, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });
  return redirect;
}

export function isSupportedLocaleSegment(segment: string) {
  return (locales as readonly string[]).includes(segment);
}

export { defaultLocale };
