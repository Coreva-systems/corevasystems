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
    "Coreva Systems es una agencia de Los Ángeles que construye páginas web, sistemas y apps para negocios de Estados Unidos y El Salvador.",
    "Coreva Systems is a Los Angeles agency that builds websites, software and apps for businesses in the United States and El Salvador.",
  ],
});

export { generateMetadata };
export const generateStaticParams = () => LOCALES.map((lang) => ({ lang }));

export default render(async function Company({ lang, L }) {
  return (
    <Shell lang={lang}>
      <PageHead
        title={L(
          "Una agencia pequeña en Los Ángeles",
          "A small agency in Los Angeles"
        )}
        intro={L(
          "Coreva Systems hace páginas web y software para negocios de Estados Unidos y El Salvador. Quien le contesta es quien lo construye.",
          "Coreva Systems builds websites and software for businesses in the United States and El Salvador. The person who answers is the person who builds it."
        )}
      />
      <FounderIntro lang={lang} />
      <CompanyStory lang={lang} />
      <Toolbox lang={lang} />
      <Closing lang={lang} />
    </Shell>
  );
});
