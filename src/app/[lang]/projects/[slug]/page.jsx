import { notFound } from "next/navigation";
import ProjectPage from "@/components/site/ProjectPage";
import { LOCALES, isValidLocale } from "@/lib/locales";
import { getProject, getProjects } from "@/lib/projects";
import { buildLocalizedMetadata } from "@/lib/seo";

export async function generateStaticParams() {
  const projects = await getProjects();
  return LOCALES.flatMap((lang) =>
    projects.map(({ slug }) => ({ lang, slug }))
  );
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  const project = isValidLocale(lang) && (await getProject(slug));
  if (!project) return {};

  return buildLocalizedMetadata({
    lang,
    path: `/projects/${slug}`,
    seo: { title: project.name, description: project.summary[lang] },
  });
}

export default async function Page({ params }) {
  const { lang, slug } = await params;
  if (!isValidLocale(lang)) notFound();

  const projects = await getProjects();
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) notFound();

  return (
    <ProjectPage
      lang={lang}
      project={projects[index]}
      next={
        projects.length > 1 ? projects[(index + 1) % projects.length] : null
      }
    />
  );
}
