import HtmlLangSync from "@/components/HtmlLangSync";
import Footer from "@/components/site/Footer";
import Header from "@/components/site/Header";
import { OFFERS, offerId } from "@/content/offers";
import { translator } from "@/lib/translator";
import SiteMotion from "@/components/site/SiteMotion";
import TabBar from "@/components/site/TabBar";

// The frame every page shares. Inner pages slide in; the homepage doesn't,
// because it has its own loading screen.
export default function Shell({ lang, home = false, children }) {
  const L = translator(lang);
  const menus = Object.fromEntries(
    Object.entries(OFFERS).map(([key, offers]) => [
      key,
      offers.map((offer) => ({
        id: offerId(offer),
        title: L(...offer.title),
        text: L(...(offer.outcome ?? offer.summary)),
      })),
    ])
  );

  return (
    <div className="site" lang={lang}>
      <HtmlLangSync lang={lang} />
      <Header lang={lang} menus={menus} />
      <main className={home ? undefined : "site-page"}>{children}</main>
      <Footer lang={lang} />
      <TabBar lang={lang} />
      <SiteMotion />
    </div>
  );
}
