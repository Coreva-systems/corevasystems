import { translator } from "@/lib/translator";
import { MessageButton } from "@/components/site/Button";
import { type, wrap } from "@/components/site/styles";

export default function Closing({ lang }) {
  const L = translator(lang);

  return (
    <section>
      <div
        style={{
          ...wrap,
          paddingTop: "clamp(64px, 8vw, 112px)",
          paddingBottom: "clamp(64px, 8vw, 112px)",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "24px 48px",
        }}
      >
        <h2 style={{ ...type.h2, maxWidth: "14em" }}>
          {L(
            "Cuénteme de su negocio y vemos por dónde empezar",
            "Tell me about your business and we’ll see where to start"
          )}
        </h2>
        <MessageButton lang={lang} />
      </div>
    </section>
  );
}
