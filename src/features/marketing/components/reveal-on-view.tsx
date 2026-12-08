"use client";

import { useEffect } from "react";

/**
 * Marks `.a23-flow-in` elements as visible once they enter the viewport,
 * so scroll reveals always finish at opacity 1.
 */
export function RevealOnView() {
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>(".a23-flow-in"),
    );

    if (reduceMotion) {
      nodes.forEach((node) => node.classList.add("a23-flow-in--visible"));
      return;
    }

    if (!("IntersectionObserver" in window)) {
      nodes.forEach((node) => node.classList.add("a23-flow-in--visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("a23-flow-in--visible");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    nodes.forEach((node) => observer.observe(node));

    const mutation = new MutationObserver(() => {
      document.querySelectorAll<HTMLElement>(".a23-flow-in").forEach((node) => {
        if (node.classList.contains("a23-flow-in--visible")) return;
        observer.observe(node);
      });
    });
    mutation.observe(document.getElementById("site-content") ?? document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      observer.disconnect();
      mutation.disconnect();
    };
  }, []);

  return null;
}
