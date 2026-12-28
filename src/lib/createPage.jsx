import { notFound } from "next/navigation";
import { isValidLocale } from "@/lib/locales";
import { buildLocalizedMetadata } from "@/lib/seo";
import { translator } from "@/lib/translator";

// The part every page repeats: check the language, build the metadata and hand
// the page its `lang` and `L`. Titles and descriptions are [Spanish, English].
export function createPage({ path, title, description }) {
  return {
    async generateMetadata({ params }) {
      const { lang } = await params;
      if (!isValidLocale(lang)) return {};

      const L = translator(lang);
      return buildLocalizedMetadata({
        lang,
        path,
        seo: { title: L(...title), description: L(...description) },
      });
    },
    render: (Page) =>
      async function LocalizedPage({ params }) {
        const { lang } = await params;
        if (!isValidLocale(lang)) notFound();

        return <Page lang={lang} L={translator(lang)} />;
      },
  };
}
