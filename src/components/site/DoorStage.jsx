"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { translator } from "@/lib/translator";
import LinkPending from "@/components/site/LinkPending";

const SLIDE_MS = 5000;

// The logo, large: its door swings open and our products show through it. They
// change by themselves until someone picks one.
export default function DoorStage({ lang, slides }) {
  const L = translator(lang);
  const [active, setActive] = useState(0);
  const [picked, setPicked] = useState(false);
  const root = useRef(null);
  const current = slides[active];

  useEffect(() => {
    if (picked || slides.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timer;
    const observer = new IntersectionObserver(([entry]) => {
      clearInterval(timer);
      if (!entry.isIntersecting) return;
      timer = setInterval(
        () => setActive((i) => (i + 1) % slides.length),
        SLIDE_MS
      );
    });
    observer.observe(root.current);

    return () => {
      clearInterval(timer);
      observer.disconnect();
    };
  }, [picked, slides.length]);

  return (
    <div ref={root} className="door">
      <div className="door-stage">
        <span aria-hidden="true" className="door-frame" />
        <div className="door-view">
          <div className="door-screens">
            {slides.map(({ slug, src, alt }, i) => (
              <Image
                key={slug}
                src={src}
                alt={i === active ? alt : ""}
                aria-hidden={i !== active}
                fill
                priority={i === 0}
                sizes="(max-width: 1000px) 95vw, 60vw"
                className={i === active ? "is-active" : undefined}
              />
            ))}
          </div>
        </div>
        <span aria-hidden="true" className="door-leaf">
          <span />
        </span>
      </div>
      <div className="door-bar">
        <div
          role="group"
          aria-label={L("Escoja un proyecto", "Pick a project")}
          className="door-tabs"
        >
          {slides.map(({ slug, name }, i) => (
            <button
              key={slug}
              type="button"
              aria-pressed={i === active}
              onClick={() => {
                setPicked(true);
                setActive(i);
              }}
            >
              {name}
            </button>
          ))}
        </div>
        <Link href={`/${lang}/projects/${current.slug}`} className="text-link">
          {L("Ver", "See")} {current.name}
          <LinkPending />
        </Link>
      </div>
    </div>
  );
}
