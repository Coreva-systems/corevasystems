import { Button } from "@/components/site/Button";
import AcademyBand from "@/components/site/AcademyBand";
import ContactPicker from "@/components/site/ContactPicker";
import HomeHero from "@/components/site/HomeHero";
import LoadingScreen from "@/components/site/LoadingScreen";
import Process from "@/components/site/Process";
import ProjectCard from "@/components/site/ProjectCard";
import ServiceList from "@/components/site/ServiceList";
import Shell from "@/components/site/Shell";
import Toolbox from "@/components/site/Toolbox";
import { getProjects } from "@/lib/projects";
import { createPage } from "@/lib/createPage";
import { LOCALES } from "@/lib/locales";

const { generateMetadata, render } = createPage({
  path: "",
  title: [
    "Coreva Systems, páginas web y sistemas para El Salvador",
    "Coreva Systems, websites and software for El Salvador",
  ],
  description: [
    "Páginas web, sistemas y apps para negocios de El Salvador y Latinoamérica.",
    "Websites, software and apps for businesses in El Salvador and Latin America.",
  ],
});

export { generateMetadata };
export const generateStaticParams = () => LOCALES.map((lang) => ({ lang }));

export default render(async function Home({ lang, L }) {
  const projects = await getProjects();
  const featured = projects.filter((project) => project.featured).slice(0, 4);
  // CuidaCloud opens the door; the rest follow in their usual order.
  const onDoor = featured
    .filter((project) => project.screen)
    .sort((a, b) => (b.slug === "cuidacloud") - (a.slug === "cuidacloud"));
  const academy = projects.find(({ slug }) => slug === "tagi-academy");

  return (
    <Shell lang={lang} home>
      <LoadingScreen />
      <HomeHero lang={lang} projects={onDoor} />
      <section className="wrap section">
        <div className="section-head">
          <h2 className="h2">{L("Proyectos", "Our work")}</h2>
          <Button href={`/${lang}/projects`} variant="line">
            {L("Ver todos", "See all")}
          </Button>
        </div>
        <div className="project-grid">
          {featured.map((project) => (
            <ProjectCard key={project.slug} lang={lang} project={project} />
          ))}
        </div>
      </section>
      <Process lang={lang} />
      <ServiceList lang={lang} />
      <AcademyBand lang={lang} project={academy} />
      <Toolbox lang={lang} />
      <div className="band-mist">
        <ContactPicker lang={lang} />
      </div>
    </Shell>
  );
});
