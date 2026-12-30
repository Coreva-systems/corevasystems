"use client";

import { useState } from "react";
import { trackContactConversion } from "@/lib/gtag";
import { trackContactPixel } from "@/lib/metapixel";
import { translator } from "@/lib/translator";
import { CONTACT_EMAIL, WHATSAPP_NUMBER, messageUrl } from "@/lib/whatsapp";
import { Button } from "@/components/site/Button";

// Each need: the button, then how it reads inside the message. The third value
// keeps a need on one language: the products for El Salvador are only in Spanish.
const ALL_NEEDS = [
  [
    ["Una página web", "A website"],
    ["una página web", "a website"],
  ],
  [
    ["Una tienda en línea", "An online store"],
    ["una tienda en línea", "an online store"],
  ],
  [
    ["Una app", "A mobile app"],
    ["una app", "a mobile app"],
  ],
  [
    ["Software a la medida", "Custom software"],
    ["software a la medida", "custom software"],
  ],
  [
    ["Automatizar tareas", "Automate tasks"],
    ["automatizar tareas", "automating tasks"],
  ],
  [
    ["Pedidos por WhatsApp", "WhatsApp orders"],
    ["pedidos por WhatsApp", "WhatsApp orders"],
    "es",
  ],
  [
    ["Citas en línea", "Online booking"],
    ["citas en línea", "online booking"],
  ],
  [
    ["Un punto de venta", "A point of sale"],
    ["un punto de venta", "a point of sale"],
    "es",
  ],
  [
    ["Un sistema para mi clínica", "Software for my clinic"],
    ["un sistema para mi clínica", "software for my clinic"],
    "es",
  ],
  [
    ["Clases o campamentos", "Classes or camps"],
    ["clases o campamentos", "classes or camps"],
    "es",
  ],
];

export default function ContactPicker({ lang, heading: Heading = "h2" }) {
  const L = translator(lang);
  const NEEDS = ALL_NEEDS.filter(([, , only]) => !only || only === lang);
  const NOT_SURE = NEEDS.length;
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
    ? L(`Hola. Me interesa ${list}.`, `Hi. I’m interested in ${list}.`)
    : L(
        "Hola. Todavía no sé qué necesito. ¿Me ayudan a ver por dónde empezar?",
        "Hi. I’m not sure what I need yet. Can you help me see where to start?"
      );

  const options = [
    ...NEEDS.map(([label]) => label),
    ["Todavía no sé", "Not sure yet"],
  ];

  return (
    <section className="wrap section">
      <Heading className="h1">
        {L("¿Qué necesita su negocio?", "What does your business need?")}
      </Heading>
      <p className="lead">
        {L(
          "Toque lo que le interesa y le escribimos el mensaje.",
          "Tap what interests you and we’ll write the message."
        )}
      </p>
      <div className="split contact">
        <div
          role="group"
          aria-label={L("Qué necesita", "What you need")}
          className="split-main chips"
        >
          {options.map((label, i) => (
            <button
              key={label[1]}
              type="button"
              aria-pressed={picks.includes(i)}
              onClick={() => toggle(i)}
            >
              {L(...label)}
            </button>
          ))}
        </div>
        <div className="split-side">
          <p aria-live="polite" className="message">
            {message}
          </p>
          <div
            onClick={(e) => {
              if (!e.target.closest("a")) return;
              trackContactConversion();
              trackContactPixel();
            }}
            className="actions"
          >
            <Button href={messageUrl(message, "Coreva Systems")}>
              {WHATSAPP_NUMBER
                ? L("Enviar por WhatsApp", "Send on WhatsApp")
                : L("Enviar por correo", "Send by email")}
            </Button>
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-link">
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
