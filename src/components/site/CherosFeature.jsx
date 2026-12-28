import Carousel from "@/components/site/Carousel";
import { translator } from "@/lib/translator";
import Scallop from "@/components/site/Scallop";
import { type, wrap } from "@/components/site/styles";

export default function CherosFeature({
  lang,
  edge,
  heading: Heading = "h2",
  action,
}) {
  const L = translator(lang);

  return (
    <article id="cheros" style={{ background: "#FFC02E", color: "#151515" }}>
      {edge && <Scallop from={edge} />}
      <div
        style={{ padding: "clamp(48px, 6vw, 84px) 0 clamp(64px, 8vw, 112px)" }}
      >
        <div
          style={{
            maxWidth: "1296px",
            margin: "0 auto",
            boxSizing: "border-box",
            padding: "0 clamp(20px, 5vw, 72px)",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: "16px 64px",
          }}
        >
          <div style={{ flex: "1 1 320px", minWidth: 0 }}>
            <Heading style={Heading === "h1" ? type.h1 : type.h2}>
              Cheros POS
            </Heading>
            <p style={{ margin: "12px 0 0", fontWeight: 700 }}>
              {L("Producto propio, en diseño.", "My own product, in design.")}
            </p>
          </div>
          <p
            style={{
              flex: "1.3 1 380px",
              minWidth: 0,
              margin: 0,
              fontSize: "20px",
              maxWidth: "34em",
            }}
          >
            {L(
              "Un punto de venta para restaurantes, tiendas y ferreterías: cobrar, llevar el inventario y saber cuánto se vendió hoy.",
              "A point of sale for restaurants, shops and hardware stores: take payments, track stock and see what sold today."
            )}
          </p>
        </div>
        <Carousel
          lang={lang}
          autoPlay
          title={L("Un día en el negocio", "A day at the shop")}
          label={L("Escenas de Cheros POS", "Cheros POS scenes")}
          buttonColor="#151515"
          arrowColor="#FFC02E"
          items={[
            {
              src: "/images/projects/cheros.webp",
              width: 1200,
              height: 750,
              alt: L(
                "Los personajes de Cheros POS detrás de su nombre",
                "The Cheros POS characters behind the name"
              ),
              caption: L("Los cheros", "The cheros"),
            },
            {
              src: "/images/projects/cheros-order.webp",
              width: 1200,
              height: 750,
              alt: L(
                "La dueña toma un pedido con el chucho al lado",
                "The owner takes an order with the dog beside her"
              ),
              caption: L("Toman el pedido", "They take the order"),
            },
            {
              src: "/images/projects/cheros-kitchen.webp",
              width: 1200,
              height: 750,
              alt: L(
                "El cocinero prepara la orden",
                "The cook makes the order"
              ),
              caption: L(
                "La orden llega a la cocina",
                "It reaches the kitchen"
              ),
            },
            {
              src: "/images/projects/cheros-delivery.webp",
              width: 1200,
              height: 750,
              alt: L(
                "La repartidora va en moto con el chucho y el gatito",
                "The delivery driver rides with the dog and the kitten"
              ),
              caption: L("Sale a domicilio", "It goes out for delivery"),
            },
            {
              src: "/images/projects/cheros-payment.webp",
              width: 1200,
              height: 750,
              alt: L(
                "El chero cobra con el teléfono",
                "El chero takes a payment by phone"
              ),
              caption: L("Cobran", "They get paid"),
            },
            {
              src: "/images/projects/cheros-inventory.webp",
              width: 1200,
              height: 750,
              alt: L(
                "El ferretero cuenta el inventario",
                "The hardware store owner counts stock"
              ),
              caption: L("Y cuentan lo que queda", "And count what’s left"),
            },
          ]}
        />
        {action && <div style={{ ...wrap, marginTop: "28px" }}>{action}</div>}
      </div>
    </article>
  );
}
