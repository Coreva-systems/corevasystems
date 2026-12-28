import OfferPage from "@/components/site/OfferPage";
import { createPage } from "@/lib/createPage";
import { LOCALES } from "@/lib/locales";

const { generateMetadata, render } = createPage({
  path: "/industries",
  title: ["Industrias", "Industries"],
  description: [
    "Sistemas y páginas para clínicas, restaurantes, tiendas, ferreterías, construcción y escuelas.",
    "Software and websites for clinics, restaurants, shops, hardware stores, construction and schools.",
  ],
});

export { generateMetadata };
export const generateStaticParams = () => LOCALES.map((lang) => ({ lang }));

export default render(function Industries({ lang, L }) {
  return (
    <OfferPage
      lang={lang}
      page="industries"
      title={L(
        "¿Qué tipo de negocio tiene?",
        "What kind of business do you have?"
      )}
      intro={L(
        "Cada negocio trabaja distinto. Busque el suyo.",
        "Every business works differently. Find yours."
      )}
      background="#FFD98A"
    />
  );
});
