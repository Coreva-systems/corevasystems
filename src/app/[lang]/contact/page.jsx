import ContactPicker from "@/components/site/ContactPicker";
import Faq from "@/components/site/Faq";
import Shell from "@/components/site/Shell";
import { createPage } from "@/lib/createPage";
import { LOCALES } from "@/lib/locales";

const { generateMetadata, render } = createPage({
  path: "/contact",
  title: ["Contacto", "Contact"],
  description: [
    "Cuénteme qué necesita su negocio y le digo por dónde empezar.",
    "Tell me what your business needs and I’ll tell you where to start.",
  ],
});

export { generateMetadata };
export const generateStaticParams = () => LOCALES.map((lang) => ({ lang }));

export default render(function Contact({ lang, L }) {
  return (
    <Shell lang={lang}>
      <ContactPicker lang={lang} heading="h1" />
      <Faq lang={lang} />
      <div style={{ height: "clamp(64px, 8vw, 120px)" }} />
    </Shell>
  );
});
