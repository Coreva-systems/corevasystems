import Answers from "@/components/site/Answers";
import Closing from "@/components/site/Closing";
import FounderIntro from "@/components/site/FounderIntro";
import { Button, MessageButton } from "@/components/site/Button";
import PageHead from "@/components/site/PageHead";
import Shell from "@/components/site/Shell";
import Toolbox from "@/components/site/Toolbox";
import { createPage } from "@/lib/createPage";
import { LOCALES } from "@/lib/locales";

const { generateMetadata, render } = createPage({
  path: "/us-companies",
  title: [
    "Desarrollo de software para empresas de Estados Unidos",
    "Software development for US companies",
  ],
  description: [
    "Desarrollo web, móvil y de automatización desde Los Ángeles, por proyecto o por mes, en español y en inglés.",
    "Web, mobile and automation development from Los Angeles, by project or by month, in English and Spanish.",
  ],
});

// Only what is true today. There is no team to place yet: when there is, this
// page changes, and a lawyer reads the contract first.
const WAYS = [
  {
    title: ["Por proyecto", "By project"],
    text: [
      "Un alcance, un precio y una fecha por escrito. Sirve para una página, una app o una herramienta interna.",
      "One scope, one price and one date, in writing. Good for a website, an app or an internal tool.",
    ],
  },
  {
    title: ["Por mes", "By month"],
    text: [
      "Un número acordado de horas para mejorar o mantener lo que ya tiene.",
      "An agreed number of hours to improve or maintain what you already have.",
    ],
  },
  {
    title: ["Automatización", "Automation"],
    text: [
      "Encontramos una tarea que se repite, la automatizamos y dejamos a una persona revisando lo importante.",
      "We find a task that repeats, automate it, and keep a person checking what matters.",
    ],
  },
];

export { generateMetadata };
export const generateStaticParams = () => LOCALES.map((lang) => ({ lang }));

export default render(async function UsCompanies({ lang, L }) {
  return (
    <Shell lang={lang}>
      <PageHead
        title={L(
          "Desarrollo de software desde Los Ángeles",
          "Software development from Los Angeles"
        )}
        intro={L(
          "Coreva Systems construye páginas web, apps y herramientas internas para empresas de Estados Unidos. Trabaja en su horario y habla directo con el ingeniero.",
          "Coreva Systems builds websites, apps and internal tools for US companies. You work in your own time zone and talk directly to the engineer."
        )}
      >
        <div className="actions">
          <MessageButton lang={lang} />
          <Button href={`/${lang}/projects`} variant="line">
            {L("Ver proyectos", "See our work")}
          </Button>
        </div>
      </PageHead>
      <section className="wrap section">
        <h2 className="h2">{L("Formas de trabajar", "Ways to work with us")}</h2>
        <div className="columns">
          {WAYS.map(({ title, text }) => (
            <div key={title[1]}>
              <h3 className="h3">{L(...title)}</h3>
              <p>{L(...text)}</p>
            </div>
          ))}
        </div>
      </section>
      <FounderIntro lang={lang} />
      <Answers lang={lang} />
      <section className="band-ink">
        <div className="wrap section split">
          <h2 className="h2 split-side">
            {L("Hacia dónde vamos", "Where we’re going")}
          </h2>
          <div className="split-main next-step">
            <p>
              {L(
                "Hoy Coreva es Carlos y sus agentes de IA. La meta es formar un equipo en El Salvador y que trabaje con empresas de Estados Unidos.",
                "Today Coreva is Carlos and his AI coding agents. The goal is to build a team in El Salvador that works with US companies."
              )}
            </p>
            <p>
              {L(
                "Todavía no contratamos ni ofrecemos personal. Si eso le interesa más adelante, escríbanos y le avisamos.",
                "We aren’t hiring or placing people yet. If that interests you later on, write to us and we’ll let you know."
              )}
            </p>
          </div>
        </div>
      </section>
      <Toolbox lang={lang} />
      <Closing lang={lang} />
    </Shell>
  );
});
