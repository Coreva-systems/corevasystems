"use client";

import { useEffect } from "react";

// Tawk.to weighs more than the rest of the site, so it isn't loaded on slow or
// data-saving connections. The contact page still works there.
export default function LiveChat({ propertyId, widgetId }) {
  useEffect(() => {
    const { saveData, effectiveType = "" } = navigator.connection || {};
    if (saveData || effectiveType.includes("2g")) return;

    const load = () => {
      // On phones the chat bubble sits above the bottom menu.
      window.Tawk_API = window.Tawk_API || {};
      window.Tawk_API.customStyle = {
        visibility: {
          desktop: { position: "br", xOffset: 20, yOffset: 20 },
          mobile: { position: "br", xOffset: 10, yOffset: 76 },
        },
      };
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://embed.tawk.to/${propertyId}/${widgetId}`;
      script.crossOrigin = "*";
      document.body.appendChild(script);
    };

    const timer = setTimeout(load, 4000);
    return () => clearTimeout(timer);
  }, [propertyId, widgetId]);

  return null;
}
