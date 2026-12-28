import { translator } from "@/lib/translator";

export default function Faq({ lang }) {
  const L = translator(lang);

  return (
    <section
      style={{
        maxWidth: "1296px",
        margin: "0 auto",
        padding: "clamp(80px, 10vw, 144px) clamp(20px, 5vw, 72px) 0",
        boxSizing: "border-box",
        display: "flex",
        flexWrap: "wrap",
        gap: "32px 64px",
      }}
    >
      <h2
        style={{
          flex: "1 1 320px",
          minWidth: 0,
          margin: 0,
          fontSize: "clamp(34px, 4.4vw, 60px)",
          lineHeight: 1.02,
          fontWeight: 700,
          letterSpacing: "-0.03em",
        }}
      >
        {L("Lo que me preguntan", "Questions people ask")}
      </h2>
      <div style={{ flex: "2 1 480px", minWidth: 0 }}>
        <details
          open
          style={{ borderTop: "1px solid #A9A7BD", padding: "18px 0" }}
        >
          <summary
            style={{
              minHeight: "32px",
              fontSize: "22px",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            {L("¿Cuánto cuesta?", "How much does it cost?")}
          </summary>
          <p style={{ margin: "10px 0 0", maxWidth: "36em" }}>
            {L(
              "Depende de lo que necesite. Cuénteme de su negocio y le doy el precio antes de empezar.",
              "It depends on what you need. Tell me about your business and I’ll give you the price before we start."
            )}
          </p>
        </details>
        <details style={{ borderTop: "1px solid #A9A7BD", padding: "18px 0" }}>
          <summary
            style={{
              minHeight: "32px",
              fontSize: "22px",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            {L(
              "¿Trabaja en El Salvador y Latinoamérica?",
              "Do you work in El Salvador and Latin America?"
            )}
          </summary>
          <p style={{ margin: "10px 0 0", maxWidth: "36em" }}>
            {L(
              "Sí. Estoy en Los Ángeles y trabajo con negocios de El Salvador y toda Latinoamérica. Todo se puede ver y aprobar desde el teléfono.",
              "Yes. I’m based in Los Angeles and work with businesses in El Salvador and across Latin America. You can review and approve everything from your phone."
            )}
          </p>
        </details>
        <details
          style={{
            borderTop: "1px solid #A9A7BD",
            borderBottom: "1px solid #A9A7BD",
            padding: "18px 0",
          }}
        >
          <summary
            style={{
              minHeight: "32px",
              fontSize: "22px",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            {L(
              "Solo tengo Instagram. ¿Me sirve una página?",
              "I only have Instagram. Do I need a website?"
            )}
          </summary>
          <p style={{ margin: "10px 0 0", maxWidth: "36em" }}>
            {L(
              "Sí. En Google lo buscan por lo que vende y dónde está. La página responde eso y los manda a su WhatsApp.",
              "It helps. On Google, people search for what you sell and where you are. The website answers that and sends them to your WhatsApp."
            )}
          </p>
        </details>
      </div>
    </section>
  );
}
