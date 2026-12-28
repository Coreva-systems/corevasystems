import { translator } from "@/lib/translator";

const STEPS = [
  {
    title: ["Nos cuenta", "You tell us"],
    text: [
      "Cómo trabaja hoy y qué le quita tiempo.",
      "How you work today and what takes up your time.",
    ],
  },
  {
    title: ["Le proponemos", "We propose"],
    text: [
      "Qué haríamos y cuánto cuesta, por escrito, antes de empezar.",
      "What we’d build and what it costs, in writing, before we start.",
    ],
  },
  {
    title: ["Lo ve en su teléfono", "You see it on your phone"],
    text: [
      "Revisa cada avance y nos dice qué cambiar.",
      "You review each step and tell us what to change.",
    ],
  },
  {
    title: ["Lo publicamos", "We launch it"],
    text: [
      "Queda en línea y le enseñamos a usarlo.",
      "It goes live and we teach you to use it.",
    ],
  },
];

export default function Process({ lang }) {
  const L = translator(lang);

  return (
    <section className="band-mist">
      <div className="wrap section">
        <h2 className="h2">{L("Cómo trabajamos", "How we work")}</h2>
        <ol className="steps">
          {STEPS.map(({ title, text }) => (
            <li key={title[1]}>
              <h3 className="h3">{L(...title)}</h3>
              <p>{L(...text)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
