import Closing from "@/components/site/Closing";
import CuidaCloudFeature from "@/components/site/CuidaCloudFeature";
import Scallop from "@/components/site/Scallop";
import Shell from "@/components/site/Shell";
import { color } from "@/components/site/styles";
import { createPage } from "@/lib/createPage";
import { LOCALES } from "@/lib/locales";

const { generateMetadata, render } = createPage({
  path: "/projects/cuidacloud",
  title: ["CuidaCloud", "CuidaCloud"],
  description: [
    "Citas en línea y expedientes digitales para las clínicas de El Salvador. En desarrollo, con demos para probar.",
    "Online booking and digital records for clinics in El Salvador. In development, with demos to try.",
  ],
});

export { generateMetadata };
export const generateStaticParams = () => LOCALES.map((lang) => ({ lang }));

export default render(function CuidaCloud({ lang, L }) {
  return (
    <Shell lang={lang}>
      <CuidaCloudFeature lang={lang} />
      <Scallop from={color.navy} />
      <Closing lang={lang} />
    </Shell>
  );
});
