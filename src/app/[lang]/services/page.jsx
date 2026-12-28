import OfferPage from "@/components/site/OfferPage";
import { createPage } from "@/lib/createPage";
import { LOCALES } from "@/lib/locales";

const { generateMetadata, render } = createPage({
  path: "/services",
  title: ["Servicios", "Services"],
  description: [
    "Páginas web, tiendas en línea, apps, software a la medida, automatización con IA y mantenimiento para negocios de El Salvador.",
    "Websites, online stores, apps, custom software, AI automation and maintenance for businesses in El Salvador.",
  ],
});

export { generateMetadata };
export const generateStaticParams = () => LOCALES.map((lang) => ({ lang }));

export default render(async function Services({ lang, L }) {
  return (
    <OfferPage
      lang={lang}
      page="services"
      title={L("Lo que hacemos", "What we do")}
      intro={L(
        "Seis formas de trabajar juntos, desde una página sencilla hasta un sistema completo.",
        "Six ways to work together, from a simple website to a complete system."
      )}
    />
  );
});
