"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { translator } from "@/lib/translator";

// Same query as in site.css.
const PINNED =
  "(prefers-reduced-motion: no-preference) and (min-height: 520px)";
const SWIPE_PX = 40;

const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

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

function Picture({ item }) {
  return (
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
        // Holds the place while the picture arrives.
        background: "rgba(128, 128, 128, 0.18)",
      }}
    />
  );
}

// Scrolling down the page moves the pictures sideways; after the last one the
// page goes on. The arrows and a swipe work too, and a button skips the rest.
// People who prefer less motion get a plain row they can swipe.
export default function ScrollGallery({
  lang,
  title,
  label,
  items,
  buttonColor,
  arrowColor,
}) {
  const L = translator(lang);
  const root = useRef(null);
  const stage = useRef(null);
  const view = useRef(null);
  const track = useRef(null);
  const touch = useRef(null);
  const [index, setIndex] = useState(0);
  const last = items.length - 1;

  // How far the page scrolls while the gallery is in place.
  const measure = () => {
    const box = root.current.getBoundingClientRect();
    const pinnedAt = parseFloat(getComputedStyle(stage.current).top) || 0;
    return {
      start: window.scrollY + box.top - pinnedAt,
      length: box.height - stage.current.offsetHeight,
      end: window.scrollY + box.bottom - pinnedAt,
    };
  };

  useEffect(() => {
    const query = window.matchMedia(PINNED);
    let frame = 0;

    const draw = () => {
      frame = 0;
      if (!query.matches) {
        track.current.style.transform = "";
        return;
      }
      const { start, length } = measure();
      const progress = clamp((window.scrollY - start) / length, 0, 1);
      const travel = track.current.offsetWidth - view.current.clientWidth;
      track.current.style.transform = `translate3d(${-progress * travel}px, 0, 0)`;
      setIndex(Math.round(progress * last));
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(draw);
    };

    draw();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    query.addEventListener("change", schedule);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      query.removeEventListener("change", schedule);
    };
  }, [last]);

  const isPinned = () => window.matchMedia(PINNED).matches;

  const goTo = (i) => {
    const { start, length } = measure();
    window.scrollTo({ top: start + (i / last) * length, behavior: "smooth" });
  };

  // A link reached with the keyboard may be off to the side.
  const reveal = (i) => {
    if (!isPinned() || i === index) return;
    view.current.scrollLeft = 0;
    goTo(i);
  };

  const move = (direction) => {
    if (isPinned()) {
      goTo(clamp(index + direction, 0, last));
      return;
    }
    const [first, second] = track.current.children;
    view.current.scrollBy({
      left: direction * (second.offsetLeft - first.offsetLeft),
    });
  };

  const skip = () =>
    window.scrollTo({ top: measure().end, behavior: "smooth" });

  const onTouchStart = ({ touches }) => {
    touch.current = { x: touches[0].clientX, y: touches[0].clientY };
  };
  const onTouchEnd = ({ changedTouches }) => {
    if (!touch.current || !isPinned()) return;
    const x = changedTouches[0].clientX - touch.current.x;
    const y = changedTouches[0].clientY - touch.current.y;
    if (Math.abs(x) > SWIPE_PX && Math.abs(x) > Math.abs(y)) {
      move(x < 0 ? 1 : -1);
    }
  };

  return (
    <div ref={root} className="gallery" style={{ "--steps": last }}>
      <div ref={stage} className="gallery-stage">
        <div className="gallery-bar">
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
        <div
          ref={view}
          className="gallery-view"
          role="group"
          aria-label={label}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <ul ref={track} className="gallery-track">
            {items.map((item, i) => (
              <li key={item.src}>
                {item.href ? (
                  <a href={item.href} tabIndex={-1} aria-hidden="true">
                    <Picture item={item} />
                  </a>
                ) : (
                  <Picture item={item} />
                )}
                <p
                  style={{
                    margin: "14px 0 0",
                    fontSize: "19px",
                    fontWeight: 600,
                  }}
                >
                  {item.caption}
                </p>
                {item.href && (
                  <a
                    href={item.href}
                    aria-label={`${item.action}: ${item.caption}`}
                    className="gallery-link"
                    onFocus={() => reveal(i)}
                  >
                    {item.action}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
        <div className="gallery-foot">
          <span>
            {index + 1} {L("de", "of")} {items.length}
          </span>
          <button type="button" onClick={skip}>
            {L("Saltar las fotos", "Skip the pictures")}
          </button>
        </div>
      </div>
    </div>
  );
}
