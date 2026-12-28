import Closing from "@/components/site/Closing";
import CompanyStory from "@/components/site/CompanyStory";
import FounderIntro from "@/components/site/FounderIntro";
import PageHead from "@/components/site/PageHead";
import Shell from "@/components/site/Shell";
import Toolbox from "@/components/site/Toolbox";
import { createPage } from "@/lib/createPage";
import { LOCALES } from "@/lib/locales";

const { generateMetadata, render } = createPage({
  path: "/company",
  title: ["Empresa", "Company"],
  description: [
    "Coreva Systems es una agencia de Los Ángeles que construye páginas web, sistemas y apps para El Salvador y Latinoamérica.",
    "Coreva Systems is a Los Angeles agency that builds websites, software and apps for El Salvador and Latin America.",
  ],
});

export { generateMetadata };
export const generateStaticParams = () => LOCALES.map((lang) => ({ lang }));

export default render(async function Company({ lang, L }) {
  return (
    <Shell lang={lang}>
      <PageHead
        title={L(
          "Abrimos la puerta digital de El Salvador",
          "We’re opening El Salvador’s digital door"
        )}
        intro={L(
          "Coreva Systems es una agencia de software con base en Los Ángeles. Trabajamos con negocios de El Salvador y toda Latinoamérica.",
          "Coreva Systems is a software agency based in Los Angeles. We work with businesses in El Salvador and across Latin America."
        )}
      />
      <FounderIntro lang={lang} />
      <CompanyStory lang={lang} />
      <Toolbox lang={lang} />
      <Closing lang={lang} />
    </Shell>
  );
});
