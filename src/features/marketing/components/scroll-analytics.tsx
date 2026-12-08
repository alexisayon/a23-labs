"use client";

import { useEffect, useRef } from "react";

import { track } from "@/features/marketing/analytics/track";

const MARKS = [25, 50, 75, 100] as const;

export function ScrollAnalytics() {
  const seen = useRef(new Set<number>());

  useEffect(() => {
    function onScroll() {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const pct = Math.min(100, Math.round((window.scrollY / scrollable) * 100));
      for (const mark of MARKS) {
        if (pct >= mark && !seen.current.has(mark)) {
          seen.current.add(mark);
          track("scroll_depth", { percent: mark });
        }
      }
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return null;
}
