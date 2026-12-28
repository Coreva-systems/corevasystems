import Link from "next/link";
import LinkPending from "@/components/site/LinkPending";
import Screen from "@/components/site/Screen";
import Status from "@/components/site/Status";

export default function ProjectCard({
  lang,
  project,
  heading: Heading = "h3",
}) {
  return (
    <Link href={`/${lang}/projects/${project.slug}`} className="project-card">
      <Screen lang={lang} project={project} />
      <span className="project-card-head">
        <Heading className="h3">{project.name}</Heading>
        <Status lang={lang} status={project.status} />
      </span>
      <span className="project-card-text">{project.headline[lang]}</span>
      <LinkPending />
    </Link>
  );
}
