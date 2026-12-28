import { translator } from "@/lib/translator";
import { MessageButton } from "@/components/site/Button";

export default function Closing({ lang }) {
  const L = translator(lang);

  return (
    <section className="band-violet">
      <div className="wrap section closing">
        <h2 className="h2">
          {L(
            "Cuéntenos de su negocio y vemos por dónde empezar",
            "Tell us about your business and we’ll see where to start"
          )}
        </h2>
        <MessageButton lang={lang} variant="light" />
      </div>
    </section>
  );
}
