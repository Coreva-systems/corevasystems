import CherosFeature from "@/components/site/CherosFeature";
import Closing from "@/components/site/Closing";
import Scallop from "@/components/site/Scallop";
import Shell from "@/components/site/Shell";
import { color, type, wrap } from "@/components/site/styles";
import { createPage } from "@/lib/createPage";
import { LOCALES } from "@/lib/locales";

const { generateMetadata, render } = createPage({
  path: "/projects/cheros",
  title: ["Cheros POS", "Cheros POS"],
  description: [
    "Un punto de venta para restaurantes, tiendas y ferreterías de El Salvador. En diseño.",
    "A point of sale for restaurants, shops and hardware stores in El Salvador. In design.",
  ],
});

export { generateMetadata };
export const generateStaticParams = () => LOCALES.map((lang) => ({ lang }));

const PLANNED = [
  [
    ["Cobrar", "Take payments"],
    ["En el mostrador o desde el teléfono.", "At the counter or from a phone."],
  ],
  [
    ["Pedidos", "Orders"],
    [
      "Los de la mesa, los de llevar y los de WhatsApp, juntos.",
      "Table, takeout and WhatsApp, together.",
    ],
  ],
  [
    ["Inventario", "Stock"],
    ["Baja solo con cada venta.", "Goes down with each sale."],
  ],
  [
    ["El día en números", "The day in numbers"],
    [
      "Cuánto se vendió y qué falta comprar.",
      "What sold and what you need to buy.",
    ],
  ],
];

export default render(function Cheros({ lang, L }) {
  return (
    <Shell lang={lang}>
      <CherosFeature lang={lang} heading="h1" />
      <Scallop from={color.yellow} />
      <section style={{ ...wrap, paddingTop: "clamp(56px, 7vw, 96px)" }}>
        <h2 style={type.h2}>
          {L("Lo que estamos diseñando", "What we’re designing")}
        </h2>
        <ul
          style={{
            listStyle: "none",
            margin: "32px 0 0",
            padding: 0,
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
            gap: "0 48px",
          }}
        >
          {PLANNED.map(([title, text]) => (
            <li
              key={title[1]}
              style={{ borderTop: "3px solid #151515", padding: "20px 0 28px" }}
            >
              <h3 style={type.h3}>{L(...title)}</h3>
              <p style={{ margin: "8px 0 0", fontSize: "19px" }}>
                {L(...text)}
              </p>
            </li>
          ))}
        </ul>
      </section>
      <Closing lang={lang} />
    </Shell>
  );
});
