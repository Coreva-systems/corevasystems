"use client";

import { useState } from "react";
import { trackContactConversion } from "@/lib/gtag";
import { trackContactPixel } from "@/lib/metapixel";
import { translator } from "@/lib/translator";
import { CONTACT_EMAIL, WHATSAPP_NUMBER, messageUrl } from "@/lib/whatsapp";
import { Button } from "@/components/site/Button";
import { color, type, wrap } from "@/components/site/styles";

// Each need: the button, then how it reads inside the message.
const NEEDS = [
  [
    ["Una página web", "A website"],
    ["una página web", "a website"],
  ],
  [
    ["Pedidos por WhatsApp", "WhatsApp orders"],
    ["pedidos por WhatsApp", "WhatsApp orders"],
  ],
  [
    ["Citas en línea", "Online booking"],
    ["citas en línea", "online booking"],
  ],
  [
    ["Un punto de venta", "A point of sale"],
    ["un punto de venta", "a point of sale"],
  ],
  [
    ["Un sistema para mi clínica", "Software for my clinic"],
    ["un sistema para mi clínica", "software for my clinic"],
  ],
  [
    ["Clases o campamentos", "Classes or camps"],
    ["clases o campamentos", "classes or camps"],
  ],
];
const NOT_SURE = NEEDS.length;

export default function ContactPicker({ lang, heading: Heading = "h2" }) {
  const L = translator(lang);
  const [picks, setPicks] = useState([0]);

  const toggle = (i) =>
    setPicks((now) => {
      if (now.includes(i)) return now.filter((x) => x !== i);
      return i === NOT_SURE ? [i] : [...now.filter((x) => x !== NOT_SURE), i];
    });

  const wants = picks
    .filter((i) => i !== NOT_SURE)
    .sort()
    .map((i) => L(...NEEDS[i][1]));
  const list = new Intl.ListFormat(lang === "es" ? "es-SV" : "en-US").format(
    wants
  );
  const message = wants.length
    ? L(
        `Hola, Carlos. Me interesa ${list}.`,
        `Hi Carlos. I’m interested in ${list}.`
      )
    : L(
        "Hola, Carlos. Todavía no sé qué necesito. ¿Me ayuda a ver por dónde empezar?",
        "Hi Carlos. I’m not sure what I need yet. Can you help me see where to start?"
      );

  const options = [
    ...NEEDS.map(([label]) => label),
    ["Todavía no sé", "Not sure yet"],
  ];

  return (
    <section
      style={{
        ...wrap,
        paddingTop: "clamp(48px, 6vw, 88px)",
        paddingBottom: "clamp(48px, 6vw, 88px)",
      }}
    >
      <Heading style={type.h1}>
        {L("¿Qué necesita su negocio?", "What does your business need?")}
      </Heading>
      <p style={{ margin: "20px 0 0", fontSize: "21px", maxWidth: "32em" }}>
        {L(
          "Toque lo que le interesa y le escribo el mensaje.",
          "Tap what interests you and I’ll write the message."
        )}
      </p>
      <div
        style={{
          marginTop: "36px",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "flex-start",
          gap: "36px 64px",
        }}
      >
        <div
          role="group"
          aria-label={L("Qué necesita", "What you need")}
          style={{
            flex: "1.2 1 420px",
            minWidth: 0,
            display: "flex",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          {options.map((label, i) => (
            <button
              key={label[1]}
              type="button"
              aria-pressed={picks.includes(i)}
              onClick={() => toggle(i)}
              style={{
                minHeight: "56px",
                padding: "0 22px",
                border: `3px solid ${color.ink}`,
                background: picks.includes(i) ? color.yellow : "#FFFFFF",
                color: color.ink,
                font: "inherit",
                fontSize: "20px",
                fontWeight: 600,
                cursor: "pointer",
                transition: "background .2s",
              }}
            >
              {L(...label)}
            </button>
          ))}
        </div>
        <div style={{ flex: "1 1 340px", minWidth: 0 }}>
          <div
            style={{
              background: "#C9F2D9",
              borderRadius: "22px 22px 4px 22px",
              padding: "22px 24px",
              fontSize: "21px",
              lineHeight: 1.45,
            }}
          >
            <p aria-live="polite" style={{ margin: 0, minHeight: "4.4em" }}>
              {message}
            </p>
          </div>
          <div
            onClick={(e) => {
              if (!e.target.closest("a")) return;
              trackContactConversion();
              trackContactPixel();
            }}
            style={{
              marginTop: "22px",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "12px 28px",
            }}
          >
            <Button
              href={messageUrl(message, "Coreva Systems")}
              style={{ minHeight: "60px", fontSize: "20px" }}
            >
              {WHATSAPP_NUMBER
                ? L("Enviar por WhatsApp", "Send on WhatsApp")
                : L("Enviar por correo", "Send by email")}
            </Button>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              style={{
                display: "inline-flex",
                alignItems: "center",
                minHeight: "44px",
                fontSize: "19px",
                fontWeight: 500,
                textDecoration: "underline",
                textUnderlineOffset: "5px",
              }}
            >
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
