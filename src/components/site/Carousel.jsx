"use client";

import { useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import { translator } from "@/lib/translator";

const GAP = 24;
const AUTOPLAY_MS = 2400;
const EDGE = "max(clamp(20px, 5vw, 72px), calc((100vw - 1152px) / 2))";

const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Arrow({ label, onClick, background, color, d }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      style={{
        width: "52px",
        height: "52px",
        borderRadius: "50%",
        border: 0,
        background,
        color,
        display: "grid",
        placeItems: "center",
        cursor: "pointer",
        padding: 0,
      }}
    >
      <svg
        aria-hidden="true"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d={d} />
      </svg>
    </button>
  );
}

// With autoPlay the pictures advance while they are on screen, once, and stop
// for good as soon as someone touches them.
export default function Carousel({
  lang,
  title,
  label,
  items,
  buttonColor,
  arrowColor,
  autoPlay = false,
}) {
  const L = translator(lang);
  const root = useRef(null);
  const track = useRef(null);

  const move = useCallback((direction) => {
    const el = track.current;
    el.scrollBy({
      left: direction * (el.children[0].getBoundingClientRect().width + GAP),
      behavior: reducedMotion() ? "auto" : "smooth",
    });
  }, []);

  useEffect(() => {
    if (!autoPlay || reducedMotion()) return;

    const box = root.current;
    const el = track.current;
    const events = ["pointerdown", "wheel", "touchstart", "keydown"];
    let timer;

    const observer = new IntersectionObserver(
      ([entry]) => {
        clearInterval(timer);
        if (!entry.isIntersecting) return;
        timer = setInterval(() => {
          if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 8) stop();
          else move(1);
        }, AUTOPLAY_MS);
      },
      { threshold: 0.6 }
    );

    function stop() {
      clearInterval(timer);
      observer.disconnect();
    }

    observer.observe(el);
    events.forEach((name) =>
      box.addEventListener(name, stop, { passive: true })
    );

    return () => {
      stop();
      events.forEach((name) => box.removeEventListener(name, stop));
    };
  }, [autoPlay, move]);

  return (
    <div ref={root} style={{ marginTop: "clamp(36px, 4vw, 56px)" }}>
      <div
        style={{
          maxWidth: "1296px",
          margin: "0 auto",
          boxSizing: "border-box",
          padding: "0 clamp(20px, 5vw, 72px) 20px",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px 32px",
        }}
      >
        <h3
          style={{
            margin: 0,
            fontSize: "26px",
            lineHeight: 1.2,
            fontWeight: 700,
          }}
        >
          {title}
        </h3>
        <div style={{ display: "flex", gap: "10px" }}>
          <Arrow
            label={L("Foto anterior", "Previous picture")}
            onClick={() => move(-1)}
            background={buttonColor}
            color={arrowColor}
            d="M15 5l-7 7 7 7"
          />
          <Arrow
            label={L("Foto siguiente", "Next picture")}
            onClick={() => move(1)}
            background={buttonColor}
            color={arrowColor}
            d="M9 5l7 7-7 7"
          />
        </div>
      </div>
      <ul
        ref={track}
        tabIndex={0}
        aria-label={label}
        style={{
          listStyle: "none",
          margin: 0,
          padding: `0 ${EDGE}`,
          display: "flex",
          gap: `${GAP}px`,
          overflowX: "auto",
          scrollSnapType: "x mandatory",
          scrollPadding: `0 ${EDGE}`,
          scrollbarWidth: "none",
        }}
      >
        {items.map((item) => (
          <li
            key={item.src}
            style={{ flex: "0 0 min(84vw, 820px)", scrollSnapAlign: "start" }}
          >
            <Image
              src={item.src}
              alt={item.alt}
              width={item.width}
              height={item.height}
              sizes="(max-width: 976px) 84vw, 820px"
              style={{
                display: "block",
                width: "100%",
                height: "auto",
                aspectRatio: 1.6,
                objectFit: "cover",
                objectPosition: "0 0",
              }}
            />
            <p
              style={{ margin: "14px 0 0", fontSize: "19px", fontWeight: 600 }}
            >
              {item.caption}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
