import Image from "next/image";
import Cats from "@/components/site/Cats";
import ClinicaAriasFeature from "@/components/site/ClinicaAriasFeature";
import Closing from "@/components/site/Closing";
import Nubi from "@/components/site/Nubi";
import PageHead from "@/components/site/PageHead";
import Scallop from "@/components/site/Scallop";
import Shell from "@/components/site/Shell";
import Street from "@/components/site/Street";
import TakirosFeature from "@/components/site/TakirosFeature";
import Teaser from "@/components/site/Teaser";
import { color } from "@/components/site/styles";
import { createPage } from "@/lib/createPage";
import { LOCALES } from "@/lib/locales";

const { generateMetadata, render } = createPage({
  path: "/projects",
  title: ["Proyectos", "Projects"],
  description: [
    "Cheros POS, Tagi Academy, CuidaCloud, Takiros y Clínica Arias.",
    "Cheros POS, Tagi Academy, CuidaCloud, Takiros and Clínica Arias.",
  ],
});

export { generateMetadata };
export const generateStaticParams = () => LOCALES.map((lang) => ({ lang }));

const NUBI = { width: "min(100%, 300px)", height: "auto", overflow: "visible" };

export default render(function Projects({ lang, L }) {
  return (
    <Shell lang={lang}>
      <PageHead
        title={L("La cuadra de Coreva", "The Coreva block")}
        intro={L(
          "Toque un local para entrar. Uno ya está en línea y los otros van en camino.",
          "Tap a shop to step in. One is live and the others are on their way."
        )}
      />
      <div style={{ overflowX: "auto" }}>
        <Street lang={lang} />
        <div
          aria-hidden="true"
          style={{
            minWidth: "1320px",
            height: "20px",
            background: "#D6D5E0",
            borderBottom: `10px solid ${color.ink}`,
          }}
        />
      </div>
      <div style={{ height: "clamp(56px, 7vw, 96px)" }} />
      <Teaser
        from="#FFFFFF"
        background={color.yellow}
        color="#151515"
        title="Cheros POS"
        status={L("Producto propio, en diseño.", "My own product, in design.")}
        text={L(
          "Un punto de venta para restaurantes, tiendas y ferreterías.",
          "A point of sale for restaurants, shops and hardware stores."
        )}
        art={
          <Image
            src="/images/projects/cheros.webp"
            alt={L("Los personajes de Cheros POS", "The Cheros POS characters")}
            width={1200}
            height={750}
            sizes="(max-width: 860px) 90vw, 640px"
            style={{ display: "block", width: "100%", height: "auto" }}
          />
        }
        href={`/${lang}/projects/cheros`}
        action={L("Entrar a Cheros", "Step into Cheros")}
        buttonBackground="#151515"
      />
      <Teaser
        from={color.yellow}
        background={color.black}
        color="#FFFFFF"
        title="Tagi Academy"
        status={L("La escuela, muy pronto.", "The school, coming soon.")}
        text={L(
          "Programación e IA en español, para niños y para adultos sin título.",
          "Coding and AI in Spanish, for kids and for adults without a degree."
        )}
        art={<Cats />}
        href={`/${lang}/academy`}
        action={L("Entrar a la academia", "Visit the academy")}
        buttonBackground={color.coral}
        buttonColor={color.black}
      />
      <Teaser
        from={color.black}
        background={color.navy}
        color="#FFFFFF"
        title="CuidaCloud"
        status={L(
          "Producto propio, en desarrollo.",
          "My own product, in development."
        )}
        text={L(
          "El sistema para que las clínicas dejen el papel.",
          "The software that gets clinics off paper."
        )}
        art={<Nubi style={NUBI} />}
        href={`/${lang}/projects/cuidacloud`}
        action={L("Entrar a CuidaCloud", "Step into CuidaCloud")}
        buttonBackground="#FFFFFF"
        buttonColor={color.navy}
      />
      <TakirosFeature lang={lang} />
      <ClinicaAriasFeature lang={lang} />
      <Scallop from={color.teal} />
      <Closing lang={lang} />
    </Shell>
  );
});
