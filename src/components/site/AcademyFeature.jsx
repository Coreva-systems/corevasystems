import { Button } from "@/components/site/Button";
import Cat from "@/components/site/Cat";
import Check from "@/components/site/Check";
import OneMinuteClass from "@/components/site/OneMinuteClass";
import { translator } from "@/lib/translator";

export default function AcademyFeature({ lang }) {
  const L = translator(lang);

  return (
    <section id="academia" style={{ background: "#0D0D0D", color: "#FFFFFF" }}>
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
          <p
            style={{
              margin: 0,
              fontSize: "30px",
              lineHeight: 1.1,
              fontWeight: 700,
            }}
          >
            {"Tagi Academy "}
            <span
              style={{ fontWeight: 500, fontSize: "20px", color: "#D2D2D2" }}
            >
              {L("la escuela de Coreva Systems", "the Coreva Systems school")}
            </span>
          </p>
          <h1
            style={{
              margin: "28px 0 0",
              maxWidth: "15em",
              fontSize: "clamp(42px, 6vw, 84px)",
              lineHeight: 0.98,
              fontWeight: 700,
              letterSpacing: "-0.04em",
              textWrap: "balance",
            }}
          >
            {L(
              "Digitalizar un país empieza por enseñarle a su gente",
              "Taking a country digital starts with teaching its people"
            )}
          </h1>
          <p style={{ margin: "24px 0 0", fontSize: "21px", maxWidth: "34em" }}>
            {L(
              "Estamos preparando clases de programación e inteligencia artificial, en español y desde cero. No hace falta tener título ni saber de computadoras.",
              "We’re preparing coding and artificial intelligence classes, in Spanish and from zero. You don’t need a degree or any computer experience."
            )}
          </p>
          <div
            style={{
              marginTop: "clamp(36px, 4vw, 56px)",
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 400px), 1fr))",
              gap: "24px",
            }}
          >
            <div
              style={{
                background: "#FFC933",
                color: "#0D0D0D",
                padding: "clamp(28px, 3.4vw, 48px)",
                display: "flex",
                flexDirection: "column",
                gap: "18px",
              }}
            >
              <div
                style={{
                  height: "210px",
                  display: "flex",
                  alignItems: "flex-end",
                }}
              >
                <Cat
                  kind="siamese"
                  style={{
                    height: "210px",
                    width: "auto",
                    display: "block",
                    marginLeft: "-14px",
                  }}
                />
              </div>
              <h2
                style={{
                  margin: 0,
                  fontSize: "clamp(28px, 2.8vw, 38px)",
                  lineHeight: 1.06,
                  fontWeight: 700,
                  letterSpacing: "-0.025em",
                }}
              >
                {L(
                  "Niños y jóvenes: campamentos de vacaciones",
                  "Kids and teens: vacation camps"
                )}
              </h2>
              <p style={{ margin: "-8px 0 0", fontWeight: 700 }}>
                {L("Muy pronto", "Coming soon")}
              </p>
              <p style={{ margin: 0, fontSize: "19px" }}>
                {L(
                  "Unas semanas para crear algo propio y enseñárselo a la familia.",
                  "A few weeks to make something of their own and show it to the family."
                )}
              </p>
              <ul
                style={{
                  listStyle: "none",
                  margin: 0,
                  padding: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                  fontSize: "19px",
                  fontWeight: 600,
                }}
              >
                <li
                  style={{
                    display: "flex",
                    gap: "12px",
                    alignItems: "flex-start",
                  }}
                >
                  <Check />
                  <span>
                    {L(
                      "Hacer su primer videojuego",
                      "Make their first video game"
                    )}
                  </span>
                </li>
                <li
                  style={{
                    display: "flex",
                    gap: "12px",
                    alignItems: "flex-start",
                  }}
                >
                  <Check />
                  <span>
                    {L(
                      "Publicar su primera página web",
                      "Put their first web page online"
                    )}
                  </span>
                </li>
                <li
                  style={{
                    display: "flex",
                    gap: "12px",
                    alignItems: "flex-start",
                  }}
                >
                  <Check />
                  <span>
                    {L(
                      "Entender qué es la IA y cómo usarla con cuidado",
                      "Understand what AI is and how to use it with care"
                    )}
                  </span>
                </li>
              </ul>
              <Button
                href={`/${lang}/contact`}
                background="#0D0D0D"
                color="#FFFFFF"
                style={{ marginTop: "auto", alignSelf: "flex-start" }}
              >
                {L("Avísenme del campamento", "Tell me about the camp")}
              </Button>
            </div>
            <div
              style={{
                background: "#FF5B3E",
                color: "#0D0D0D",
                padding: "clamp(28px, 3.4vw, 48px)",
                display: "flex",
                flexDirection: "column",
                gap: "18px",
              }}
            >
              <div
                style={{
                  height: "210px",
                  display: "flex",
                  alignItems: "flex-end",
                }}
              >
                <Cat
                  kind="gray"
                  style={{
                    height: "210px",
                    width: "auto",
                    display: "block",
                    marginLeft: "-14px",
                  }}
                />
              </div>
              <h2
                style={{
                  margin: 0,
                  fontSize: "clamp(28px, 2.8vw, 38px)",
                  lineHeight: 1.06,
                  fontWeight: 700,
                  letterSpacing: "-0.025em",
                }}
              >
                {L(
                  "Adultos sin título: de cero a ingeniero de IA",
                  "Adults without a degree: from zero to AI engineer"
                )}
              </h2>
              <p style={{ margin: "-8px 0 0", fontWeight: 700 }}>
                {L(
                  "Muy pronto. La lista de espera ya está abierta.",
                  "Coming soon. The waiting list is already open."
                )}
              </p>
              <p style={{ margin: 0, fontSize: "19px" }}>
                {L(
                  "Para quien trabaja, no pudo ir a la universidad o quiere cambiar de oficio.",
                  "For people who work, couldn’t go to college or want to change trades."
                )}
              </p>
              <ul
                style={{
                  listStyle: "none",
                  margin: 0,
                  padding: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                  fontSize: "19px",
                  fontWeight: 600,
                }}
              >
                <li
                  style={{
                    display: "flex",
                    gap: "12px",
                    alignItems: "flex-start",
                  }}
                >
                  <Check />
                  <span>
                    {L(
                      "Fundamentos: cómo funciona todo y sus primeros programas",
                      "Fundamentals: how it all works and your first programs"
                    )}
                  </span>
                </li>
                <li
                  style={{
                    display: "flex",
                    gap: "12px",
                    alignItems: "flex-start",
                  }}
                >
                  <Check />
                  <span>
                    {L(
                      "Programar con IA, con reglas",
                      "Coding with AI, with rules"
                    )}
                  </span>
                </li>
                <li
                  style={{
                    display: "flex",
                    gap: "12px",
                    alignItems: "flex-start",
                  }}
                >
                  <Check />
                  <span>
                    {L(
                      "Ingeniería de IA: construir su propio agente",
                      "AI engineering: build your own agent"
                    )}
                  </span>
                </li>
              </ul>
              <Button
                href="https://tagiacademy.com"
                background="#0D0D0D"
                color="#FFFFFF"
                style={{ marginTop: "auto", alignSelf: "flex-start" }}
              >
                {L("Apuntarme a la lista", "Join the list")}
              </Button>
            </div>
          </div>
          <OneMinuteClass lang={lang} />
          <p
            style={{
              margin: "28px 0 0",
              maxWidth: "38em",
              fontSize: "19px",
              color: "#D2D2D2",
            }}
          >
            {L(
              "No prometemos trabajo seguro ni dinero fácil. Aprender cuesta, y aquí lo acompañamos.",
              "We don’t promise a guaranteed job or easy money. Learning takes work, and we’re with you through it."
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
