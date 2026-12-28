"use client";

import { useState } from "react";
import { translator } from "@/lib/translator";
import { OFFER_PAGES, PAGES } from "@/content/navigation";
import { INDUSTRIES, SERVICES, SOLUTIONS } from "@/content/offers";
import { Button } from "@/components/site/Button";
import Scallop from "@/components/site/Scallop";
import { color, type, wrap } from "@/components/site/styles";

const LISTS = {
  services: { items: SERVICES, action: ["Ver servicios", "See services"] },
  solutions: { items: SOLUTIONS, action: ["Ver soluciones", "See solutions"] },
  industries: {
    items: INDUSTRIES,
    action: ["Ver industrias", "See industries"],
  },
};

export default function Directory({ lang, from }) {
  const L = translator(lang);
  const [tab, setTab] = useState("services");
  const { items, action } = LISTS[tab];

  return (
    <section style={{ background: color.night, color: "#FFFFFF" }}>
      <Scallop from={from} />
      <div
        style={{
          ...wrap,
          paddingTop: "clamp(48px, 6vw, 84px)",
          paddingBottom: "clamp(64px, 8vw, 112px)",
        }}
      >
        <h2 style={type.display}>{L("Directorio", "Directory")}</h2>
        <p style={{ margin: "16px 0 0", fontSize: "21px", maxWidth: "34em" }}>
          {L(
            "Busque por lo que hago, por lo que necesita resolver o por su tipo de negocio.",
            "Look by what I do, what you need to solve or your type of business."
          )}
        </p>
        <div
          role="group"
          aria-label={L("Directorio", "Directory")}
          style={{
            marginTop: "32px",
            display: "flex",
            flexWrap: "wrap",
            gap: "10px",
          }}
        >
          {OFFER_PAGES.map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={tab === key}
              onClick={() => setTab(key)}
              style={{
                minHeight: "58px",
                padding: "0 26px",
                border: `3px solid ${color.yellow}`,
                background: tab === key ? color.yellow : "transparent",
                color: tab === key ? color.ink : "#FFFFFF",
                font: "inherit",
                fontSize: "21px",
                fontWeight: 700,
                cursor: "pointer",
                transition: "background .2s, color .2s",
              }}
            >
              {L(...PAGES[key].name)}
            </button>
          ))}
        </div>
        <ul
          key={tab}
          className="directory-list"
          style={{
            listStyle: "none",
            margin: "32px 0 0",
            padding: 0,
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
            gap: "0 48px",
          }}
        >
          {items.map(({ title, summary, outcome = summary }) => (
            <li
              key={title[1]}
              style={{ borderTop: "1px solid #5A5780", padding: "22px 0 24px" }}
            >
              <h3
                style={{
                  margin: 0,
                  fontSize: "clamp(24px, 2.3vw, 32px)",
                  lineHeight: 1.12,
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                }}
              >
                {L(...title)}
              </h3>
              <p
                style={{
                  margin: "8px 0 0",
                  fontSize: "18px",
                  color: "#D9D6F2",
                }}
              >
                {L(...outcome)}
              </p>
            </li>
          ))}
        </ul>
        <Button
          href={`/${lang}${PAGES[tab].path}`}
          background={color.yellow}
          color={color.ink}
          style={{ marginTop: "12px" }}
        >
          {L(...action)}
        </Button>
      </div>
    </section>
  );
}
