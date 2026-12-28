import ScrollGallery from "@/components/site/ScrollGallery";
import { translator } from "@/lib/translator";

export default function CuidaCloudDemos({ lang }) {
  const L = translator(lang);

  return (
    <ScrollGallery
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
          href: "https://brisalma.cuidacloud.com",
          action: L("Probar esta demo", "Try this demo"),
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
          href: "https://brisalma.cuidacloud.com",
          action: L("Probar esta demo", "Try this demo"),
          width: 1350,
          height: 844,
          alt: L(
            "Reserva de cita en Clínica Brisalma, paso 1 de 4",
            "Booking at Clínica Brisalma, step 1 of 4"
          ),
          caption: L("Agendar toma cuatro pasos", "Booking takes four steps"),
        },
        {
          src: "/images/projects/brisalma-dental.webp",
          href: "https://brisalmadental.cuidacloud.com",
          action: L("Probar esta demo", "Try this demo"),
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
  );
}
