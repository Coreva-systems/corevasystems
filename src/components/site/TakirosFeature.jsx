import Scallop from "@/components/site/Scallop";
import { translator } from "@/lib/translator";

export default function TakirosFeature({ lang }) {
  const L = translator(lang);

  return (
    <article id="takiros" style={{ background: "#E8557F" }}>
      <Scallop from="#14304A" />
      <div
        style={{ padding: "clamp(40px, 5vw, 64px) 0 clamp(52px, 6vw, 80px)" }}
      >
        <div
          style={{
            maxWidth: "1296px",
            margin: "0 auto",
            boxSizing: "border-box",
            padding: "0 clamp(20px, 5vw, 72px)",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: "16px 64px",
          }}
        >
          <div style={{ flex: "1 1 320px", minWidth: 0 }}>
            <h3
              style={{
                margin: 0,
                fontSize: "clamp(32px, 3.6vw, 48px)",
                lineHeight: 1.04,
                fontWeight: 700,
                letterSpacing: "-0.03em",
              }}
            >
              Takiros
            </h3>
            <p style={{ margin: "12px 0 0", fontWeight: 700 }}>
              {L("Su página está en camino.", "Their website is on the way.")}
            </p>
          </div>
          <p
            style={{
              flex: "1.3 1 380px",
              minWidth: 0,
              margin: 0,
              fontSize: "20px",
              maxWidth: "34em",
            }}
          >
            {L(
              "Snacks mexicanos en Ahuachapán. Hoy toman los pedidos por teléfono y WhatsApp.",
              "Mexican snacks in Ahuachapán, El Salvador. Today they take orders by phone and WhatsApp."
            )}
          </p>
        </div>
      </div>
    </article>
  );
}
