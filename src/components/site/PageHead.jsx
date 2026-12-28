import { color, type, wrap } from "@/components/site/styles";

export default function PageHead({
  title,
  intro,
  background = "#FFFFFF",
  children,
}) {
  return (
    <section style={{ background, color: color.ink }}>
      <div
        style={{
          ...wrap,
          paddingTop: "clamp(48px, 6vw, 88px)",
          paddingBottom: "clamp(40px, 5vw, 72px)",
        }}
      >
        <h1 style={type.h1}>{title}</h1>
        {intro && (
          <p
            style={{
              margin: "22px 0 0",
              fontSize: "22px",
              lineHeight: 1.45,
              maxWidth: "34em",
            }}
          >
            {intro}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
