import Image from "next/image";
import { Button } from "@/components/site/Button";
import Scallop from "@/components/site/Scallop";
import { translator } from "@/lib/translator";

export default function ClinicaAriasFeature({ lang }) {
  const L = translator(lang);

  return (
    <article
      id="clinica-arias"
      style={{ background: "#0A506B", color: "#FFFFFF" }}
    >
      <Scallop from="#E8557F" />
      <div
        style={{ padding: "clamp(48px, 6vw, 84px) 0 clamp(64px, 8vw, 112px)" }}
      >
        <div
          style={{
            maxWidth: "1296px",
            margin: "0 auto",
            boxSizing: "border-box",
            padding: "0 clamp(20px, 5vw, 72px)",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "28px 64px",
          }}
        >
          <div style={{ flex: "999 1 520px", minWidth: 0 }}>
            <Image
              src="/images/projects/clinica-arias.webp"
              width={1350}
              height={844}
              alt={L(
                "Inicio de la página de Clínica Arias",
                "Clínica Arias home page"
              )}
              style={{
                display: "block",
                width: "100%",
                aspectRatio: 1.6,
                objectFit: "cover",
                objectPosition: "0 0",
                background: "#0A506B",
              }}
              sizes="(max-width: 860px) 90vw, 820px"
            />
          </div>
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
              Clínica Arias
            </h3>
            <p
              style={{ margin: "12px 0 0", fontWeight: 700, color: "#A9DDEE" }}
            >
              {L("Cliente. En línea desde 2024.", "Client. Live since 2024.")}
            </p>
            <p
              style={{ margin: "14px 0 0", fontSize: "20px", maxWidth: "32em" }}
            >
              {L(
                "La página de una clínica dental en Atiquizaya. Los pacientes ven los servicios, la dirección y cómo pedir su cita.",
                "The website of a dental clinic in Atiquizaya, El Salvador. Patients see the services, the address and how to book."
              )}
            </p>
            <Button
              href="https://www.clinicaariasdent.com"
              background="#FFFFFF"
              color="#0A506B"
              style={{ marginTop: "24px" }}
            >
              {L("Visitar la página", "Visit the website")}
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
