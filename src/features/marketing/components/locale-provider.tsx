"use client";

import { createContext, useContext, useEffect, useSyncExternalStore } from "react";

import {
  isLocale,
  localizations,
  type Dictionary,
  type Locale,
} from "@/features/marketing/localizations";

const STORAGE_KEY = "a23-locale";
const LOCALE_EVENT = "a23-locale-change";

function subscribeLocale(onStoreChange: () => void) {
  window.addEventListener(LOCALE_EVENT, onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener(LOCALE_EVENT, onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

function readLocale(): Locale {
  const saved = window.localStorage.getItem(STORAGE_KEY);
  return isLocale(saved) ? saved : "es";
}

function readServerLocale(): Locale {
  return "es";
}

type LocaleContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  copy: Dictionary;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = useSyncExternalStore(
    subscribeLocale,
    readLocale,
    readServerLocale,
  );

  function setLocale(next: Locale) {
    window.localStorage.setItem(STORAGE_KEY, next);
    window.dispatchEvent(new Event(LOCALE_EVENT));
  }

  useEffect(() => {
    document.documentElement.lang = locale === "es" ? "es" : "en";
    document.title = localizations[locale].brand.documentTitle;

    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute(
        "content",
        locale === "es"
          ? "Estudio independiente en México: productos digitales, apps web, automatización, rescate de sistemas sin soporte y rediseño."
          : "Independent studio in Mexico: digital products, web apps, automation, unsupported-system rescue, and redesign.",
      );
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute("content", localizations[locale].brand.documentTitle);
    }

    const ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale) {
      ogLocale.setAttribute("content", locale === "es" ? "es_MX" : "en_US");
    }

    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    if (twitterTitle) {
      twitterTitle.setAttribute(
        "content",
        localizations[locale].brand.documentTitle,
      );
    }
  }, [locale]);

  return (
    <LocaleContext.Provider
      value={{ locale, setLocale, copy: localizations[locale] }}
    >
      {children}
    </LocaleContext.Provider>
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
