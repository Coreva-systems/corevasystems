"use client";

import { useEffect, useRef, useState } from "react";
import { translator } from "@/lib/translator";

// A short silent demo. It plays while it is on screen, except for people who
// asked for less motion or have a slow or data-saving connection: they see the
// first frame and a play button.
export default function DemoVideo({ lang, video, label }) {
  const L = translator(lang);
  const ref = useRef(null);
  const paused = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = ref.current;
    const { saveData, effectiveType = "" } = navigator.connection || {};
    paused.current =
      Boolean(saveData) ||
      /2g|3g/.test(effectiveType) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) el.pause();
        else if (!paused.current) el.play().catch(() => {});
      },
      { threshold: 0.35 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const el = ref.current;
    paused.current = !el.paused;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  };

  return (
    <>
      <video
        ref={ref}
        poster={video.poster}
        width={video.width}
        height={video.height}
        aria-label={label}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source src={video.src} type="video/mp4" />
      </video>
      <button type="button" className="demo-toggle" onClick={toggle}>
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18">
          <path
            fill="currentColor"
            d={
              playing
                ? "M3 2h4v14H3zM11 2h4v14h-4z"
                : "M4 1.500l12 7.500-12 7.500z"
            }
          />
        </svg>
        {playing ? L("Pausar", "Pause") : L("Ver la demo", "Play the demo")}
      </button>
    </>
  );
}
