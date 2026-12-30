import Link from "next/link";
import { translator } from "@/lib/translator";
import LinkPending from "@/components/site/LinkPending";

const REGIONS = [
  {
    path: "/los-angeles",
    title: ["Los Ángeles y el Inland Empire", "Los Angeles and the Inland Empire"],
    text: [
      "Páginas web y software para negocios pequeños, en español y en inglés.",
      "Websites and software for small businesses, in English and Spanish.",
    ],
  },
  {
    path: "/us-companies",
    title: ["Empresas de Estados Unidos", "Companies across the US"],
    text: [
      "Desarrollo de software por proyecto o por mes, en su horario.",
      "Software development by project or by month, in your time zone.",
    ],
  },
  {
    path: "/el-salvador",
    title: ["El Salvador", "El Salvador"],
    text: [
      "Páginas y sistemas para negocios y clínicas del país.",
      "Websites and software for businesses and clinics there.",
    ],
  },
];

export default function Regions({ lang }) {
  const L = translator(lang);

  return (
    <section className="wrap section">
      <h2 className="h2">{L("¿Dónde está su negocio?", "Where is your business?")}</h2>
      <div className="columns regions">
        {REGIONS.map(({ path, title, text }) => (
          <Link key={path} href={`/${lang}${path}`}>
            <h3 className="h3">{L(...title)}</h3>
            <p>{L(...text)}</p>
            <LinkPending />
          </Link>
        ))}
      </div>
    </section>
  );
}
