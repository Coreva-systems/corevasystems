import AcademyFeature from "@/components/site/AcademyFeature";
import Closing from "@/components/site/Closing";
import Scallop from "@/components/site/Scallop";
import Shell from "@/components/site/Shell";
import { color } from "@/components/site/styles";
import { createPage } from "@/lib/createPage";
import { LOCALES } from "@/lib/locales";

const { generateMetadata, render } = createPage({
  path: "/academy",
  title: ["Tagi Academy", "Tagi Academy"],
  description: [
    "La escuela de Coreva Systems: campamentos para niños y clases de programación e IA para adultos sin título. Muy pronto.",
    "The Coreva Systems school: camps for kids and coding and AI classes for adults without a degree. Coming soon.",
  ],
});

export { generateMetadata };
export const generateStaticParams = () => LOCALES.map((lang) => ({ lang }));

export default render(function Academy({ lang, L }) {
  return (
    <Shell lang={lang}>
      <AcademyFeature lang={lang} />
      <Scallop from={color.black} />
      <Closing lang={lang} />
    </Shell>
  );
});
