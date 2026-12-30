import JsonLd from "@/components/JsonLd";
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
      "¿Dónde trabajan?",
      "Where do you work?",
    ],
    answer: [
      "Estamos en Los Ángeles. Trabajamos con negocios del sur de California, El Salvador y toda Latinoamérica. Todo se puede ver y aprobar desde el teléfono.",
      "We’re based in Los Angeles. We work with businesses in Southern California, El Salvador and across Latin America. You can review and approve everything from your phone.",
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

// The same questions, in the format search engines and AI assistants read.
const faqJsonLd = (questions, L) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: questions.map(({ question, answer }) => ({
    "@type": "Question",
    name: L(...question),
    acceptedAnswer: { "@type": "Answer", text: L(...answer) },
  })),
});

export default function Faq({ lang, questions = QUESTIONS }) {
  const L = translator(lang);

  return (
    <section className="band-mist">
      <JsonLd data={faqJsonLd(questions, L)} />
      <div className="wrap section split">
        <h2 className="h2 split-side">
          {L("Preguntas frecuentes", "Common questions")}
        </h2>
        <div className="split-main faq">
          {questions.map(({ question, answer }, i) => (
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
