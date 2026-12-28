import Link from "next/link";
import { translator } from "@/lib/translator";
import { OFFER_PAGES, PAGES } from "@/content/navigation";
import Closing from "@/components/site/Closing";
import OfferBrowser from "@/components/site/OfferBrowser";
import PageHead from "@/components/site/PageHead";
import Shell from "@/components/site/Shell";
import { color } from "@/components/site/styles";

// Shared by /services, /solutions and /industries.
export default function OfferPage({ lang, page, title, intro, background }) {
  const L = translator(lang);

  return (
    <Shell lang={lang}>
      <PageHead title={title} intro={intro} background={background}>
        <nav
          aria-label={L("Buscar por", "Browse by")}
          style={{
            marginTop: "32px",
            display: "flex",
            flexWrap: "wrap",
            gap: "10px",
          }}
        >
          {OFFER_PAGES.map((key) => {
            const active = key === page;
            return (
              <Link
                key={key}
                href={`/${lang}${PAGES[key].path}`}
                aria-current={active ? "page" : undefined}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  minHeight: "52px",
                  padding: "0 22px",
                  border: `3px solid ${color.ink}`,
                  background: active ? color.ink : "transparent",
                  color: active ? "#FFFFFF" : color.ink,
                  fontSize: "19px",
                  fontWeight: 700,
                  textDecoration: "none",
                }}
              >
                {L(...PAGES[key].name)}
              </Link>
            );
          })}
        </nav>
      </PageHead>
      <OfferBrowser lang={lang} list={page} />
      <Closing lang={lang} />
    </Shell>
  );
}
