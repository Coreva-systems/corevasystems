import { translator } from "@/lib/translator";
import { Button } from "@/components/site/Button";
import Screen from "@/components/site/Screen";

export default function AcademyBand({ lang, project }) {
  const L = translator(lang);

  return (
    <section className="wrap section split academy-band">
      <div className="split-side">
        <h2 className="h2">
          {L(
            "Digitalizar un país empieza por enseñarle a su gente",
            "Taking a country digital starts with teaching its people"
          )}
        </h2>
        <p>
          {L(
            "Tagi Academy es nuestra escuela: campamentos para niños y clases para adultos sin título. Muy pronto.",
            "Tagi Academy is our school: camps for kids and classes for adults without a degree. Coming soon."
          )}
        </p>
        <Button href={`/${lang}/academy`} variant="line">
          {L("Conocer la academia", "Meet the academy")}
        </Button>
      </div>
      {project && (
        <div className="split-main">
          <Screen lang={lang} project={project} />
        </div>
      )}
    </section>
  );
}
