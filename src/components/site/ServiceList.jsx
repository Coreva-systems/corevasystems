import { translator } from "@/lib/translator";
import { SERVICES } from "@/content/offers";
import { Button } from "@/components/site/Button";

export default function ServiceList({ lang }) {
  const L = translator(lang);

  return (
    <section className="wrap section split">
      <div className="split-side">
        <h2 className="h2">{L("Lo que hacemos", "What we do")}</h2>
        <Button href={`/${lang}/services`} variant="line">
          {L("Ver servicios", "See services")}
        </Button>
      </div>
      <ul className="rows split-main">
        {SERVICES.map(({ title, summary }) => (
          <li key={title[1]}>
            <h3 className="h3">{L(...title)}</h3>
            <p>{L(...summary)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
