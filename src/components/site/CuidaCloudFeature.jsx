import { Button } from "@/components/site/Button";
import Carousel from "@/components/site/Carousel";
import Nubi from "@/components/site/Nubi";
import { translator } from "@/lib/translator";

export default function CuidaCloudFeature({ lang }) {
  const L = translator(lang);

  return (
    <article
      id="cuidacloud"
      style={{ background: "#14304A", color: "#FFFFFF" }}
    >
      <div
        style={{ padding: "clamp(48px, 6vw, 84px) 0 clamp(64px, 8vw, 112px)" }}
      >
        <div
          style={{
            maxWidth: "1296px",
            margin: "0 auto",
            boxSizing: "border-box",
            padding: "0 clamp(20px, 5vw, 72px)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <svg
              viewBox="0 0 200 170"
              width="68"
              height="58"
              aria-hidden="true"
            >
              <path
                d="M52 138 C24 138 18 100 44 92 C40 62 74 46 96 60 C106 34 152 34 162 66 C190 64 196 110 170 120 C172 134 162 138 150 138 Z"
                fill="#FFFFFF"
                stroke="#8FC1EA"
                strokeWidth="9"
                strokeLinejoin="round"
              />
              <path
                transform="translate(80 72) scale(2)"
                d="M12 22 C12 22 0 14 0 7 C0 1 7 -1 12 5 C17 -1 24 1 24 7 C24 14 12 22 12 22 Z"
                fill="#E8604C"
              />
            </svg>
            <p
              style={{
                margin: 0,
                fontFamily: "var(--font-nunito), system-ui, sans-serif",
                fontSize: "32px",
                lineHeight: 1,
                fontWeight: 900,
              }}
            >
              <span style={{ color: "#FFFFFF" }}>Cuida</span>
              <span style={{ color: "#8FC1EA" }}>Cloud</span>
            </p>
          </div>
          <div
            style={{
              marginTop: "32px",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "24px 56px",
            }}
          >
            <div style={{ flex: "999 1 520px", minWidth: 0 }}>
              <h1
                style={{
                  margin: 0,
                  fontSize: "clamp(42px, 6vw, 84px)",
                  lineHeight: 0.98,
                  fontWeight: 700,
                  letterSpacing: "-0.04em",
                  textWrap: "balance",
                }}
              >
                {L(
                  "Digitalizando El Salvador, clínica por clínica",
                  "Taking El Salvador digital, one clinic at a time"
                )}
              </h1>
              <p
                style={{
                  margin: "24px 0 0",
                  fontSize: "21px",
                  maxWidth: "34em",
                }}
              >
                {L(
                  "Muchas clínicas pequeñas todavía guardan los expedientes en carpetas y dan las citas por teléfono. CuidaCloud es el sistema que estoy construyendo para cambiar eso.",
                  "Many small clinics still keep records in paper folders and book appointments by phone. CuidaCloud is the software I’m building to change that."
                )}
              </p>
            </div>
            <div
              style={{
                flex: "1 1 240px",
                minWidth: 0,
                display: "flex",
                justifyContent: "center",
              }}
            >
              <Nubi
                style={{ width: "100%", maxWidth: "300px", height: "auto" }}
              />
            </div>
          </div>
          <div style={{ marginTop: "clamp(40px, 5vw, 72px)" }}>
            <h2
              style={{
                margin: "0 0 18px",
                fontSize: "26px",
                lineHeight: 1.2,
                fontWeight: 700,
              }}
            >
              {L("Lo que va a resolver", "What it will fix")}
            </h2>
            <ul
              style={{
                listStyle: "none",
                margin: 0,
                padding: 0,
                borderBottom: "1px solid #47647F",
              }}
            >
              <li
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "4px 48px",
                  padding: "20px 0",
                  borderTop: "1px solid #47647F",
                }}
              >
                <span
                  style={{ flex: "1 1 280px", minWidth: 0, color: "#C9DCEB" }}
                >
                  {L(
                    "Expedientes en carpetas de papel",
                    "Records in paper folders"
                  )}
                </span>
                <strong
                  style={{
                    flex: "1.4 1 320px",
                    minWidth: 0,
                    fontSize: "22px",
                    lineHeight: 1.35,
                  }}
                >
                  {L(
                    "Cada expediente en la computadora, y queda registro de quién lo abrió",
                    "Every record on the computer, with a log of who opened it"
                  )}
                </strong>
              </li>
              <li
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "4px 48px",
                  padding: "20px 0",
                  borderTop: "1px solid #47647F",
                }}
              >
                <span
                  style={{ flex: "1 1 280px", minWidth: 0, color: "#C9DCEB" }}
                >
                  {L(
                    "Citas solo por teléfono o WhatsApp",
                    "Appointments only by phone or WhatsApp"
                  )}
                </span>
                <strong
                  style={{
                    flex: "1.4 1 320px",
                    minWidth: 0,
                    fontSize: "22px",
                    lineHeight: 1.35,
                  }}
                >
                  {L(
                    "El paciente agenda en línea, a cualquier hora",
                    "Patients book online, at any hour"
                  )}
                </strong>
              </li>
              <li
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "4px 48px",
                  padding: "20px 0",
                  borderTop: "1px solid #47647F",
                }}
              >
                <span
                  style={{ flex: "1 1 280px", minWidth: 0, color: "#C9DCEB" }}
                >
                  {L(
                    "Pacientes que olvidan la cita",
                    "Patients who forget their appointment"
                  )}
                </span>
                <strong
                  style={{
                    flex: "1.4 1 320px",
                    minWidth: 0,
                    fontSize: "22px",
                    lineHeight: 1.35,
                  }}
                >
                  {L(
                    "Un recordatorio que les llega al WhatsApp",
                    "A reminder that arrives on WhatsApp"
                  )}
                </strong>
              </li>
              <li
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "4px 48px",
                  padding: "20px 0",
                  borderTop: "1px solid #47647F",
                }}
              >
                <span
                  style={{ flex: "1 1 280px", minWidth: 0, color: "#C9DCEB" }}
                >
                  {L(
                    "Salvadoreños que viajan desde Estados Unidos",
                    "Salvadorans traveling from the United States"
                  )}
                </span>
                <strong
                  style={{
                    flex: "1.4 1 320px",
                    minWidth: 0,
                    fontSize: "22px",
                    lineHeight: 1.35,
                  }}
                >
                  {L(
                    "Reservan su cita antes de comprar el vuelo",
                    "They book before they buy the flight"
                  )}
                </strong>
              </li>
            </ul>
            <p style={{ margin: "20px 0 0", color: "#C9DCEB" }}>
              {L(
                "En desarrollo. Estoy buscando las primeras clínicas para probarlo.",
                "In development. I’m looking for the first clinics to try it."
              )}
            </p>
            <Button
              href={`/${lang}/contact`}
              background="#FFFFFF"
              color="#14304A"
              style={{ marginTop: "22px" }}
            >
              {L(
                "Quiero probarlo en mi clínica",
                "I want to try it in my clinic"
              )}
            </Button>
          </div>
        </div>
        <div id="demos">
          <Carousel
            lang={lang}
            title={L(
              "Dos clínicas ficticias para que lo pruebe hoy",
              "Two fictional clinics you can try today"
            )}
            label={L("Pantallas de las demos", "Demo screens")}
            buttonColor="#8FC1EA"
            arrowColor="#14304A"
            items={[
              {
                src: "/images/projects/brisalma-home.webp",
                width: 1350,
                height: 844,
                alt: L(
                  "Inicio de la demo de Clínica Brisalma",
                  "Clínica Brisalma demo home page"
                ),
                caption: L(
                  "Clínica Brisalma, demo médica",
                  "Clínica Brisalma, medical demo"
                ),
              },
              {
                src: "/images/projects/brisalma-booking.webp",
                width: 1350,
                height: 844,
                alt: L(
                  "Reserva de cita en Clínica Brisalma, paso 1 de 4",
                  "Booking at Clínica Brisalma, step 1 of 4"
                ),
                caption: L(
                  "Agendar toma cuatro pasos",
                  "Booking takes four steps"
                ),
              },
              {
                src: "/images/projects/brisalma-dental.webp",
                width: 1350,
                height: 844,
                alt: L(
                  "Inicio de la demo de Brisalma Dental, con las horas disponibles en forma de sonrisa",
                  "Brisalma Dental demo home page, with open times shaped like a smile"
                ),
                caption: L(
                  "Brisalma Dental, demo para dentistas",
                  "Brisalma Dental, demo for dentists"
                ),
              },
            ]}
          />
          <div
            style={{
              maxWidth: "1296px",
              margin: "0 auto",
              boxSizing: "border-box",
              padding: "0 clamp(20px, 5vw, 72px)",
              marginTop: "16px",
              display: "flex",
              flexWrap: "wrap",
              gap: "0 32px",
            }}
          >
            <a
              href="https://brisalma.cuidacloud.com"
              style={{
                display: "inline-flex",
                alignItems: "center",
                minHeight: "48px",
                fontWeight: 700,
                color: "#FFFFFF",
                textDecoration: "underline",
                textUnderlineOffset: "5px",
              }}
            >
              {L("Probar Clínica Brisalma", "Try Clínica Brisalma")}
            </a>
            <a
              href="https://brisalmadental.cuidacloud.com"
              style={{
                display: "inline-flex",
                alignItems: "center",
                minHeight: "48px",
                fontWeight: 700,
                color: "#FFFFFF",
                textDecoration: "underline",
                textUnderlineOffset: "5px",
              }}
            >
              {L("Probar Brisalma Dental", "Try Brisalma Dental")}
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
