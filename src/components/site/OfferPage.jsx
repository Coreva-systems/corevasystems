import Link from "next/link";
import { translator } from "@/lib/translator";
import { OFFER_PAGES, PAGES } from "@/content/navigation";
import Closing from "@/components/site/Closing";
import LinkPending from "@/components/site/LinkPending";
import OfferBrowser from "@/components/site/OfferBrowser";
import PageHead from "@/components/site/PageHead";
import Shell from "@/components/site/Shell";

// Shared by /services, /solutions and /industries.
export default function OfferPage({ lang, page, title, intro }) {
  const L = translator(lang);

  return (
    <Shell lang={lang}>
      <PageHead title={title} intro={intro}>
        <nav aria-label={L("Buscar por", "Browse by")} className="segments">
          {OFFER_PAGES.map((key) => (
            <Link
              key={key}
              href={`/${lang}${PAGES[key].path}`}
              aria-current={key === page ? "page" : undefined}
            >
              {L(...PAGES[key].name)}
              <LinkPending />
            </Link>
          ))}
        </nav>
      </PageHead>
      <OfferBrowser lang={lang} list={page} />
      <Closing lang={lang} />
    </Shell>
  );
}
