const LABELS = {
  live: { es: "En línea", en: "Live" },
  soon: { es: "Muy pronto", en: "Coming soon" },
  building: { es: "En desarrollo", en: "In development" },
  concept: { es: "Concepto", en: "Concept" },
  prototype: { es: "Prototipo", en: "Prototype" },
};

export default function Status({ lang, status }) {
  return (
    <span className={`status status-${status}`}>{LABELS[status][lang]}</span>
  );
}
