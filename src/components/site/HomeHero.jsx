import { MessageButton } from "@/components/site/Button";
import Street from "@/components/site/Street";
import { translator } from "@/lib/translator";

export default function HomeHero({ lang }) {
  const L = translator(lang);

  return (
    <section id="inicio" style={{ paddingTop: "clamp(40px, 6vw, 84px)" }}>
      <div
        style={{
          maxWidth: "1296px",
          margin: "0 auto",
          padding: "0 clamp(20px, 5vw, 72px)",
          boxSizing: "border-box",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "end",
          gap: "32px 64px",
        }}
      >
        <h1
          style={{
            flex: "999 1 560px",
            minWidth: 0,
            margin: 0,
            fontSize: "clamp(44px, 6.6vw, 92px)",
            lineHeight: 0.98,
            fontWeight: 700,
            letterSpacing: "-0.04em",
            textWrap: "balance",
          }}
        >
          {L(
            "Su negocio ya tiene local. Le falta la página.",
            "Your business has a storefront. Now it needs a website."
          )}
        </h1>
        <div
          style={{
            flex: "1 1 320px",
            minWidth: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: "24px",
          }}
        >
          <p style={{ margin: 0, fontSize: "20px", maxWidth: "34em" }}>
            {L(
              "Hago páginas web y sistemas para negocios de El Salvador y Latinoamérica: clínicas, pupuserías, tiendas. También enseño tecnología a niños y adultos.",
              "I build websites and software for businesses in El Salvador and Latin America: clinics, pupuserías, shops. I also teach technology to kids and adults."
            )}
          </p>
          <MessageButton lang={lang} />
        </div>
      </div>
      <div style={{ marginTop: "clamp(48px, 6vw, 88px)", overflowX: "auto" }}>
        <Street lang={lang} />
        <div
          aria-hidden="true"
          style={{
            minWidth: "1320px",
            height: "20px",
            background: "#D6D5E0",
            borderBottom: "10px solid #16142E",
          }}
        />
      </div>
    </section>
  );
}
