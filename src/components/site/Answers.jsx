import { translator } from "@/lib/translator";
import { ANSWERS } from "@/content/answers";

export default function Answers({ lang }) {
  const L = translator(lang);

  return (
    <section className="band-mist">
      <div className="wrap section split">
        <div className="split-side">
          <h2 className="h2">
            {L("Lo que debe saber antes de contratar", "What to know before you hire us")}
          </h2>
        </div>
        <dl className="rows answers split-main">
          {ANSWERS.map(({ question, answer }) => (
            <div key={question[1]}>
              <dt className="h3">{L(...question)}</dt>
              <dd>{L(...answer)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
