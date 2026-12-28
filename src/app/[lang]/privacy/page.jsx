import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/getDictionary";
import { LOCALES, isValidLocale } from "@/lib/locales";
import { buildLocalizedMetadata } from "@/lib/seo";
import LegalContent from "@/components/LegalContent";
import PageHead from "@/components/site/PageHead";
import Shell from "@/components/site/Shell";

const PATH = "/privacy";

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  if (!isValidLocale(lang)) return {};

  const dict = getDictionary(lang);
  return buildLocalizedMetadata({ lang, path: PATH, seo: dict.pages.privacy.seo });
}

export default async function PrivacyPage({ params }) {
  const { lang } = await params;

  if (!isValidLocale(lang)) {
    notFound();
  }

  const dict = getDictionary(lang);
  const page = dict.pages.privacy;

  return (
    <Shell lang={lang}>
      <PageHead title={page.h1} intro={page.subtitle} />
      <LegalContent
        lastUpdatedLabel={page.lastUpdatedLabel}
        lastUpdated={page.lastUpdated}
        sections={page.sections}
      />
    </Shell>
  );
}
