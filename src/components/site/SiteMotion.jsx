"use client";

import { useEffect } from "react";

// Marks [data-anim] elements with data-on while they are on screen; the
// animations themselves live in site.css. Also remembers that the loading
// screen was already shown, so it appears once per visit.
export default function SiteMotion() {
  useEffect(() => {
    const seen = setTimeout(() => {
      document.documentElement.dataset.visited = "";
      try {
        sessionStorage.setItem("coreva-visited", "1");
      } catch {
        // Storage can be blocked; the loading screen just shows again.
      }
    }, 2600);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => clearTimeout(seen);
    }

    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ target, isIntersecting }) =>
          target.toggleAttribute("data-on", isIntersecting)
        ),
      { threshold: 0.3 }
    );

    document
      .querySelectorAll("[data-anim]")
      .forEach((el) => observer.observe(el));

    return () => {
      clearTimeout(seen);
      observer.disconnect();
    };
  }, []);

  return null;
}
