"use client";

import { useState } from "react";
import Link from "next/link";
import { translator } from "@/lib/translator";
import { INDUSTRIES, SERVICES, SOLUTIONS } from "@/content/offers";
import { Button } from "@/components/site/Button";
import Check from "@/components/site/Check";
import { color, wrap } from "@/components/site/styles";

const LISTS = {
  services: SERVICES,
  solutions: SOLUTIONS,
  industries: INDUSTRIES,
};

// A list on one side and a shop on the other. Picking an item changes the shop
// and its door swings open.
export default function OfferBrowser({ lang, list }) {
  const L = translator(lang);
  const items = LISTS[list];
  const [selected, setSelected] = useState(0);
  const offer = items[selected];
  const awning = offer.color === color.blue ? color.navy : color.ink;

  return (
    <section>
      <div
        style={{
          ...wrap,
          paddingTop: "clamp(32px, 4vw, 56px)",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "flex-start",
          gap: "32px 56px",
        }}
      >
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
        <div
          aria-live="polite"
          style={{
            flex: "999 1 560px",
            minWidth: 0,
            padding: "0 8px",
            boxSizing: "border-box",
          }}
        >
          <article key={selected} style={{ color: offer.ink }}>
            <div
              aria-hidden="true"
              style={{ height: "20px", margin: "0 -8px", background: awning }}
            />
            <div
              style={{
                background: offer.color,
                padding: "clamp(24px, 3vw, 44px) clamp(20px, 3vw, 44px) 0",
              }}
            >
              <h2
                style={{
                  margin: 0,
                  fontSize: "clamp(34px, 4vw, 56px)",
                  lineHeight: 1.02,
                  fontWeight: 700,
                  letterSpacing: "-0.03em",
                }}
              >
                {L(...offer.title)}
              </h2>
              <p
                style={{
                  margin: "12px 0 0",
                  fontSize: "21px",
                  lineHeight: 1.45,
                  maxWidth: "30em",
                }}
              >
                {L(...offer.summary)}
              </p>
              <div
                style={{
                  marginTop: "30px",
                  display: "flex",
                  alignItems: "flex-end",
                  gap: "clamp(16px, 2.4vw, 32px)",
                }}
              >
                <div style={{ flex: 1, minWidth: 0, paddingBottom: "36px" }}>
                  <div
                    aria-hidden="true"
                    style={{
                      height: "32px",
                      margin: "0 -7px",
                      background: `repeating-linear-gradient(90deg, ${awning} 0 24px, #FFFFFF 24px 48px)`,
                      borderRadius: "0 0 10px 10px",
                    }}
                  />
                  <ul
                    style={{
                      listStyle: "none",
                      margin: 0,
                      padding: "26px clamp(16px, 2vw, 28px) 30px",
                      background: "#FFFFFF",
                      color: color.ink,
                      display: "flex",
                      flexDirection: "column",
                      gap: "16px",
                      fontSize: "20px",
                      lineHeight: 1.35,
                      fontWeight: 600,
                    }}
                  >
                    {offer.points.map((point) => (
                      <li
                        key={point[1]}
                        style={{
                          display: "flex",
                          gap: "14px",
                          alignItems: "flex-start",
                        }}
                      >
                        <Check />
                        <span>{L(...point)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div
                  aria-hidden="true"
                  style={{
                    flex: "none",
                    width: "clamp(64px, 8vw, 104px)",
                    height: "250px",
                    background: "#FFE7A3",
                    display: "flex",
                  }}
                >
                  <span className="offer-door" style={{ background: awning }}>
                    <span />
                  </span>
                </div>
              </div>
            </div>
            <div
              aria-hidden="true"
              style={{
                height: "16px",
                margin: "0 -8px",
                background: "#D6D5E0",
                borderBottom: `8px solid ${color.ink}`,
              }}
            />
            <div
              style={{
                color: color.ink,
                paddingTop: "24px",
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "16px 32px",
              }}
            >
              <p
                style={{
                  margin: 0,
                  flex: "1 1 300px",
                  minWidth: 0,
                  fontSize: "19px",
                }}
              >
                {L(...offer.proof)}{" "}
                {offer.href && (
                  <Link
                    href={`/${lang}${offer.href}`}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      minHeight: "44px",
                      fontWeight: 700,
                      textDecoration: "underline",
                      textUnderlineOffset: "5px",
                    }}
                  >
                    {L("Ver más", "See more")}
                  </Link>
                )}
              </p>
              <Button href={`/${lang}/contact`}>
                {L("Preguntar por esto", "Ask about this")}
              </Button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
