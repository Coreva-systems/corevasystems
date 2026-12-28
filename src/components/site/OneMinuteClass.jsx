"use client";

import { useState } from "react";
import { translator } from "@/lib/translator";

const PRICE = 1.25;

export default function OneMinuteClass({ lang }) {
  const L = translator(lang);
  const [count, setCount] = useState(3);
  const change = (by) => setCount((n) => Math.max(0, Math.min(99, n + by)));
  // Python prints a whole float with one decimal: 5.0, not 5.
  const amount = count * PRICE;
  const total = Number.isInteger(amount) ? amount.toFixed(1) : String(amount);

  return (
    <div
      style={{
        marginTop: "24px",
        background: "#262626",
        padding: "clamp(28px, 3.4vw, 48px)",
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "28px 64px",
      }}
    >
      <div style={{ flex: "1 1 320px", minWidth: 0 }}>
        <h3
          style={{
            margin: 0,
            fontSize: "28px",
            lineHeight: 1.15,
            fontWeight: 700,
          }}
        >
          {L("Pruebe una clase de un minuto", "Try a one-minute class")}
        </h3>
        <p style={{ margin: "10px 0 0", fontSize: "19px" }}>
          {L(
            "Cambie el número de pupusas. El código y el resultado cambian con usted.",
            "Change the number of pupusas. The Python code and the result change with you."
          )}
        </p>
        <div
          style={{
            marginTop: "20px",
            display: "flex",
            alignItems: "center",
            gap: "18px",
          }}
        >
          <button
            type="button"
            aria-label={L("Una pupusa menos", "One pupusa less")}
            onClick={() => change(-1)}
            style={{
              width: "52px",
              height: "52px",
              borderRadius: "50%",
              border: "2px solid #FFFFFF",
              background: "transparent",
              color: "#FFFFFF",
              font: "inherit",
              fontSize: "26px",
              lineHeight: 1,
              fontWeight: 700,
              cursor: "pointer",
              padding: 0,
            }}
          >
            −
          </button>
          <output
            aria-label="Pupusas"
            style={{
              minWidth: "1.4em",
              textAlign: "center",
              fontSize: "36px",
              lineHeight: 1,
              fontWeight: 700,
            }}
          >
            {count}
          </output>
          <button
            type="button"
            aria-label={L("Una pupusa más", "One pupusa more")}
            onClick={() => change(1)}
            style={{
              width: "52px",
              height: "52px",
              borderRadius: "50%",
              border: "2px solid #FFFFFF",
              background: "transparent",
              color: "#FFFFFF",
              font: "inherit",
              fontSize: "26px",
              lineHeight: 1,
              fontWeight: 700,
              cursor: "pointer",
              padding: 0,
            }}
          >
            +
          </button>
        </div>
      </div>
      <div
        style={{
          flex: "1.2 1 340px",
          minWidth: 0,
          fontFamily: "ui-monospace, Menlo, Consolas, monospace",
          fontSize: "18px",
          lineHeight: 1.75,
        }}
      >
        <pre style={{ margin: 0, font: "inherit", whiteSpace: "pre-wrap" }}>
          {"pupusas = "}
          <strong style={{ color: "#FF8A70" }}>{count}</strong>
          {"\nprecio = 1.25\ntotal = pupusas * precio\nprint(total)"}
        </pre>
        <p
          aria-live="polite"
          style={{
            margin: "14px 0 0",
            paddingTop: "14px",
            borderTop: "1px solid #5E5E5E",
            fontWeight: 700,
            color: "#6FE3A0",
          }}
        >
          {total}
        </p>
      </div>
    </div>
  );
}
