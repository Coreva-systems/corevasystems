import { Button } from "@/components/site/Button";
import Cats from "@/components/site/Cats";
import CherosFeature from "@/components/site/CherosFeature";
import ContactPicker from "@/components/site/ContactPicker";
import Directory from "@/components/site/Directory";
import HomeHero from "@/components/site/HomeHero";
import LoadingScreen from "@/components/site/LoadingScreen";
import NameYourShop from "@/components/site/NameYourShop";
import Nubi from "@/components/site/Nubi";
import Scallop from "@/components/site/Scallop";
import Shell from "@/components/site/Shell";
import Teaser from "@/components/site/Teaser";
import { color } from "@/components/site/styles";
import { createPage } from "@/lib/createPage";
import { LOCALES } from "@/lib/locales";

const { generateMetadata, render } = createPage({
  path: "",
  title: [
    "Coreva Systems, páginas web y sistemas para El Salvador",
    "Coreva Systems, websites and software for El Salvador",
  ],
  description: [
    "Páginas web, puntos de venta y sistemas para negocios de El Salvador y Latinoamérica, y clases de tecnología para niños y adultos.",
    "Websites, point of sale and software for businesses in El Salvador and Latin America, plus technology classes for kids and adults.",
  ],
});

export { generateMetadata };
export const generateStaticParams = () => LOCALES.map((lang) => ({ lang }));

const NUBI = { width: "min(100%, 300px)", height: "auto", overflow: "visible" };

export default render(function Home({ lang, L }) {
  return (
    <Shell lang={lang} home>
      <LoadingScreen />
      <HomeHero lang={lang} />
      <NameYourShop lang={lang} />
      <div style={{ height: "clamp(64px, 8vw, 112px)" }} />
      <CherosFeature
        lang={lang}
        edge="#FFFFFF"
        action={
          <Button href={`/${lang}/projects/cheros`} background="#151515">
            {L("Conocer Cheros", "Meet Cheros")}
          </Button>
        }
      />
      <Teaser
        size="large"
        from={color.yellow}
        background={color.black}
        color="#FFFFFF"
        title={L(
          "Digitalizar un país empieza por enseñarle a su gente",
          "Taking a country digital starts with teaching its people"
        )}
        text={L(
          "Tagi Academy es la escuela de Coreva Systems. Campamentos para niños y clases para adultos sin título. Muy pronto.",
          "Tagi Academy is the Coreva Systems school. Camps for kids and classes for adults without a degree. Coming soon."
        )}
        art={<Cats />}
        href={`/${lang}/academy`}
        action={L("Entrar a la academia", "Visit the academy")}
        buttonBackground={color.coral}
        buttonColor={color.black}
      />
      <Teaser
        size="large"
        from={color.black}
        background={color.navy}
        color="#FFFFFF"
        title={L(
          "Digitalizando El Salvador, clínica por clínica",
          "Taking El Salvador digital, one clinic at a time"
        )}
        text={L(
          "CuidaCloud saca a las clínicas del papel: citas en línea y expedientes en pantalla. En desarrollo, con demo para probar.",
          "CuidaCloud gets clinics off paper: online booking and records on screen. In development, with a demo to try."
        )}
        art={<Nubi style={NUBI} />}
        href={`/${lang}/projects/cuidacloud`}
        action={L("Conocer CuidaCloud", "Meet CuidaCloud")}
        buttonBackground="#FFFFFF"
        buttonColor={color.navy}
        secondary={{
          href: "https://brisalma.cuidacloud.com",
          label: L("Probar la demo", "Try the demo"),
        }}
      />
      <Directory lang={lang} from={color.navy} />
      <Scallop from={color.night} />
      <ContactPicker lang={lang} />
    </Shell>
  );
});
