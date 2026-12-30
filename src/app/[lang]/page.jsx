import { Button } from "@/components/site/Button";
import Answers from "@/components/site/Answers";
import ContactPicker from "@/components/site/ContactPicker";
import FounderIntro from "@/components/site/FounderIntro";
import HomeHero from "@/components/site/HomeHero";
import LoadingScreen from "@/components/site/LoadingScreen";
import Process from "@/components/site/Process";
import ProjectCard from "@/components/site/ProjectCard";
import Regions from "@/components/site/Regions";
import ServiceList from "@/components/site/ServiceList";
import Shell from "@/components/site/Shell";
import { getProjects } from "@/lib/projects";
import { createPage } from "@/lib/createPage";
import { LOCALES } from "@/lib/locales";

const { generateMetadata, render } = createPage({
  path: "",
  title: [
    "Coreva Systems, páginas web y software en Los Ángeles",
    "Coreva Systems, websites and software in Los Angeles",
  ],
  description: [
    "Agencia de software en Los Ángeles. Páginas web, apps y sistemas para negocios pequeños del Inland Empire, el sur de California y El Salvador.",
    "Software agency in Los Angeles. Websites, apps and software for small businesses in the Inland Empire, Southern California and El Salvador.",
  ],
});

export { generateMetadata };
export const generateStaticParams = () => LOCALES.map((lang) => ({ lang }));

export default render(async function Home({ lang, L }) {
  const projects = await getProjects();
  // In English the work that is already live goes first: it is what a client in
  // the US looks for. In Spanish, the newest first.
  const isLive = ({ status }) => status === "live";
  const featured = projects
    .filter((project) => project.featured)
    .sort((a, b) => (lang === "en" ? isLive(b) - isLive(a) : 0))
    .slice(0, 6);

  return (
    <Shell lang={lang} home>
      <LoadingScreen />
      <HomeHero lang={lang} projects={featured.filter(({ screen }) => screen).slice(0, 4)} />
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
      <ServiceList lang={lang} />
      <div className="founder-home">
        <FounderIntro lang={lang} />
      </div>
      <Answers lang={lang} />
      <Regions lang={lang} />
      <Process lang={lang} />
      <ContactPicker lang={lang} />
    </Shell>
  );
});
