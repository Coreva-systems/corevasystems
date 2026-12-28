import { Button } from "@/components/site/Button";
import Cats from "@/components/site/Cats";
import CherosFeature from "@/components/site/CherosFeature";
import ClinicaAriasFeature from "@/components/site/ClinicaAriasFeature";
import Closing from "@/components/site/Closing";
import CuidaCloudDemos from "@/components/site/CuidaCloudDemos";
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
      <CherosFeature
        lang={lang}
        edge="#FFFFFF"
        action={
          <Button href={`/${lang}/projects/cheros`} background="#151515">
            {L("Entrar a Cheros", "Step into Cheros")}
          </Button>
        }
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
        secondary={{
          href: "https://brisalma.cuidacloud.com",
          label: L("Probar la demo", "Try the demo"),
        }}
      >
        <CuidaCloudDemos lang={lang} />
      </Teaser>
      <TakirosFeature lang={lang} />
      <ClinicaAriasFeature lang={lang} />
      <Scallop from={color.teal} />
      <Closing lang={lang} />
    </Shell>
  );
});
