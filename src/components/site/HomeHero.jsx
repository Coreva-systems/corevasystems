import { translator } from "@/lib/translator";
import { Button, MessageButton } from "@/components/site/Button";
import CityBlock from "@/components/site/CityBlock";
import DoorStage from "@/components/site/DoorStage";

export default function HomeHero({ lang, projects }) {
  const L = translator(lang);

  return (
    <section className="opening">
      <div className="hero">
        <div className="hero-text">
          <h1 className="h1">
            {L(
              "La puerta de su negocio al mundo digital",
              "Your business’s door to the digital world"
            )}
          </h1>
          <p className="lead">
            {L(
              "Diseñamos y construimos páginas web, sistemas y apps para negocios de El Salvador y Latinoamérica.",
              "We design and build websites, software and apps for businesses in El Salvador and Latin America."
            )}
          </p>
          <div className="actions">
            <MessageButton lang={lang} />
            <Button href={`/${lang}/projects`} variant="line">
              {L("Ver proyectos", "See our work")}
            </Button>
          </div>
        </div>
        <DoorStage
          lang={lang}
          slides={projects.map(({ slug, name, kind, screen }) => ({
            slug,
            name,
            kind: kind[lang],
            src: screen?.src,
            alt: screen?.alt[lang],
          }))}
        />
      </div>
      <CityBlock />
    </section>
  );
}
