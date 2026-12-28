import Link from "next/link";
import { translator } from "@/lib/translator";
import { Button } from "@/components/site/Button";
import Check from "@/components/site/Check";
import Closing from "@/components/site/Closing";
import LinkPending from "@/components/site/LinkPending";
import Screen from "@/components/site/Screen";
import ScrollGallery from "@/components/site/ScrollGallery";
import Shell from "@/components/site/Shell";
import Status from "@/components/site/Status";

const formatDate = (iso, lang) =>
  new Intl.DateTimeFormat(lang === "es" ? "es-SV" : "en-US", {
    dateStyle: "long",
    timeZone: "America/El_Salvador",
  }).format(new Date(iso));

// The one template every project uses. Sections without content are left out.
export default function ProjectPage({ lang, project, next }) {
  const L = translator(lang);
  const { links, gallery, features, stack } = project;

  const facts = [
    [L("Tipo", "Type"), project.kind[lang]],
    [L("Cliente", "Client"), project.client?.[lang]],
    [L("Año", "Year"), project.year],
    [
      L("Última actualización", "Last updated"),
      project.updatedAt && formatDate(project.updatedAt, lang),
    ],
  ].filter(([, value]) => value);

  return (
    <Shell lang={lang}>
      <article>
        <header className="wrap project-head">
          <p className="project-back">
            <Link href={`/${lang}/projects`} className="text-link">
              {L("Todos los proyectos", "All projects")}
              <LinkPending />
            </Link>
          </p>
          <div className="project-title">
            <p className="project-name">
              {project.name}
              <Status lang={lang} status={project.status} />
            </p>
            <h1 className="h1">{project.headline[lang]}</h1>
          </div>
          <div className="project-intro">
            <p className="lead">{project.summary[lang]}</p>
            {links.length > 0 && (
              <div className="actions">
                {links.map(({ href, label }, i) => (
                  <Button
                    key={href}
                    href={href}
                    variant={i === 0 ? "solid" : "line"}
                  >
                    {label[lang]}
                  </Button>
                ))}
              </div>
            )}
          </div>
        </header>
        <div className="wrap">
          <Screen lang={lang} project={project} large />
          <dl className="facts">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <section className="wrap section story">
          <div>
            <h2 className="h3">{L("El problema", "The problem")}</h2>
            <p>{project.problem[lang]}</p>
          </div>
          <div>
            <h2 className="h3">{L("La solución", "The solution")}</h2>
            <p>{project.solution[lang]}</p>
          </div>
        </section>
        {features.length > 0 && (
          <section className="band-mist">
            <div className="wrap section split">
              <h2 className="h2 split-side">
                {project.status === "live" || project.status === "prototype"
                  ? L("Lo que incluye", "What it includes")
                  : L("Lo que va a incluir", "What it will include")}
              </h2>
              <ul className="checks checks-wide split-main">
                {features.map((feature) => (
                  <li key={feature.en}>
                    <Check />
                    {feature[lang]}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
        {gallery.length > 1 && (
          <ScrollGallery
            lang={lang}
            title={L("Por dentro", "A look inside")}
            label={`${project.name}, ${L("pantallas", "screens")}`}
            items={gallery.map((item) => ({
              ...item,
              alt: item.alt[lang],
              caption: item.caption?.[lang],
            }))}
          />
        )}
        {stack.length > 0 && (
          <section className="wrap section split">
            <h2 className="h2 split-side">{L("Tecnología", "Technology")}</h2>
            <ul className="stack split-main">
              {stack.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </section>
        )}
        {project.note && (
          <p className="wrap project-note">{project.note[lang]}</p>
        )}
        {next && (
          <nav
            aria-label={L("Siguiente proyecto", "Next project")}
            className="wrap"
          >
            <Link
              href={`/${lang}/projects/${next.slug}`}
              className="project-next"
            >
              <span>{L("Siguiente proyecto", "Next project")}</span>
              <strong className="h2">{next.name}</strong>
              <LinkPending />
            </Link>
          </nav>
        )}
      </article>
      <Closing lang={lang} />
    </Shell>
  );
}
