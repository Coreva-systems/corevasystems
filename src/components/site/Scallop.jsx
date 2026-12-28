// The awning edge between two sections. `from` is the color of the section above.
export default function Scallop({ from }) {
  return (
    <div
      aria-hidden="true"
      style={{
        height: "26px",
        backgroundImage: `radial-gradient(circle at 26px 0, ${from} 25.5px, transparent 26px)`,
        backgroundSize: "52px 26px",
        backgroundPosition: "50% 0",
      }}
    />
  );
}
