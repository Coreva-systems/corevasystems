import PlacePage from "@/components/site/PlacePage";
import { PLACES } from "@/content/places";
import { createPage } from "@/lib/createPage";
import { LOCALES } from "@/lib/locales";

const { generateMetadata, render } = createPage({
  path: "/los-angeles",
  ...PLACES["los-angeles"].seo,
});

export { generateMetadata };
export const generateStaticParams = () => LOCALES.map((lang) => ({ lang }));

export default render(function LosAngeles({ lang }) {
  return <PlacePage lang={lang} place="los-angeles" />;
});
