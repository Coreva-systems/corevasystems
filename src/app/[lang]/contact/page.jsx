import ContactPicker from "@/components/site/ContactPicker";
import Faq from "@/components/site/Faq";
import Shell from "@/components/site/Shell";
import { createPage } from "@/lib/createPage";
import { LOCALES } from "@/lib/locales";

const { generateMetadata, render } = createPage({
  path: "/contact",
  title: ["Contacto", "Contact"],
  description: [
    "Cuéntenos qué necesita su negocio y le decimos por dónde empezar.",
    "Tell us what your business needs and we’ll tell you where to start.",
  ],
});

export { generateMetadata };
export const generateStaticParams = () => LOCALES.map((lang) => ({ lang }));

export default render(async function Contact({ lang, L }) {
  return (
    <Shell lang={lang}>
      <ContactPicker lang={lang} heading="h1" />
      <Faq lang={lang} />
    </Shell>
  );
});
