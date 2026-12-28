import HtmlLangSync from "@/components/HtmlLangSync";
import Footer from "@/components/site/Footer";
import Header from "@/components/site/Header";
import SiteMotion from "@/components/site/SiteMotion";
import TabBar from "@/components/site/TabBar";

// The frame every page shares. Inner pages slide in; the homepage doesn't,
// because it has its own loading screen.
export default function Shell({ lang, home = false, children }) {
  return (
    <div className="site">
      <HtmlLangSync lang={lang} />
      <Header lang={lang} />
      <main className={home ? undefined : "site-page"}>{children}</main>
      <Footer lang={lang} />
      <TabBar lang={lang} />
      <SiteMotion />
    </div>
  );
}
