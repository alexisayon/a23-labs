"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

import { track } from "@/features/marketing/analytics/track";
import { CtaLink } from "@/features/marketing/components/cta";
import {
  LanguageSwitch,
  useLocale,
} from "@/features/marketing/components/locale-provider";
import { Monogram } from "@/features/marketing/components/monogram";
import { hrefFor } from "@/features/marketing/i18n/config";
import { cn } from "@/lib/utils";

const SECTION_IDS = [
  "work",
  "services",
  "approach",
  "process",
  "diagnosis",
  "faq",
  "contact",
] as const;

export function SiteHeader() {
  const { locale, copy } = useLocale();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const wasOpen = useRef(false);
  const restoreFocus = useRef(false);
  const panelId = useId();
  const home = hrefFor(locale, "home");

  function releasePage() {
    document.getElementById("site-content")?.removeAttribute("inert");
    document.body.style.overflow = "";
  }

  function closeMenu(options?: { restoreFocus?: boolean }) {
    restoreFocus.current = Boolean(options?.restoreFocus);
    releasePage();
    setOpen(false);
  }

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (!media.matches) return;
      restoreFocus.current = false;
      document.getElementById("site-content")?.removeAttribute("inert");
      document.body.style.overflow = "";
      setOpen(false);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const elements = SECTION_IDS.map((id) =>
      document.getElementById(id),
    ).filter((node): node is HTMLElement => Boolean(node));
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) setActiveSection(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const content = document.getElementById("site-content");
    if (open) {
      content?.setAttribute("inert", "");
      document.body.style.overflow = "hidden";
      firstLinkRef.current?.focus();
    } else if (wasOpen.current && restoreFocus.current) {
      menuButtonRef.current?.focus();
    }
    wasOpen.current = open;
    restoreFocus.current = false;
    return () => {
      content?.removeAttribute("inert");
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      restoreFocus.current = true;
      releasePage();
      setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b bg-[#151515]",
        scrolled || open ? "border-[var(--a23-line)]" : "border-transparent",
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-[var(--a23-page-max)] items-center justify-between gap-4 px-[var(--a23-page-gutter)]">
        <Link
          href={home}
          className="inline-flex min-h-11 items-center gap-2.5 text-[#F3F0E8] transition-colors hover:text-[#F26A38]"
        >
          <Monogram className="size-7" />
          <span className="a23-display text-lg lowercase tracking-[-0.05em]">
            a23 labs
          </span>
        </Link>

        <nav
          className="hidden items-center gap-5 xl:gap-7 lg:flex"
          aria-label={copy.a11y.primaryNav}
        >
          {copy.nav.items.map((item) => {
            const sectionId = item.href.replace("#", "");
            const current = activeSection === sectionId;
            return (
              <a
                key={item.href}
                href={`${home}${item.href}`}
                aria-current={current ? "true" : undefined}
                className={cn(
                  "a23-caption inline-flex min-h-11 items-center transition-colors",
                  current
                    ? "text-[#F26A38]"
                    : "text-[var(--a23-caption)] hover:text-[#F3F0E8]",
                )}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitch className="flex" />
          <CtaLink
            href={`${home}#contact`}
            variant="outline"
            className="hidden sm:inline-flex"
            onClick={() => track("cta_click", { location: "header" })}
          >
            {copy.hero.primary}
          </CtaLink>
          <button
            ref={menuButtonRef}
            type="button"
            className="a23-caption inline-flex min-h-11 min-w-11 items-center justify-center px-2 uppercase lg:hidden"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() =>
              open ? closeMenu({ restoreFocus: true }) : setOpen(true)
            }
          >
            {open ? copy.nav.close : copy.nav.menu}
          </button>
        </div>
      </div>

      <nav
        id={panelId}
        aria-label={copy.a11y.mobileNav}
        className={cn(
          "fixed inset-x-0 bottom-0 top-16 z-40 flex-col bg-[#151515] px-6 py-8 lg:hidden",
          open ? "flex" : "hidden",
        )}
      >
        <ul className="flex flex-col">
          {copy.nav.items.map((item, index) => {
            const sectionId = item.href.replace("#", "");
            const current = activeSection === sectionId;
            return (
              <li key={item.href} className="border-b border-[var(--a23-line)]">
                <a
                  ref={index === 0 ? firstLinkRef : undefined}
                  href={`${home}${item.href}`}
                  aria-current={current ? "true" : undefined}
                  className={cn(
                    "a23-display flex min-h-16 items-center text-4xl tracking-[-0.04em]",
                    current && "text-[#F26A38]",
                  )}
                  onClick={() => closeMenu()}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
        <CtaLink
          href={`${home}#contact`}
          className="mt-8 sm:hidden"
          onClick={() => {
            track("cta_click", { location: "header_mobile" });
            closeMenu();
          }}
        >
          {copy.hero.primary}
        </CtaLink>
      </nav>
    </header>
  );
}
