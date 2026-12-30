import { translator } from "@/lib/translator";
import { PLACES } from "@/content/places";
import { getProjects } from "@/lib/projects";
import AcademyBand from "@/components/site/AcademyBand";
import Closing from "@/components/site/Closing";
import Faq from "@/components/site/Faq";
import { MessageButton } from "@/components/site/Button";
import PageHead from "@/components/site/PageHead";
import ProjectCard from "@/components/site/ProjectCard";
import ServiceList from "@/components/site/ServiceList";
import Shell from "@/components/site/Shell";

// Shared by /los-angeles and /el-salvador.
export default async function PlacePage({ lang, place }) {
  const L = translator(lang);
  const { title, intro, factsTitle, facts, projects, questions } =
    PLACES[place];
  const all = await getProjects();
  const shown = projects
    .map((slug) => all.find((project) => project.slug === slug))
    .filter(Boolean);

  return (
    <Shell lang={lang}>
      <PageHead title={L(...title)} intro={L(...intro)}>
        <MessageButton lang={lang} />
      </PageHead>
      <section className="wrap section">
        <h2 className="h2">{L(...factsTitle)}</h2>
        <div className="columns">
          {facts.map((fact) => (
            <div key={fact.title[1]}>
              <h3 className="h3">{L(...fact.title)}</h3>
              <p>{L(...fact.text)}</p>
            </div>
          ))}
        </div>
      </section>
      <ServiceList lang={lang} />
      <section className="wrap section">
        <div className="section-head">
          <h2 className="h2">{L("Proyectos", "Our work")}</h2>
        </div>
        <div className="project-grid">
          {shown.map((project) => (
            <ProjectCard key={project.slug} lang={lang} project={project} />
          ))}
        </div>
      </section>
      {place === "el-salvador" && (
        <AcademyBand
          lang={lang}
          project={all.find(({ slug }) => slug === "tagi-academy")}
        />
      )}
      <Faq lang={lang} questions={questions} />
      <Closing lang={lang} />
    </Shell>
  );
}
