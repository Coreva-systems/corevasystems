import Image from "next/image";
import { translator } from "@/lib/translator";

export default function FounderIntro({ lang }) {
  const L = translator(lang);

  return (
    <section className="wrap section founder">
      <Image
        src="/images/projects/carlos.webp"
        width={433}
        height={577}
        alt={L(
          "Carlos Córdova, de brazos cruzados",
          "Carlos Cordova with his arms crossed"
        )}
        sizes="(max-width: 860px) 90vw, 400px"
      />
      <div>
        <h2 className="h2">
          {L(
            "Carlos Córdova, fundador e ingeniero",
            "Carlos Cordova, founder and engineer"
          )}
        </h2>
        <p>
          {L(
            "Aprendió a programar mientras manejaba camiones. Sacó su título en computación y su certificación de Amazon Web Services trabajando a tiempo completo.",
            "He learned to code while driving trucks. He earned his computer science degree and his Amazon Web Services certification while working full-time."
          )}
        </p>
        <p>
          {L(
            "Usted habla con él de principio a fin, en español o en inglés.",
            "You talk to him from start to finish, in English or Spanish."
          )}
        </p>
        <a
          href="https://www.linkedin.com/in/carloscordovadev/"
          className="text-link"
        >
          {L("Ver su LinkedIn", "See his LinkedIn")}
        </a>
      </div>
    </section>
  );
}
