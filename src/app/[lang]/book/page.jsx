import { notFound } from "next/navigation";
import { isValidLocale } from "@/lib/locales";
import BookEmbed from "@/components/BookEmbed";
import PageHead from "@/components/site/PageHead";
import Shell from "@/components/site/Shell";

const BASE_URL = "https://www.corevasystems.com";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  if (!isValidLocale(lang)) return {};

  const title = lang === "es" ? "Agenda tu llamada" : "Schedule Your Call";
  const description =
    lang === "es"
      ? "Agenda una sesión estratégica gratuita con Coreva Systems para hablar sobre IA, sitios web y automatización para tu negocio."
      : "Book a free strategy session with Coreva Systems to talk through AI, websites, and automation for your business.";

  return {
    title,
    description,
    alternates: {
      canonical: `${BASE_URL}/${lang}/book`,
      languages: {
        en: `${BASE_URL}/en/book`,
        es: `${BASE_URL}/es/book`,
        "x-default": `${BASE_URL}/en/book`,
      },
    },
  };
}

export default async function BookPage({ params }) {
  const { lang } = await params;

  if (!isValidLocale(lang)) {
    notFound();
  }

  return (
    <Shell lang={lang}>
      <PageHead
        title={lang === "es" ? "Agende su llamada" : "Book your call"}
      />
      <div className="wrap project-list">
        <BookEmbed lang={lang} />
      </div>
    </Shell>
  );
}
