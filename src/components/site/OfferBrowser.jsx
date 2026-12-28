"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { translator } from "@/lib/translator";
import { OFFERS, offerId } from "@/content/offers";
import { Button } from "@/components/site/Button";
import Check from "@/components/site/Check";
import LinkPending from "@/components/site/LinkPending";

// A list on one side and the details of the selected item on the other.
export default function OfferBrowser({ lang, list }) {
  const L = translator(lang);
  const items = OFFERS[list];
  const [selected, setSelected] = useState(0);
  const root = useRef(null);
  const offer = items[selected];

  // The menu links to one offer, such as /services#mobile-apps.
  useEffect(() => {
    const openLinked = () => {
      const id = window.location.hash.slice(1);
      const linked = items.findIndex((item) => offerId(item) === id);
      if (linked >= 0) setSelected(linked);
    };
    openLinked();
    const onChange = () => {
      openLinked();
      root.current.scrollIntoView({ block: "start" });
    };
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, [items]);

  return (
    <section ref={root} className="wrap offers">
      <div
        role="group"
        className="offer-menu"
        aria-label={L("Escoja uno", "Pick one")}
      >
        {items.map(({ title }, i) => (
          <button
            key={title[1]}
            type="button"
            aria-pressed={selected === i}
            onClick={(e) => {
              setSelected(i);
              e.currentTarget.scrollIntoView({
                block: "nearest",
                inline: "center",
              });
            }}
          >
            {L(...title)}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="offer-panel">
        <article key={selected}>
          <h2 className="h2">{L(...offer.title)}</h2>
          <p className="lead">{L(...offer.summary)}</p>
          <ul className="checks">
            {offer.points.map((point) => (
              <li key={point[1]}>
                <Check />
                {L(...point)}
              </li>
            ))}
          </ul>
          <p className="offer-proof">
            {L(...offer.proof)}{" "}
            {offer.href && (
              <Link href={`/${lang}${offer.href}`} className="text-link">
                {L("Ver más", "See more")}
                <LinkPending />
              </Link>
            )}
          </p>
          <Button href={`/${lang}/contact`}>
            {L("Preguntar por esto", "Ask about this")}
          </Button>
        </article>
      </div>
    </section>
  );
}
