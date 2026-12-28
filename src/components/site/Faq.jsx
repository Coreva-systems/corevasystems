import { translator } from "@/lib/translator";

const QUESTIONS = [
  {
    question: ["¿Cuánto cuesta?", "How much does it cost?"],
    answer: [
      "Depende de lo que necesite. Cuéntenos de su negocio y le damos el precio por escrito antes de empezar.",
      "It depends on what you need. Tell us about your business and we’ll give you the price in writing before we start.",
    ],
  },
  {
    question: [
      "¿Trabajan en El Salvador y Latinoamérica?",
      "Do you work in El Salvador and Latin America?",
    ],
    answer: [
      "Sí. Estamos en Los Ángeles y trabajamos con negocios de El Salvador y toda Latinoamérica. Todo se puede ver y aprobar desde el teléfono.",
      "Yes. We’re based in Los Angeles and work with businesses in El Salvador and across Latin America. You can review and approve everything from your phone.",
    ],
  },
  {
    question: [
      "Solo tengo Instagram. ¿Me sirve una página?",
      "I only have Instagram. Do I need a website?",
    ],
    answer: [
      "Sí. En Google lo buscan por lo que vende y dónde está. La página responde eso y los manda a su WhatsApp.",
      "It helps. On Google, people search for what you sell and where you are. The website answers that and sends them to your WhatsApp.",
    ],
  },
];

export default function Faq({ lang }) {
  const L = translator(lang);

  return (
    <section className="band-mist">
      <div className="wrap section split">
        <h2 className="h2 split-side">
          {L("Preguntas frecuentes", "Common questions")}
        </h2>
        <div className="split-main faq">
          {QUESTIONS.map(({ question, answer }, i) => (
            <details key={question[1]} open={i === 0}>
              <summary>{L(...question)}</summary>
              <p>{L(...answer)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
