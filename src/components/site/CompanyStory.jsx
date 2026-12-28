import { translator } from "@/lib/translator";
import Scallop from "@/components/site/Scallop";
import { color, type, wrap } from "@/components/site/styles";

const HOW = [
  {
    title: ["Le hablo claro", "I speak plainly"],
    text: [
      "Le digo qué está listo, qué no, y cuánto cuesta antes de empezar.",
      "I tell you what’s ready, what isn’t, and what it costs before we start.",
    ],
    awning: [color.violet, "#CBB8FF"],
  },
  {
    title: ["Habla conmigo", "You talk to me"],
    text: [
      "Quien le contesta es quien hace el trabajo.",
      "The person who answers is the one doing the work.",
    ],
    awning: [color.pink, "#F9D3DF"],
  },
  {
    title: ["Le enseño a usarlo", "I teach you to use it"],
    text: [
      "Entrené choferes seis años. Explicar con paciencia es parte del trabajo.",
      "I trained drivers for six years. Explaining patiently is part of the job.",
    ],
    awning: [color.ink, color.yellow],
  },
];

const TIMELINE = [
  {
    year: "2024",
    title: ["Mi primera clínica en línea", "My first clinic online"],
    text: ["Clínica Arias, en Atiquizaya.", "Clínica Arias, in Atiquizaya."],
  },
  {
    year: "2026",
    title: ["Productos propios", "My own products"],
    text: [
      "CuidaCloud, Cheros y Tagi Academy empiezan a tomar forma.",
      "CuidaCloud, Cheros and Tagi Academy start taking shape.",
    ],
  },
  {
    year: "2027",
    title: ["El Salvador, en persona", "El Salvador, in person"],
    text: [
      "Planeo visitar negocios y clínicas. Si quiere que pase por el suyo, escríbame.",
      "I plan to visit businesses and clinics. If you want me to stop by yours, message me.",
    ],
  },
];

export default function CompanyStory({ lang }) {
  const L = translator(lang);

  return (
    <>
      <section
        style={{
          ...wrap,
          paddingTop: "clamp(64px, 8vw, 112px)",
          paddingBottom: "clamp(64px, 8vw, 112px)",
        }}
      >
        <h2 style={type.h2}>{L("Cómo trabajo", "How I work")}</h2>
        <div
          style={{
            marginTop: "36px",
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
            gap: "40px 56px",
          }}
        >
          {HOW.map(({ title, text, awning: [dark, light] }) => (
            <div key={title[1]}>
              <span
                aria-hidden="true"
                style={{
                  display: "block",
                  height: "34px",
                  background: `repeating-linear-gradient(90deg, ${dark} 0 22px, ${light} 22px 44px)`,
                  borderRadius: "0 0 10px 10px",
                }}
              />
              <h3 style={{ ...type.h3, marginTop: "22px" }}>{L(...title)}</h3>
              <p style={{ margin: "10px 0 0", fontSize: "19px" }}>
                {L(...text)}
              </p>
            </div>
          ))}
        </div>
      </section>
      <section style={{ background: color.yellow }}>
        <Scallop from="#FFFFFF" />
        <div
          style={{
            ...wrap,
            paddingTop: "clamp(48px, 6vw, 84px)",
            paddingBottom: "clamp(56px, 7vw, 100px)",
          }}
        >
          <h2 style={type.h2}>
            {L("Digitalizando El Salvador", "Taking El Salvador digital")}
          </h2>
          <ol style={{ listStyle: "none", margin: "32px 0 0", padding: 0 }}>
            {TIMELINE.map(({ year, title, text }) => (
              <li
                key={year}
                style={{
                  borderTop: `3px solid ${color.ink}`,
                  padding: "22px 0",
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "6px 48px",
                }}
              >
                <span
                  style={{
                    flex: "1 1 220px",
                    fontSize: "32px",
                    lineHeight: 1.1,
                    fontWeight: 700,
                  }}
                >
                  {year}
                </span>
                <div style={{ flex: "2.4 1 340px", minWidth: 0 }}>
                  <h3 style={{ ...type.h3, fontSize: "26px" }}>
                    {L(...title)}
                  </h3>
                  <p style={{ margin: "6px 0 0", fontSize: "19px" }}>
                    {L(...text)}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
