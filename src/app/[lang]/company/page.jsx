import Closing from "@/components/site/Closing";
import CompanyStory from "@/components/site/CompanyStory";
import FounderIntro from "@/components/site/FounderIntro";
import Scallop from "@/components/site/Scallop";
import Shell from "@/components/site/Shell";
import Toolbox from "@/components/site/Toolbox";
import { color } from "@/components/site/styles";
import { createPage } from "@/lib/createPage";
import { LOCALES } from "@/lib/locales";

const { generateMetadata, render } = createPage({
  path: "/company",
  title: ["Empresa", "Company"],
  description: [
    "Carlos Córdova, fundador de Coreva Systems: cómo trabaja, el camino recorrido y las herramientas que usa.",
    "Carlos Cordova, founder of Coreva Systems: how he works, the road so far and the tools he uses.",
  ],
});

export { generateMetadata };
export const generateStaticParams = () => LOCALES.map((lang) => ({ lang }));

export default render(function Company({ lang, L }) {
  return (
    <Shell lang={lang}>
      <FounderIntro lang={lang} />
      <CompanyStory lang={lang} />
      <Toolbox lang={lang} />
      <Scallop from={color.green} />
      <Closing lang={lang} />
    </Shell>
  );
});
