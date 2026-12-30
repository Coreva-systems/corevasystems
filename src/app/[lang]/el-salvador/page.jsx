import PlacePage from "@/components/site/PlacePage";
import { PLACES } from "@/content/places";
import { createPage } from "@/lib/createPage";
import { LOCALES } from "@/lib/locales";

const { generateMetadata, render } = createPage({
  path: "/el-salvador",
  ...PLACES["el-salvador"].seo,
});

export { generateMetadata };
export const generateStaticParams = () => LOCALES.map((lang) => ({ lang }));

export default render(function ElSalvador({ lang }) {
  return <PlacePage lang={lang} place="el-salvador" />;
});
