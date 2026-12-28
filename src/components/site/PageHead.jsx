export default function PageHead({ title, intro, children }) {
  return (
    <section className="wrap page-head">
      <h1 className="h1">{title}</h1>
      {intro && <p className="lead">{intro}</p>}
      {children}
    </section>
  );
}
