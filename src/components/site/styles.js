export const color = {
  violet: "#5B3FD6",
  ink: "#16142E",
  yellow: "#FFC02E",
  coral: "#FF5B3E",
  pink: "#E8557F",
  orange: "#F4A266",
  green: "#2FA88D",
  blue: "#1F6FB2",
  navy: "#14304A",
  teal: "#0A506B",
  night: "#25224A",
  black: "#0D0D0D",
};

export const wrap = {
  maxWidth: "1296px",
  margin: "0 auto",
  boxSizing: "border-box",
  padding: "0 clamp(20px, 5vw, 72px)",
};

const heading = { margin: 0, fontWeight: 700, textWrap: "balance" };

export const type = {
  h1: {
    ...heading,
    fontSize: "clamp(44px, 6.6vw, 92px)",
    lineHeight: 0.98,
    letterSpacing: "-0.04em",
  },
  display: {
    ...heading,
    fontSize: "clamp(40px, 5.4vw, 76px)",
    lineHeight: 1,
    letterSpacing: "-0.04em",
  },
  h2: {
    ...heading,
    fontSize: "clamp(34px, 4.4vw, 60px)",
    lineHeight: 1.02,
    letterSpacing: "-0.03em",
  },
  h3: { ...heading, fontSize: "28px", lineHeight: 1.15 },
};
