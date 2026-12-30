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
              "Páginas web y software para negocios pequeños",
              "Websites and software for small businesses"
            )}
          </h1>
          <p className="lead">
            {L(
              "Coreva Systems es la agencia de Carlos Cordova, ingeniero de software en Los Ángeles. Habla directo con quien construye su proyecto, en español o en inglés.",
              "Coreva Systems is run by Carlos Cordova, a software engineer in Los Angeles. You talk directly to the person who builds your project, in English or Spanish."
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
