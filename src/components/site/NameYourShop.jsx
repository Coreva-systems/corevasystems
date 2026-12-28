"use client";

import { useEffect, useRef, useState } from "react";
import { translator } from "@/lib/translator";
import { Button } from "@/components/site/Button";
import ShopScene from "@/components/site/ShopScene";
import { color, type, wrap } from "@/components/site/styles";

const COLORS = [
  { hex: color.pink, name: ["Rosado", "Pink"] },
  { hex: color.yellow, name: ["Amarillo", "Yellow"] },
  { hex: color.green, name: ["Verde", "Green"] },
  { hex: color.blue, name: ["Azul", "Blue"], ink: "#FFFFFF" },
  { hex: color.orange, name: ["Naranja", "Orange"] },
];

const STEPS = [
  [
    ["1. Me escribe", "1. You message me"],
    ["Me cuenta de su negocio.", "You tell me about your business."],
  ],
  [
    ["2. Le digo qué haría", "2. I tell you what I would build"],
    [
      "Y cuánto cuesta, antes de empezar.",
      "And what it costs, before we start.",
    ],
  ],
  [
    ["3. Ve el diseño en su teléfono", "3. You see it on your phone"],
    ["Y me dice qué cambiar.", "And tell me what to change."],
  ],
  [
    ["4. La publicamos", "4. We put it online"],
    ["Y sus clientes lo encuentran.", "And your customers find you."],
  ],
];

const STEP_MS = 1900;

// Splits a long name into two balanced lines for the phone in the drawing.
function twoLines(name) {
  const words = name.split(/\s+/);
  let cut = words.length;
  if (name.length > 11 && words.length > 1) {
    cut = 1;
    while (
      cut < words.length - 1 &&
      words.slice(0, cut + 1).join(" ").length <=
        words.slice(cut + 1).join(" ").length + 3
    ) {
      cut++;
    }
  }
  return [words.slice(0, cut).join(" "), words.slice(cut).join(" ")];
}

// Everything the drawing needs at a given step.
function sceneFor({ step, name, paint }) {
  const built = step >= 3;
  const open = step === 4;
  const [line1, line2] = twoLines(name);

  return {
    shown: name,
    line1,
    line2,
    y1: line2 ? 258 : 270,
    signSize: Math.min(34, Math.floor(460 / Math.max(name.length, 8))),
    phoneSize: Math.min(
      22,
      Math.floor(215 / Math.max(line1.length, line2.length, 8))
    ),
    col: paint.hex,
    ink: paint.ink || color.ink,
    built: built ? 1 : 0,
    closed: built ? 0 : 1,
    hello: step === 1 ? 1 : 0,
    plan: step === 2 ? 1 : 0,
    night: open ? 1 : 0,
    sky: open ? color.night : "#E4E0FA",
    wall: built ? paint.hex : "#BDB9CC",
    trim: built ? color.ink : "#8D89A3",
    glass: open ? "#FFF3C4" : built ? "#E8F3FC" : "#D9D6E3",
    leaf: open ? "skewY(9deg) scaleX(0.5)" : "none",
    phone: built ? "none" : "translateY(40px)",
  };
}

