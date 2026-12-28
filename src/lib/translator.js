// Keeps both languages next to each other in the markup:
//   const L = translator(lang);
//   L("Servicios", "Services")
export function translator(lang) {
  return (es, en) => (lang === "es" ? es : en);
}
