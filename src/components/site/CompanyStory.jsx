import { translator } from "@/lib/translator";

const VALUES = [
  {
    title: ["Hablamos claro", "We speak plainly"],
    text: [
      "Le decimos qué está listo, qué no, y cuánto cuesta antes de empezar.",
      "We tell you what’s ready, what isn’t, and what it costs before we start.",
    ],
  },
  {
    title: [
      "Habla con quien construye",
      "You talk to the person who builds it",
    ],
    text: [
      "Quien le contesta es quien hace el trabajo.",
      "The person who answers is the one doing the work.",
    ],
  },
  {
    title: ["Le enseñamos a usarlo", "We teach you to use it"],
    text: [
      "Carlos entrenó choferes seis años. Explicar con paciencia es parte del trabajo.",
      "Carlos trained drivers for six years. Explaining patiently is part of the job.",
    ],
  },
];

const TIMELINE = [
  {
    year: "2024",
    title: ["Nuestra primera clínica en línea", "Our first clinic online"],
    text: ["Clínica Arias, en Atiquizaya.", "Clínica Arias, in Atiquizaya."],
  },
  {
    year: "2026",
    title: ["Productos propios", "Our own products"],
    text: [
      "CuidaCloud, Cheros POS y Tagi Academy empiezan a tomar forma.",
      "CuidaCloud, Cheros POS and Tagi Academy start taking shape.",
    ],
  },
  {
    year: "2027",
    title: ["El Salvador, en persona", "El Salvador, in person"],
    text: [
      "Planeamos visitar negocios y clínicas. Si quiere que pasemos por el suyo, escríbanos.",
      "We plan to visit businesses and clinics. If you want us to stop by yours, message us.",
    ],
  },
];

export default function CompanyStory({ lang }) {
  const L = translator(lang);

  return (
    <>
      <section className="wrap section">
        <h2 className="h2">{L("Cómo somos", "What we’re like")}</h2>
        <div className="columns">
          {VALUES.map(({ title, text }) => (
            <div key={title[1]}>
              <h3 className="h3">{L(...title)}</h3>
              <p>{L(...text)}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="band-mist">
        <div className="wrap section split">
          <h2 className="h2 split-side">
            {L("De dónde venimos y a dónde vamos", "Where we’ve been and where we’re going")}
          </h2>
          <ol className="rows timeline split-main">
            {TIMELINE.map(({ year, title, text }) => (
              <li key={year}>
                <span className="h3">{year}</span>
                <div>
                  <h3 className="h3">{L(...title)}</h3>
                  <p>{L(...text)}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
