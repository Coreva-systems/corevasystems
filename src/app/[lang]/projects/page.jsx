import Closing from "@/components/site/Closing";
import PageHead from "@/components/site/PageHead";
import ProjectCard from "@/components/site/ProjectCard";
import Shell from "@/components/site/Shell";
import { getProjects } from "@/lib/projects";
import { createPage } from "@/lib/createPage";
import { LOCALES } from "@/lib/locales";

const { generateMetadata, render } = createPage({
  path: "/projects",
  title: ["Proyectos", "Projects"],
  description: [
    "Páginas, sistemas y apps que hemos construido o estamos construyendo.",
    "Websites, software and apps we have built or are building.",
  ],
});

export { generateMetadata };
export const generateStaticParams = () => LOCALES.map((lang) => ({ lang }));

export default render(async function Projects({ lang, L }) {
  const projects = await getProjects();

  return (
    <Shell lang={lang}>
      <PageHead
        title={L("Proyectos", "Our work")}
        intro={L(
          "Trabajo para clientes y productos propios. En cada uno le decimos si ya está en línea o si lo estamos construyendo.",
          "Client work and our own products. Each one says whether it’s live or still being built."
        )}
      />
      <div className="wrap project-list">
        <div className="project-grid">
          {projects.map((project) => (
            <ProjectCard
              key={project.slug}
              lang={lang}
              project={project}
              heading="h2"
            />
          ))}
        </div>
      </div>
      <Closing lang={lang} />
    </Shell>
  );
});
