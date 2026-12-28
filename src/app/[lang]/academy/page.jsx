import { Button } from "@/components/site/Button";
import Check from "@/components/site/Check";
import Closing from "@/components/site/Closing";
import OneMinuteClass from "@/components/site/OneMinuteClass";
import PageHead from "@/components/site/PageHead";
import Screen from "@/components/site/Screen";
import Shell from "@/components/site/Shell";
import { getProject } from "@/lib/projects";
import { createPage } from "@/lib/createPage";
import { LOCALES } from "@/lib/locales";

const { generateMetadata, render } = createPage({
  path: "/academy",
  title: ["Tagi Academy", "Tagi Academy"],
  description: [
    "La escuela de Coreva Systems: campamentos para niños y clases de programación e IA para adultos sin título. Muy pronto.",
    "The Coreva Systems school: camps for kids and coding and AI classes for adults without a degree. Coming soon.",
  ],
});

const PROGRAMS = [
  {
    title: ["Niños y jóvenes", "Kids and teens"],
    status: [
      "Campamentos de vacaciones, muy pronto",
      "Vacation camps, coming soon",
    ],
    text: [
      "Unas semanas para crear algo propio y enseñárselo a la familia.",
      "A few weeks to make something of their own and show it to the family.",
    ],
    points: [
      ["Hacer su primer videojuego", "Make their first video game"],
      ["Publicar su primera página web", "Put their first web page online"],
      [
        "Entender qué es la IA y cómo usarla con cuidado",
        "Understand what AI is and how to use it with care",
      ],
    ],
    action: ["Avísenme del campamento", "Tell me about the camp"],
  },
  {
    title: ["Adultos sin título", "Adults without a degree"],
    status: [
      "Muy pronto. La lista de espera ya está abierta.",
      "Coming soon. The waiting list is already open.",
    ],
    text: [
      "Para quien trabaja, no pudo ir a la universidad o quiere cambiar de oficio.",
      "For people who work, couldn’t go to college or want to change trades.",
    ],
    points: [
      [
        "Fundamentos: cómo funciona todo y sus primeros programas",
        "Fundamentals: how it all works and your first programs",
      ],
      ["Programar con IA, con reglas", "Coding with AI, with rules"],
      [
        "Ingeniería de IA: construir su propio agente",
        "AI engineering: build your own agent",
      ],
    ],
    href: "https://tagiacademy.com",
    action: ["Apuntarme a la lista", "Join the list"],
  },
];

export { generateMetadata };
export const generateStaticParams = () => LOCALES.map((lang) => ({ lang }));

export default render(async function Academy({ lang, L }) {
  const project = await getProject("tagi-academy");

  return (
    <Shell lang={lang}>
      <PageHead
        title={L(
          "Digitalizar un país empieza por enseñarle a su gente",
          "Taking a country digital starts with teaching its people"
        )}
        intro={L(
          "Tagi Academy es la escuela de Coreva Systems. Estamos preparando clases de programación e inteligencia artificial, en español y desde cero.",
          "Tagi Academy is the Coreva Systems school. We’re preparing coding and artificial intelligence classes, in Spanish and from zero."
        )}
      />
      {project && (
        <div className="wrap">
          <Screen lang={lang} project={project} large />
        </div>
      )}
      <section className="wrap section programs">
        {PROGRAMS.map(({ title, status, text, points, href, action }) => (
          <div key={title[1]}>
            <h2 className="h2">{L(...title)}</h2>
            <p className="programs-status">{L(...status)}</p>
            <p>{L(...text)}</p>
            <ul className="checks">
              {points.map((point) => (
                <li key={point[1]}>
                  <Check />
                  {L(...point)}
                </li>
              ))}
            </ul>
            <Button href={href || `/${lang}/contact`} variant="line">
              {L(...action)}
            </Button>
          </div>
        ))}
      </section>
      <OneMinuteClass lang={lang} />
      <p className="wrap project-note">
        {L(
          "No prometemos trabajo seguro ni dinero fácil. Aprender cuesta, y aquí lo acompañamos.",
          "We don’t promise a guaranteed job or easy money. Learning takes work, and we’re with you through it."
        )}
      </p>
      <Closing lang={lang} />
    </Shell>
  );
});
