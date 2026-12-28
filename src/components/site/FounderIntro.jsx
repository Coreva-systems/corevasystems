import Image from "next/image";
import { translator } from "@/lib/translator";

export default function FounderIntro({ lang }) {
  const L = translator(lang);

  return (
    <section id="carlos" style={{ background: "#CBB8FF" }}>
      <div
        style={{
          maxWidth: "1296px",
          margin: "0 auto",
          padding: "0 clamp(20px, 5vw, 72px)",
          boxSizing: "border-box",
          display: "flex",
          flexWrap: "wrap-reverse",
          alignItems: "flex-start",
          gap: "24px 72px",
        }}
      >
        <Image
          priority
          src="/images/projects/carlos.webp"
          width={433}
          height={577}
          alt={L(
            "Carlos Córdova, de brazos cruzados",
            "Carlos Cordova with his arms crossed"
          )}
          style={{
            flex: "0 1 380px",
            minWidth: 0,
            width: "100%",
            maxWidth: "380px",
            display: "block",
          }}
          sizes="(max-width: 860px) 90vw, 820px"
        />
        <div
          style={{
            flex: "1 1 440px",
            minWidth: 0,
            padding: "clamp(56px, 7vw, 96px) 0 clamp(24px, 6vw, 88px)",
          }}
        >
          <h1
            style={{
              margin: 0,
              fontSize: "clamp(44px, 5.4vw, 76px)",
              lineHeight: 0.98,
              fontWeight: 700,
              letterSpacing: "-0.04em",
              textWrap: "balance",
            }}
          >
            {L(
              "Soy Carlos. Aprendí a programar mientras manejaba camiones.",
              "I’m Carlos. I learned to code while driving trucks."
            )}
          </h1>
          <p style={{ margin: "24px 0 0", fontSize: "20px", maxWidth: "34em" }}>
            {L(
              "Saqué mi título en computación y mi certificación de Amazon Web Services mientras trabajaba de camionero a tiempo completo.",
              "I earned my computer science degree and my Amazon Web Services certification while working full-time as a truck driver."
            )}
          </p>
          <p style={{ margin: "16px 0 0", fontSize: "20px", maxWidth: "34em" }}>
            {L(
              "Coreva Systems es mi agencia, con base en Los Ángeles. Usted habla conmigo de principio a fin, en español o en inglés.",
              "Coreva Systems is my agency, based in Los Angeles. You talk to me from start to finish, in English or Spanish."
            )}
          </p>
          <a
            href="https://www.linkedin.com/in/carloscordovadev/"
            style={{
              marginTop: "18px",
              display: "inline-flex",
              alignItems: "center",
              minHeight: "44px",
              fontWeight: 700,
              textDecoration: "underline",
              textUnderlineOffset: "5px",
            }}
          >
            {L("Mi LinkedIn", "My LinkedIn")}
          </a>
        </div>
      </div>
    </section>
  );
}
