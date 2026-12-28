import { Button } from "@/components/site/Button";
import Scallop from "@/components/site/Scallop";
import { type, wrap } from "@/components/site/styles";

// A colored band that introduces a project and links to it. `size="large"` is
// the homepage version; `secondary` is an extra text link. Children (a gallery, for example) go below, full width.
export default function Teaser({
  size,
  from,
  background,
  color,
  title,
  status,
  text,
  art,
  href,
  action,
  buttonBackground,
  buttonColor,
  secondary,
  children,
}) {
  const large = size === "large";

  return (
    <article style={{ background, color }}>
      <Scallop from={from} />
      <div
        style={{
          ...wrap,
          paddingTop: large
            ? "clamp(48px, 6vw, 84px)"
            : "clamp(44px, 5vw, 72px)",
          paddingBottom: large
            ? "clamp(56px, 7vw, 100px)"
            : "clamp(48px, 6vw, 84px)",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "30px 64px",
        }}
      >
        <div style={{ flex: large ? "999 1 520px" : "1 1 360px", minWidth: 0 }}>
          <h2 style={large ? type.display : type.h2}>{title}</h2>
          {status && (
            <p style={{ margin: "12px 0 0", fontWeight: 700 }}>{status}</p>
          )}
          <p
            style={{
              margin: "18px 0 28px",
              fontSize: "21px",
              maxWidth: "32em",
            }}
          >
            {text}
          </p>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "12px 28px",
            }}
          >
            <Button
              href={href}
              background={buttonBackground}
              color={buttonColor}
            >
              {action}
            </Button>
            {secondary && (
              <a href={secondary.href} className="text-link">
                {secondary.label}
              </a>
            )}
          </div>
        </div>
        <div
          style={{
            flex: large ? "1 1 260px" : "1.4 1 420px",
            minWidth: 0,
            display: "flex",
            justifyContent: "center",
            alignItems: "flex-end",
          }}
        >
          {art}
        </div>
      </div>
      {children && (
        <div style={{ paddingBottom: "clamp(48px, 6vw, 84px)" }}>
          {children}
        </div>
      )}
    </article>
  );
}
