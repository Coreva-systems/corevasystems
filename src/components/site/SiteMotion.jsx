"use client";

import { useEffect } from "react";

// Remembers that the loading screen was already shown, so it appears once per
// visit. The root layout reads this before the first paint.
export default function SiteMotion() {
  useEffect(() => {
    const seen = setTimeout(() => {
      document.documentElement.dataset.visited = "";
      try {
        sessionStorage.setItem("coreva-visited", "1");
      } catch {
        // Storage can be blocked; the loading screen just shows again.
      }
    }, 2800);
    return () => clearTimeout(seen);
  }, []);

  return null;
}
