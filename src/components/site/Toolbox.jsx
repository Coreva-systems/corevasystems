import Scallop from "@/components/site/Scallop";
import { translator } from "@/lib/translator";

const TOOLS = [
  {
    area: ["Front end", "Front end"],
    tools: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  { area: ["Back end", "Back end"], tools: ["Node.js", "Express", "Python"] },
  { area: ["Móvil", "Mobile"], tools: ["React Native", "Expo"] },
  { area: ["Nube", "Cloud"], tools: ["AWS", "Vercel", "GitHub Actions"] },
  { area: ["Datos", "Data"], tools: ["PostgreSQL", "Supabase", "MongoDB"] },
  {
    area: ["Inteligencia artificial", "Artificial intelligence"],
    tools: ["Claude", "Amazon Textract"],
  },
];

export default function Toolbox({ lang }) {
  const L = translator(lang);

  return (
    <section
      id="herramientas"
      style={{
        backgroundColor: "#2FA88D",
        backgroundImage:
          "radial-gradient(circle, #1F7F69 3px, transparent 3.5px)",
        backgroundSize: "40px 40px",
        color: "#16142E",
      }}
    >
      <Scallop from="#FFC02E" />
      <div
        style={{ padding: "clamp(48px, 6vw, 84px) 0 clamp(64px, 8vw, 112px)" }}
      >
        <div
          style={{
            maxWidth: "1296px",
            margin: "0 auto",
            boxSizing: "border-box",
            padding: "0 clamp(20px, 5vw, 72px)",
          }}
        >
          <h2
            style={{
              display: "inline-block",
              margin: 0,
              background: "#16142E",
              color: "#FFFFFF",
              padding: "14px 24px 18px",
              fontSize: "clamp(34px, 4.4vw, 60px)",
              lineHeight: 1.02,
              fontWeight: 700,
              letterSpacing: "-0.03em",
            }}
          >
            {L("Las herramientas del taller", "The tools in the workshop")}
          </h2>
          <div
            style={{
              marginTop: "48px",
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
              gap: "44px 40px",
            }}
          >
            {TOOLS.map(({ area, tools }) => (
              <div key={area[1]}>
                <h3
                  style={{
                    display: "inline-block",
                    margin: 0,
                    background: "#2FA88D",
                    padding: "0 8px 0 0",
                    fontSize: "26px",
                    lineHeight: 1.2,
                    fontWeight: 700,
                  }}
                >
                  {L(...area)}
                </h3>
                <ul
                  data-anim="colgar"
                  style={{
                    listStyle: "none",
                    margin: "14px 0 0",
                    padding: 0,
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "14px",
                  }}
                >
                  {tools.map((tool) => (
                    <li
                      key={tool}
                      style={{
                        background: "#FFFFFF",
                        padding: "26px 18px 14px",
                        fontSize: "20px",
                        lineHeight: 1.2,
                        fontWeight: 600,
                        position: "relative",
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          position: "absolute",
                          top: "9px",
                          left: "50%",
                          width: "10px",
                          height: "10px",
                          marginLeft: "-5px",
                          borderRadius: "50%",
                          background: "#16142E",
                        }}
                      />
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p
            style={{
              display: "inline-block",
              margin: "48px 0 0",
              background: "#FFFFFF",
              padding: "14px 20px",
              fontSize: "20px",
              fontWeight: 600,
              maxWidth: "32em",
            }}
          >
            {L(
              "Son las que ya uso en mis proyectos. Para el suyo escojo solo las que hacen falta.",
              "They’re the ones I already use in my projects. For yours, I pick only what it needs."
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
