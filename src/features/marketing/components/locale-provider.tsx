"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
} from "react";
import { usePathname, useRouter } from "next/navigation";

import {
  localeCookieName,
  swapLocalePath,
} from "@/features/marketing/i18n/config";
import type { Dictionary, Locale } from "@/features/marketing/localizations";
import { track } from "@/features/marketing/analytics/track";

type LocaleContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  copy: Dictionary;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({
  locale,
  copy,
  children,
}: {
  locale: Locale;
  copy: Dictionary;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.lang = locale === "es" ? "es" : "en";
    document.cookie = `${localeCookieName}=${locale};path=/;max-age=${60 * 60 * 24 * 365};samesite=lax`;
  }, [locale]);

  const setLocale = useCallback(
    (next: Locale) => {
      if (next === locale) return;
      track("language_change", { from: locale, to: next });
      document.cookie = `${localeCookieName}=${next};path=/;max-age=${60 * 60 * 24 * 365};samesite=lax`;
      const target = swapLocalePath(pathname || `/${locale}`, next);
      router.push(target);
    },
    [locale, pathname, router],
  );

  const value = useMemo(
    () => ({ locale, setLocale, copy }),
    [locale, setLocale, copy],
  );

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocale() {
  const value = useContext(LocaleContext);
  if (!value) {
    throw new Error("useLocale must be used within LocaleProvider");
  }
  return value;
}

export function SkipLink() {
  const { copy } = useLocale();
  return (
    <a href="#main" className="a23-skip">
      {copy.a11y.skip}
    </a>
  );
}

export function LanguageSwitch({ className }: { className?: string }) {
  const { locale, setLocale, copy } = useLocale();

  return (
    <div role="group" aria-label={copy.a11y.language} className={className}>
      {(["es", "en"] as const).map((code) => {
        const active = locale === code;
        return (
          <button
            key={code}
            type="button"
            aria-label={`${copy.a11y.language}: ${code.toUpperCase()}`}
            aria-pressed={active}
            aria-current={active ? "true" : undefined}
            onClick={() => setLocale(code)}
            className={
              active
                ? "a23-caption inline-flex min-h-11 min-w-11 items-center justify-center px-2 text-[#F26A38]"
                : "a23-caption inline-flex min-h-11 min-w-11 items-center justify-center px-2 text-[var(--a23-caption)] transition-colors hover:text-[#F3F0E8]"
            }
          >
            {code}
          </button>
        );
      })}
    </div>
  );
}