export default function NameYourShop({ lang }) {
  const L = translator(lang);
  const root = useRef(null);
  const touched = useRef(false);
  const [name, setName] = useState(L("Tienda Rosita", "Rosie’s Shop"));
  const [paint, setPaint] = useState(0);
  const [step, setStep] = useState(4);

  // Plays the four steps once when the section comes into view, unless the
  // person has already started using it.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let armed = false;
    let timer;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || touched.current) return;
        if (!armed) {
          armed = true;
          setStep(1);
        }
        if (entry.intersectionRatio > 0.45) {
          observer.disconnect();
          let next = 1;
          timer = setInterval(() => {
            next += 1;
            if (touched.current || next > 4) clearInterval(timer);
            else setStep(next);
          }, STEP_MS);
        }
      },
      { threshold: [0.02, 0.5] }
    );
    observer.observe(root.current);

    return () => {
      observer.disconnect();
      clearInterval(timer);
    };
  }, []);

  const use = (change) => {
    touched.current = true;
    change();
  };
  const showBuilt = () => setStep((s) => Math.max(s, 3));

  return (
    <section
      ref={root}
      style={{ ...wrap, paddingTop: "clamp(72px, 9vw, 120px)" }}
    >
      <h2 style={type.display}>
        {L("Póngale nombre y mire cómo abre", "Name it and watch it open")}
      </h2>
      <div
        style={{
          marginTop: "32px",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "flex-end",
          gap: "20px 40px",
        }}
      >
        <div style={{ flex: "1 1 300px", maxWidth: "460px", minWidth: 0 }}>
          <label
            htmlFor="business-name"
            style={{ display: "block", fontWeight: 700 }}
          >
            {L("¿Cómo se llama su negocio?", "What is your business called?")}
          </label>
          <input
            id="business-name"
            type="text"
            maxLength={26}
            autoComplete="organization"
            value={name}
            onChange={(e) =>
              use(() => {
                setName(e.target.value);
                showBuilt();
              })
            }
            style={{
              marginTop: "8px",
              width: "100%",
              minHeight: "58px",
              boxSizing: "border-box",
              border: `3px solid ${color.ink}`,
              borderRadius: 0,
              background: "#FFFFFF",
              color: color.ink,
              padding: "0 16px",
              font: "inherit",
              fontSize: "24px",
              fontWeight: 600,
            }}
          />
        </div>
        <div role="group" aria-label={L("Color del local", "Shop color")}>
          <span style={{ display: "block", fontWeight: 700 }}>
            {L("Escoja el color", "Pick a color")}
          </span>
          <div
            style={{
              marginTop: "8px",
              display: "flex",
              flexWrap: "wrap",
              gap: "10px",
            }}
          >
            {COLORS.map(({ hex, name: label }, i) => (
              <button
                key={hex}
                type="button"
                aria-label={L(...label)}
                aria-pressed={paint === i}
                onClick={() =>
                  use(() => {
                    setPaint(i);
                    showBuilt();
                  })
                }
                style={{
                  width: "58px",
                  height: "58px",
                  border: 0,
                  background: hex,
                  boxShadow:
                    paint === i
                      ? `0 0 0 3px #FFFFFF, 0 0 0 7px ${color.ink}`
                      : "none",
                  cursor: "pointer",
                  padding: 0,
                }}
              />
            ))}
          </div>
        </div>
      </div>
      <div
        style={{
          marginTop: "32px",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "stretch",
          gap: "28px 48px",
        }}
      >
        <div style={{ flex: "999 1 540px", minWidth: 0 }}>
          <ShopScene
            lang={lang}
            view={sceneFor({
              step,
              name: name.trim() || L("Su negocio", "Your business"),
              paint: COLORS[paint],
            })}
          />
        </div>
        <div
          style={{
            flex: "1 1 340px",
            minWidth: 0,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: "24px",
          }}
        >
          <ol
            style={{
              listStyle: "none",
              margin: 0,
              padding: 0,
              borderTop: "1px solid #A9A7BD",
              flex: 1,
              display: "flex",
              flexDirection: "column",
            }}
          >
            {STEPS.map(([title, text], i) => {
              const active = step === i + 1;
              return (
                <li key={title[1]} style={{ flex: 1 }}>
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => use(() => setStep(i + 1))}
                    style={{
                      width: "100%",
                      height: "100%",
                      minHeight: "64px",
                      textAlign: "left",
                      border: 0,
                      borderBottom: "1px solid #A9A7BD",
                      background: active ? color.ink : "transparent",
                      color: active ? "#FFFFFF" : color.ink,
                      padding: "14px 18px",
                      font: "inherit",
                      fontSize: "18px",
                      lineHeight: 1.4,
                      cursor: "pointer",
                      transition: "background .3s, color .3s",
                    }}
                  >
                    <strong
                      style={{
                        display: "block",
                        fontSize: "22px",
                        lineHeight: 1.25,
                      }}
                    >
                      {L(...title)}
                    </strong>
                    {L(...text)}
                  </button>
                </li>
              );
            })}
          </ol>
          <Button href={`/${lang}/contact`} style={{ alignSelf: "flex-start" }}>
            {L("Quiero abrir mi página", "I want to open my website")}
          </Button>
        </div>
      </div>
    </section>
  );
}
