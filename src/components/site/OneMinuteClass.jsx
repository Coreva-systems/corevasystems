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
    <section className="band-ink">
      <div className="wrap section split">
        <div className="split-side">
          <h2 className="h2">
            {L("Pruebe una clase de un minuto", "Try a one-minute class")}
          </h2>
          <p>
            {L(
              "Cambie el número de pupusas. El código y el resultado cambian con usted.",
              "Change the number of pupusas. The Python code and the result change with you."
            )}
          </p>
          <div className="counter">
            <button
              type="button"
              aria-label={L("Una pupusa menos", "One pupusa less")}
              onClick={() => change(-1)}
            >
              −
            </button>
            <output aria-label="Pupusas">{count}</output>
            <button
              type="button"
              aria-label={L("Una pupusa más", "One pupusa more")}
              onClick={() => change(1)}
            >
              +
            </button>
          </div>
        </div>
        <div className="code split-main">
          <pre>
            {"pupusas = "}
            <strong>{count}</strong>
            {"\nprecio = 1.25\ntotal = pupusas * precio\nprint(total)"}
          </pre>
          <p aria-live="polite">{total}</p>
        </div>
      </div>
    </section>
  );
}
