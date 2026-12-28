import OfferPage from "@/components/site/OfferPage";
import { createPage } from "@/lib/createPage";
import { LOCALES } from "@/lib/locales";

const { generateMetadata, render } = createPage({
  path: "/solutions",
  title: ["Soluciones", "Solutions"],
  description: [
    "Pedidos por WhatsApp, citas, cobros, inventario y expedientes: busque el problema de su negocio.",
    "WhatsApp orders, bookings, payments, stock and records: find the problem your business has.",
  ],
});

export { generateMetadata };
export const generateStaticParams = () => LOCALES.map((lang) => ({ lang }));

export default render(function Solutions({ lang, L }) {
  return (
    <OfferPage
      lang={lang}
      page="solutions"
      title={L("¿Qué quiere resolver?", "What do you want to solve?")}
      intro={L(
        "No hace falta saber de tecnología. Busque el problema y le digo cómo se arregla.",
        "You don’t need to know about technology. Find the problem and I’ll tell you how to fix it."
      )}
      background="#BFE8DC"
    />
  );
});
