import Link from "next/link";
import { translator } from "@/lib/translator";
import { PAGES } from "@/content/navigation";
import LinkPending from "@/components/site/LinkPending";
import { color, wrap } from "@/components/site/styles";

const linkStyle = {
  display: "flex",
  alignItems: "center",
  minHeight: "44px",
  color: "#D9D6F2",
  textDecoration: "none",
};

const BAND = ["yellow", "coral", "blue", "orange", "teal", "pink"];

export default function Footer({ lang }) {
  const L = translator(lang);
  const pages = (...keys) =>
    keys.map((key) => [L(...PAGES[key].name), PAGES[key].path]);

  const columns = [
    {
      title: L("Qué hago", "What I do"),
      links: pages("services", "solutions", "industries"),
    },
    {
      title: L("Proyectos", "Projects"),
      links: [
        ["Cheros POS", "/projects/cheros"],
        ["CuidaCloud", "/projects/cuidacloud"],
        [L("Ver todos", "See all"), "/projects"],
      ],
    },
    {
      title: L("Empresa", "Company"),
      links: pages("company", "academy", "contact"),
    },
    {
      title: L("Más", "More"),
      links: [
        [L("Agendar una llamada", "Book a call"), "/book"],
        ["Instagram", "https://www.instagram.com/coreva.systems.sv"],
        [L("Privacidad", "Privacy"), "/privacy"],
        [L("Términos", "Terms"), "/terms"],
      ],
    },
  ];

  return (
    <>
      <div aria-hidden="true" style={{ display: "flex", height: "18px" }}>
        {BAND.map((name) => (
          <span key={name} style={{ flex: 1, background: color[name] }} />
        ))}
      </div>
      <footer
        style={{ background: color.ink, color: "#FFFFFF", fontSize: "17px" }}
      >
        <div style={{ ...wrap, paddingTop: "48px", paddingBottom: "40px" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 160px), 1fr))",
              gap: "32px 40px",
            }}
          >
            <div>
              <p
                style={{
                  margin: 0,
                  fontSize: "24px",
                  lineHeight: 1.15,
                  fontWeight: 700,
                }}
              >
                Coreva Systems
              </p>
              <p style={{ margin: "8px 0 0", color: "#D9D6F2" }}>
                Digitalizando El Salvador
                <br />
                {L(
                  "Desde Los Ángeles, California",
                  "From Los Angeles, California"
                )}
              </p>
            </div>
            {columns.map(({ title, links }) => (
              <div key={title}>
                <p style={{ margin: "0 0 8px", fontWeight: 700 }}>{title}</p>
                {links.map(([label, href]) =>
                  href.startsWith("/") ? (
                    <Link
                      key={href}
                      href={`/${lang}${href}`}
                      prefetch={false}
                      style={linkStyle}
                    >
                      {label}
                      <LinkPending />
                    </Link>
                  ) : (
                    <a key={href} href={href} style={linkStyle}>
                      {label}
                    </a>
                  )
                )}
              </div>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}
