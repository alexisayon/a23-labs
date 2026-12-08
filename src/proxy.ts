import { type NextRequest } from "next/server";

import { handleMarketingLocale } from "@/features/marketing/i18n/proxy-locale";
import { updateSession } from "@/lib/supabase/middleware";

export async function proxy(request: NextRequest) {
  const localeResponse = handleMarketingLocale(request);

  if (localeResponse) {
    const isRedirect =
      localeResponse.status >= 300 && localeResponse.status < 400;
    const isRewrite = Boolean(
      localeResponse.headers.get("x-middleware-rewrite"),
    );

    if (isRedirect || isRewrite) {
      return localeResponse;
    }

    // Already on /es or /en — keep locale cookie and continue to auth proxy.
    const sessionResponse = await updateSession(request);
    for (const cookie of localeResponse.cookies.getAll()) {
      sessionResponse.cookies.set(cookie);
    }
    return sessionResponse;
  }

  return updateSession(request);
}

export const proxyConfig = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
