import { translator } from "@/lib/translator";

const TOOLS = [
  {
    area: ["Front end", "Front end"],
    tools: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  { area: ["Back end", "Back end"], tools: ["Node.js", "Express", "Python"] },
  { area: ["Móvil", "Mobile"], tools: ["React Native", "Expo"] },
  { area: ["Nube", "Cloud"], tools: ["AWS", "Vercel", "GitHub Actions"] },
  { area: ["Datos", "Data"], tools: ["PostgreSQL", "Supabase", "MongoDB"] },
  {
    area: ["Inteligencia artificial", "Artificial intelligence"],
    tools: ["Claude", "Amazon Textract"],
  },
];

export default function Toolbox({ lang }) {
  const L = translator(lang);

  return (
    <section className="wrap section split">
      <div className="split-side">
        <h2 className="h2">{L("Nuestra tecnología", "Our technology")}</h2>
        <p>
          {L(
            "Son las herramientas que ya usamos en nuestros proyectos. Para el suyo escogemos solo las que hacen falta.",
            "These are the tools we already use in our projects. For yours, we pick only what it needs."
          )}
        </p>
      </div>
      <dl className="rows tools split-main">
        {TOOLS.map(({ area, tools }) => (
          <div key={area[1]}>
            <dt className="h3">{L(...area)}</dt>
            <dd>{tools.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
